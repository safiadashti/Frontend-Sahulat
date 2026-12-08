
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import StatusBadge, { Stepper } from '../components/StatusBadge.jsx';

export default function Track() {
  const { tn } = useParams();
  const nav = useNavigate();
  const [input, setInput] = useState(tn || '');
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!tn) return;
    setErr('');
    setData(null);

    const load = () =>
      api.get(`/public/track/${tn}`)
        .then((r) => setData(r.data))
        .catch((e) => setErr(errMsg(e)));

    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [tn]);

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-12 text-white">
      <div className="mx-auto max-w-2xl">

        <h1 className="text-3xl font-extrabold text-white">
          Track your <span className="text-[#D4AF37]">booking</span>
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Enter your tracking number to check your booking status.
        </p>

        <form
          className="mt-5 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            input.trim() && nav(`/track/${input.trim().toUpperCase()}`);
          }}
        >
          <input
            className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#1F1F1F] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
            placeholder="SH-2026-0001"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-[#111111] transition hover:bg-white">
            Track
          </button>
        </form>

        {err && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-[#1F1F1F] p-4 text-sm text-red-400">
            {err}
          </div>
        )}

        {data && (
          <div className="mt-6 rounded-2xl border border-[#D4AF37]/30 bg-[#1F1F1F] p-6 shadow-xl">

            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-sm text-[#D4AF37]">
                  {data.trackingNumber}
                </div>

                <div className="mt-1 text-xl font-extrabold text-white">
                  {data.serviceTitle}
                </div>

                <div className="text-sm text-gray-400">
                  {data.category}
                </div>
              </div>

              <StatusBadge status={data.status} />
            </div>

            <div className="mt-8">
              <h2 className="mb-4 font-bold text-[#D4AF37]">
                Booking Progress
              </h2>
              <Stepper status={data.status} />
            </div>

            <div className="mt-8 border-t border-[#D4AF37]/20 pt-5">
              <h2 className="mb-4 font-bold text-[#D4AF37]">
                Booking History
              </h2>

              <ul className="space-y-3 text-sm text-gray-300">
                {data.history.map((h, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                    <span>
                      <span className="font-semibold text-white">
                        {h.status}
                      </span>
                      <span className="ml-2 text-gray-400">
                        - {new Date(h.at).toLocaleString()}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
