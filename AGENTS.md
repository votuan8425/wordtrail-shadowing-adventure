<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Homonym examples retain their supplied gloss rather than passing through the base-word dictionary splitter. Why: identical Korean spellings can have different meanings.

- Shadowing video covers use CDN-hosted static frames mapped by video URL in `src/lib/shadowing-video-posters.ts`; both list images and player posters use this map. Why: iOS browsers do not reliably display a video first frame before playback.
- Video favorite controls reuse the audio lesson favorite state and storage key. Why: the same lesson must not have separate, conflicting favorites.

- The main study app is the standalone `public/hoc-tieng-han.html` (plus its `public/*.js` data), kept mounted in a full-screen iframe by the root layout; it navigates the React router via `postMessage({ krNav })`. Why: its state must survive visits to the React pages layered on top.
- Additional TOPIK I level-2 vocabulary lives in `public/kr-topik-2.js` and appends to the existing `topik1` topic after its inline data is declared. Why: exam vocabulary can grow without rewriting the standalone app's large inline dictionary.
- React pages and the iframe share progress only through browser localStorage (`kr_learned_vi`, etc.); there is no backend database. Why: the app is offline-first with export/import backup.
- AI calls live in server routes `/api/story` and `/api/translate` via the Lovable AI Gateway SDK helper in `src/lib/ai-json.server.ts`. Why: keeps the key server-side and output as strict JSON.
- Shadowing word timings in `src/data/shadowing-lessons.ts` come from forced alignment of each line's `kr` text against its audio; each line's `w` words must join (with spaces) to exactly `kr`, and lines must not overlap. Why: the karaoke highlight shows `w`, and tests enforce both rules.
- Restaurant landscape videos are reproduced with `scripts/render-shadowing-landscape.py` from original portrait sources; preserve full illustrations with proportional scaling and copy source audio. Why: avoids distorted illustrations and keeps speech timing unchanged.
