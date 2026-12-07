import { useCallback, useState } from 'react';
import { Cover } from './components/Cover.jsx';
import { OnlyBand } from './components/OnlyBand.jsx';
import { Owned } from './components/Owned.jsx';
import { PhotoBand } from './components/PhotoBand.jsx';
import { Reply } from './components/Reply.jsx';
import { ScrollNav } from './components/ScrollNav.jsx';
import { MusicButton } from './components/MusicButton.jsx';
import { useMusic } from './useMusic.js';
import { musicParts } from './music.js';

export function App() {
  const [opened, setOpened] = useState(false);
  const music = useMusic(musicParts);

  // Music starts on the click; the rest of the page arrives once the letter is out.
  const reveal = useCallback(() => setOpened(true), []);

  return (
    <>
      <Cover onOpen={music.play} onRevealed={reveal} withSound={music.available} />
      {opened && (
        <>
          <main>
            <OnlyBand />
            <Owned />
            <PhotoBand />
            <Reply />
          </main>
          <footer className="band"><div className="wrap">Written for you, by Amaan.</div></footer>
          <ScrollNav />
          {music.available && music.started && <MusicButton playing={music.playing} onToggle={music.toggle} />}
        </>
      )}
    </>
  );
}
