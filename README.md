# For Karnika

React + Vite version of the apology page.

- `npm install`, then `npm run dev` to work on it, `npm run build` to produce `dist/`.
- Photos: put source JPEGs in `assets-src/` and run `npm run photos`. It writes
  responsive WebP sizes and tiny blurred previews to `src/assets/photos/`
  and strips all photo metadata (including GPS).
- Music: `npm run music -- /path/to/song.wav` (or .flac / .aiff / ALAC .m4a).
  It refuses lossy files and writes one lossless `src/assets/music/song.wav`,
  streamed by a single looping audio element when the seal is pressed.
  Current song: `1975.wav` from the Logic project in `Assets/1974.logicx`.
