import { useEffect, useRef, useState } from 'react';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext.jsx';

const FAQ = [
  { q: 'booking', a: 'To book: open Services, choose a service, enter your address and confirm. You can track it live from your dashboard.' },
  { q: 'pay', a: 'Pay from your Sahulat Wallet on the booking page. Retrying a payment never charges you twice. Top up from the customer dashboard.' },
  { q: 'cancel', a: 'You can cancel while a booking is Requested or Accepted. Paid bookings are refunded to your wallet automatically.' },
  { q: 'provider', a: 'To work as a provider, register as Provider, upload your documents, and wait for admin verification.' },
];

export default function ChatWidget() {
  const { user, tick } = useAuth();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const bottom = useRef(null);

  const canChat = user && user.role !== 'admin';

  useEffect(() => {
    if (!open || !canChat) return;
    api.get('/chat/mine').then((r) => setMsgs(r.data.messages)).catch(() => {});
  }, [open, tick, canChat]);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, open]);

  const send = async (e, preset) => {
    e?.preventDefault();
    const t = (preset || text).trim();
    if (!t) return;
    setBusy(true); setErr('');
    try {
      const { data } = await api.post('/chat', { text: t });
      setMsgs((m) => [...m, data.message]);
      setText('');
    } catch (e2) { setErr(errMsg(e2)); }
    setBusy(false);
  };

  const faq = (item) => {
    setMsgs((m) => [...m, { _id: 'f' + Math.random(), senderRole: 'customer', text: `Help: ${item.q}`, local: true }, { _id: 'b' + Math.random(), senderRole: 'admin', senderName: 'Sahulat Bot', text: item.a, local: true }]);
  };

  if (user?.role === 'admin') return null;

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full border border-[#d4af37] bg-[#d4af37] text-black shadow-xl shadow-[#d4af37]/30 transition hover:scale-105"
        aria-label="Open help chat"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[480px] w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-[#111111] shadow-2xl">
          <div className="border-b border-[#d4af37]/30 bg-[#1c1c1c] p-4 text-[#d4af37]">
            <div className="font-bold">Sahulat Help Centre</div>
            <div className="text-xs text-gray-400">Customer service replies here. Aap Urdu ya English mein likh sakte hain.</div>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto bg-[#0d0d0d] p-3">
            {msgs.length === 0 && <div className="rounded-xl border border-[#d4af37]/20 bg-[#1c1c1c] p-3 text-sm text-gray-300">Assalam o Alaikum! Tell us your problem about a booking, payment, tutor, plumber, electrician or repair. We will help you.</div>}
            {msgs.map((m) => {
              const mine = m.senderRole !== 'admin';
              return (
                <div key={m._id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${mine ? 'bg-[#d4af37] text-black' : 'border border-[#d4af37]/20 bg-[#242424] text-gray-100'}`}>
                    {!mine && <div className="mb-0.5 text-[10px] font-bold text-[#d4af37]">{m.senderName || 'Support'}</div>}
                    {m.text}
                  </div>
                </div>
              );
            })}
            <div ref={bottom} />
          </div>

          {!canChat ? (
            <div className="space-y-2 border-t border-[#d4af37]/30 bg-[#151515] p-3 text-sm">
              <div className="text-gray-300">Please login to chat with customer service.</div>
              <div className="flex flex-wrap gap-1.5">
                {FAQ.map((f) => <button key={f.q} onClick={() => faq(f)} className="rounded-full border border-[#d4af37]/40 px-2.5 py-1 text-xs text-[#d4af37] hover:bg-[#d4af37]/10">{f.q}</button>)}
              </div>
              <a href="/login" className="block w-full rounded-lg bg-[#d4af37] px-4 py-2 text-center font-semibold text-black">Login to chat</a>
            </div>
          ) : (
            <form onSubmit={send} className="border-t border-[#d4af37]/30 bg-[#151515] p-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {FAQ.map((f) => <button type="button" key={f.q} onClick={() => faq(f)} className="rounded-full border border-[#d4af37]/40 px-2.5 py-1 text-xs text-[#d4af37] hover:bg-[#d4af37]/10">{f.q}</button>)}
              </div>
              {err && <div className="mb-1 text-xs text-rose-400">{err}</div>}
              <div className="flex gap-2">
                <input className="min-w-0 flex-1 rounded-lg border border-[#d4af37]/40 bg-[#242424] px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#d4af37]" placeholder="Type your problem..." value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} />
                <button className="rounded-lg bg-[#d4af37] px-4 py-2 font-semibold text-black hover:bg-[#e5c158]" disabled={busy}>Send</button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  );
}
