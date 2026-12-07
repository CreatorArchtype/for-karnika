// The song is src/assets/music/song.wav (made by `npm run music -- <file>`).
// No file there means the page has no sound and hides the music button.
const files = import.meta.glob('./assets/music/*.wav', { eager: true, query: '?url', import: 'default' });
export const musicUrl = Object.values(files)[0] ?? null;
