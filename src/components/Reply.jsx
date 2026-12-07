import { useEffect, useRef, useState } from 'react';
import { starters } from '../content.js';
import { canSend, sendReply } from '../sendReply.js';

const KEY = 'sorry-reply-draft';
const readDraft = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
const writeDraft = (v) => { try { localStorage.setItem(KEY, v); } catch { /* storage unavailable */ } };
const timeNow = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export function Reply() {
  const [text, setText] = useState(readDraft);
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [status, setStatus] = useState('');
  const [sent, setSent] = useState(null); // { text, at }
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

  const requireText = () => {
    const value = text.trim();
    if (!value) { setStatus('Write something first, even one line.'); box.current?.focus(); }
    return value;
  };

  const send = async () => {
    const value = requireText();
    if (!value || state === 'sending') return;
    setState('sending');
    setStatus('Sending…');
    try {
      await sendReply(value);
      setSent({ text: value, at: timeNow() });
      setText('');
      setState('sent');
      setStatus('');
    } catch {
      setState('error');
      setStatus("That didn't send. Check your connection and try again, or copy it and send it to me yourself.");
    }
  };

  const copy = async () => {
    const value = requireText();
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Copied. Send it to me whenever you are ready.');
    } catch {
      box.current?.select();
      setStatus('Copy was blocked here. The text is selected, so press Ctrl+C or ⌘C.');
    }
  };

  const clear = () => { setText(''); setStatus('Cleared.'); box.current?.focus(); };
  const writeAnother = () => { setSent(null); setState('idle'); focusEnd(); };

  return (
    <section className="band reply" aria-labelledby="replyTitle">
      <div className="wrap">
        <h2 id="replyTitle">Tell me what you need</h2>
        <p>
          I'm ready to do anything to make this right. Write whatever you want, as much or as little as you like
          {canSend ? ', and press Send. It comes straight to my email.' : ', then copy it and send it to me.'}
        </p>

        {sent ? (
          <div className="sent" role="status">
            <p className="sent-head">Sent at {sent.at}. It's in my inbox now.</p>
            <blockquote>{sent.text}</blockquote>
            <button className="btn clear" type="button" onClick={writeAnother}>Write another</button>
          </div>
        ) : (
          <>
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
              disabled={state === 'sending'}
              onChange={(e) => { setText(e.target.value); setStatus(''); if (state === 'error') setState('idle'); }}
            />
            <div className="row">
              {canSend && (
                <button className="btn copy" type="button" onClick={send} disabled={state === 'sending'} aria-busy={state === 'sending'}>
                  {state === 'sending' ? 'Sending…' : state === 'error' ? 'Try again' : 'Send to Amaan'}
                </button>
              )}
              <button className={`btn ${canSend ? 'clear' : 'copy'}`} type="button" onClick={copy}>
                {canSend ? 'Copy instead' : 'Copy my reply'}
              </button>
              <button className="btn clear" type="button" onClick={clear}>Clear</button>
              <span className={`status ${state === 'error' ? 'err' : ''}`} role="status" aria-live="polite">{status}</span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
