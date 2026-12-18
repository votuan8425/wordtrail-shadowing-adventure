#!/usr/bin/env python3
"""Normalize loudness of shadowing MP3s and MP4 audio tracks.

Recipe (audit 2026-12-18, M3: lessons differed by 12.5 LUFS):
  alimiter(limit=0.35, level=false, latency=true)
  -> loudnorm two-pass linear, I=-16 LUFS, TP=-1.5 dBTP,
     LRA target = measured LRA, atrim keeps the original duration.
`latency=true` compensates the limiter's 5ms lookahead delay so word
timings do not shift. A 30ms fade-in removes the start click the
limiter/loudnorm chain can create at t=0 (it otherwise sets the true
peak of the whole file). A final 0.65 sample-peak limiter after
resampling keeps inter-sample true peak at or below -1.5 dBTP. MP4 video streams are copied untouched
(faststart preserved); audio is re-encoded AAC 128k, MP3 stays
libmp3lame 128k, both 44.1kHz mono.

After encoding, each output is re-measured. If the encoded true peak
overshoots -1.5 dBTP (codec overshoot), that file is redone with the
loudnorm TP target lowered by the overshoot plus 0.5 dB.

Usage:
  python3 scripts/normalize-shadowing-loudness.py [--out DIR] [files...]
Default: all src/assets/shadowing/*.mp3 + *.mp4, outputs to a temp dir
and prints before/after loudness; it never overwrites sources unless
--in-place is given.
"""

import argparse
import glob
import json
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed

TARGET_I = -16.0
TARGET_TP = -1.5


def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode:
        raise RuntimeError(f"{cmd[0]} failed: {p.stderr[-1500:]}")
    return p


def measure(path, af):
    p = run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", af, "-f", "null", "-"])
    return json.loads(re.search(r'\{\s*"input_i".*?\}', p.stderr, re.S).group(0))


def probe_duration(path):
    p = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path])
    return float(p.stdout.strip())


def process(src, out_dir, tp_target=TARGET_TP, final_limit=0.65):
    name = os.path.basename(src)
    out = os.path.join(out_dir, name)
    dur = probe_duration(src)
    m = measure(
        src,
        f"alimiter=limit=0.35:level=false:latency=true,"
        f"loudnorm=I={TARGET_I}:TP={tp_target}:LRA=7:print_format=json",
    )
    lra = max(1.0, min(50.0, float(m["input_lra"])))
    af = (
        f"alimiter=limit=0.35:level=false:latency=true,"
        f"loudnorm=I={TARGET_I}:TP={tp_target}:LRA={lra}:measured_I={m['input_i']}:"
        f"measured_LRA={m['input_lra']}:measured_TP={m['input_tp']}:"
        f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,"
        f"afade=t=in:st=0:d=0.03,aresample=44100,"
        f"alimiter=limit={final_limit}:level=false:latency=true,apad,atrim=0:{dur:.3f},asetpts=N/SR/TB"
    )
    tmp = out + ".tmp" + os.path.splitext(name)[1]
    if name.endswith(".mp3"):
        cmd = ["ffmpeg", "-hide_banner", "-nostats", "-y", "-i", src, "-vn", "-af", af,
               "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "128k",
               "-ar", "44100", "-ac", "1", tmp]
    else:
        cmd = ["ffmpeg", "-hide_banner", "-nostats", "-y", "-i", src,
               "-map", "0:v:0", "-map", "0:a:0", "-af", af, "-map_metadata", "-1",
               "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-ar", "44100",
               "-ac", "1", "-movflags", "+faststart", tmp]
    run(cmd)
    os.replace(tmp, out)
    after = measure(out, f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA=7:print_format=json")
    if float(after["input_tp"]) > TARGET_TP and tp_target == TARGET_TP:
        # Codec overshoot: redo once with a lower TP target.
        lower = TARGET_TP - (float(after["input_tp"]) - TARGET_TP) - 0.5
        return process(src, out_dir, tp_target=lower, final_limit=final_limit)
    return {
        "file": name,
        "duration_in": dur,
        "duration_out": probe_duration(out),
        "measured_limited": m,
        "after": after,
        "tp_target": tp_target,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="/tmp/shadowing-loudness-out")
    ap.add_argument("--in-place", action="store_true",
                    help="replace source files with normalized outputs")
    ap.add_argument("files", nargs="*")
    args = ap.parse_args()
    files = args.files or sorted(
        glob.glob("src/assets/shadowing/*.mp3") + glob.glob("src/assets/shadowing/*.mp4")
    )
    os.makedirs(args.out, exist_ok=True)
    results = []
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(process, f, args.out): f for f in files}
        for fut in as_completed(futs):
            r = fut.result()
            results.append(r)
            print(f"{r['file']} after I={r['after']['input_i']} TP={r['after']['input_tp']} "
                  f"LRA={r['after']['input_lra']}", flush=True)
    if results:
        vals = [float(r["after"]["input_i"]) for r in results]
        print(f"spread: {max(vals) - min(vals):.2f} LUFS "
              f"({min(vals):.2f} .. {max(vals):.2f}), "
              f"max TP {max(float(r['after']['input_tp']) for r in results):.2f} dBTP")
    if args.in_place:
        for f in files:
            os.replace(os.path.join(args.out, os.path.basename(f)), f)
        print(f"replaced {len(files)} source files")
    return 0


if __name__ == "__main__":
    sys.exit(main())
