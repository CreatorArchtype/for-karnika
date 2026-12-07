# For Karnika

React + Vite version of the apology page.

- `npm install`, then `npm run dev` to work on it, `npm run build` to produce `dist/`.
- Photos: put source JPEGs in `assets-src/` and run `npm run photos`. It writes
  responsive WebP sizes and tiny blurred previews to `src/assets/photos/`
  and strips all photo metadata (including GPS).
- Music: `npm run music -- /path/to/song.flac` (or .wav / .aiff / ALAC .m4a).
  It refuses lossy files, converts to lossless 16-bit WAV in `src/assets/music/`,
  and the song starts when the seal is pressed. No file there means no sound.
