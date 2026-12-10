# Story film (Remotion)

The 88-second film that opens robertonuma.com. Two cuts from one design: 16:9 (`Story`) and 4:5 for phones (`StoryMobile`).

```
cd video
npm install
node scripts/narrate.mjs bm_lewis   # narrator (Kokoro, runs locally; first run downloads the open model) + scene timings + captions
npm run music     # synthesises the original score into public/music.wav
npm run studio    # live editor at localhost:3000 (stop the site preview first)
npm run render    # site files into ../public/video, full-quality copies into ./out
```

- Scenes and timings: `src/timeline.ts`; scene layouts: `src/Story.tsx`; shared look: `src/ui.tsx`.
- To use a licensed track instead, drop it in `public/` and change the `<Audio>` src in `src/Story.tsx`.
- Narration script: `LINES` in `scripts/narrate.mjs`. Other voices: am_onyx, am_michael (see Kokoro's voice list). Run narrate, then music, then render.
