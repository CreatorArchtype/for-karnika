// Sends Karnika's reply to Amaan's inbox through Web3Forms (form-to-email).
// The access key is set at build time in .env.local as VITE_WEB3FORMS_KEY;
// Web3Forms keeps the destination address private, so it never appears in the page.
const KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

export const canSend = KEY.length > 0;

export async function sendReply(message) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: KEY,
        subject: 'Karnika replied to your letter',
        from_name: 'Your letter to Karnika',
        message,
        botcheck: '',
      }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}
