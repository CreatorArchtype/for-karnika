// The song lives in src/assets/music/ (added with `npm run music -- <file>`).
// If the folder is empty the page simply has no sound and hides the music button.
const files = import.meta.glob('./assets/music/*.{wav,mp3}', { eager: true, query: '?url', import: 'default' });
export const musicUrl = Object.values(files)[0] ?? null;
