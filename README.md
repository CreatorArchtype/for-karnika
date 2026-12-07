# For Karnika

React + Vite version of the apology page.

- `npm install`, then `npm run dev` to work on it, `npm run build` to produce `dist/`.
- Photos: put source JPEGs in `assets-src/` and run `npm run photos`. It writes
  responsive WebP sizes and tiny blurred previews to `src/assets/photos/`
  and strips all photo metadata (including GPS).
- Music: `npm run music -- /path/to/song.wav` (or .flac / .aiff / ALAC .m4a).
  It refuses lossy files and writes lossless WAV pieces to `src/assets/music/`
  (a short first piece, then pieces under 25 MB). The page plays them back to
  back with Web Audio, gapless, starting when the seal is pressed.
  Current song: `1975.wav` from the Logic project in `Assets/1974.logicx`.
