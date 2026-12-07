import { Hero } from './components/Hero.jsx';
import { Letter } from './components/Letter.jsx';
import { OnlyBand } from './components/OnlyBand.jsx';
import { Owned } from './components/Owned.jsx';
import { PhotoBand } from './components/PhotoBand.jsx';
import { Reply } from './components/Reply.jsx';
import { ScrollNav } from './components/ScrollNav.jsx';

export function App() {
  return (
    <>
      <Hero />
      <main>
        <Letter />
        <OnlyBand />
        <Owned />
        <PhotoBand />
        <Reply />
      </main>
      <footer className="band"><div className="wrap">Written for you, by Amaan.</div></footer>
      <ScrollNav />
    </>
  );
}
