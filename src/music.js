// The song lives in src/assets/music/ as song-01.wav, song-02.wav, ... (made by
// `npm run music -- <file>`). Pieces play back to back; none means no sound.
const files = import.meta.glob('./assets/music/*.wav', { eager: true, query: '?url', import: 'default' });
export const musicParts = Object.keys(files).sort().map((k) => files[k]);
