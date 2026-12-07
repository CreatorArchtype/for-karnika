import { useEffect, useRef, useState } from 'react';
import { starters } from '../content.js';

const KEY = 'sorry-reply-draft';
const readDraft = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
const writeDraft = (v) => { try { localStorage.setItem(KEY, v); } catch { /* storage unavailable */ } };

export function Reply() {
  const [text, setText] = useState(readDraft);
  const [status, setStatus] = useState('');
  const box = useRef(null);

  useEffect(() => writeDraft(text), [text]);

  const focusEnd = () => requestAnimationFrame(() => {
    const el = box.current;
    if (!el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  });

  const addStarter = (s) => {
    setText((t) => (t.trim() ? t.replace(/\s*$/, '\n\n') + s : s));
    setStatus('');
    focusEnd();
  };

  const copy = async () => {
    const value = text.trim();
    if (!value) { setStatus('Write something first, even one line.'); box.current?.focus(); return; }
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Copied. Send it to me whenever you are ready.');
    } catch {
      box.current?.select();
      setStatus('Copy was blocked here. The text is selected, so press Ctrl+C or ⌘C.');
    }
  };

  const clear = () => { setText(''); setStatus('Cleared.'); box.current?.focus(); };

  return (
    <section className="band reply" aria-labelledby="replyTitle">
      <div className="wrap">
        <h2 id="replyTitle">Tell me what you need</h2>
        <p>I'm ready to do anything to make this right. Write whatever you want, as much or as little as you like, then copy it and send it to me.</p>
        <div className="chips" role="group" aria-label="Ways to start">
          {starters.map((s) => (
            <button key={s.label} className="chip" type="button" onClick={() => addStarter(s.text)}>{s.label}</button>
          ))}
        </div>
        <label className="lab" htmlFor="reply">Your reply</label>
        <textarea
          id="reply"
          ref={box}
          value={text}
          placeholder="Start anywhere…"
          onChange={(e) => { setText(e.target.value); setStatus(''); }}
        />
        <div className="row">
          <button className="btn copy" type="button" onClick={copy}>Copy my reply</button>
          <button className="btn clear" type="button" onClick={clear}>Clear</button>
          <span className="status" role="status" aria-live="polite">{status}</span>
        </div>
      </div>
    </section>
  );
}
