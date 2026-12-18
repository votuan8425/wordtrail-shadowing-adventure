// Korean text-to-speech using the browser's built-in voices.
function pickKoreanVoice() {
  const voices = speechSynthesis
    .getVoices()
    .filter((v) => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith("ko"));
  const score = (v: SpeechSynthesisVoice) => {
    const name = v.name.toLowerCase();
    let n = 0;
    if (/natural|neural|online|premium|enhanced/.test(name)) n += 5;
    if (/google/.test(name)) n += 4;
    if (/samsung/.test(name)) n += 3;
    if (/yuna|sora|heami|sunhi/.test(name)) n += 2;
    if (v.localService) n += 1;
    return n;
  };
  return voices.sort((a, b) => score(b) - score(a))[0];
}

let warnedNoKoreanVoice = false;

let utteranceQueue: SpeechSynthesisUtterance[] = [];

export function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const wasSpeaking = speechSynthesis.speaking || speechSynthesis.pending;
  if (wasSpeaking) speechSynthesis.cancel();
  if (speechSynthesis.paused) speechSynthesis.resume();
  const clean = text
    .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
    .replace(/[^\uAC00-\uD7A3\u3131-\u318E0-9\s.,!?]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return;
  const short = clean.replace(/\s/g, "").length <= 4;
  const voice = pickKoreanVoice();
  if (!voice && !warnedNoKoreanVoice) {
    warnedNoKoreanVoice = true;
    console.warn(
      "Máy chưa có giọng đọc tiếng Hàn nên phát âm có thể không đúng. Hãy thử Chrome/Safari hoặc cài thêm giọng tiếng Hàn.",
    );
  }
  utteranceQueue = clean
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean)
    .map((part) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = "ko-KR";
      u.rate = short ? 0.55 : 0.6;
      if (voice) u.voice = voice;
      return u;
    });
  const queue = utteranceQueue;
  const start = () => {
    if (utteranceQueue === queue) queue.forEach((u) => speechSynthesis.speak(u));
  };
  // Vừa cancel xong mà speak ngay, iOS Safari/Brave thường nuốt mất câu.
  if (wasSpeaking) setTimeout(start, 80);
  else start();
}
