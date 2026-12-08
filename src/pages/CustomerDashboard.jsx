
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext.jsx';
import StatusBadge, { VerifiedBadge } from '../components/StatusBadge.jsx';

export default function CustomerDashboard() {
  const { user, refreshUser, tick, toast } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState(1000);

  const load = useCallback(() => {
    setLoading(true);

    api.get('/bookings', { params: status ? { status } : {} })
      .then((r) => setBookings(r.data.bookings))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [status]);

  useEffect(() => {
    load();
  }, [load, tick]);

  const topup = async () => {
    try {
      await api.post('/payments/topup', { amount: Number(amount) });
      await refreshUser();
      toast(`PKR ${amount} added to wallet`, 'success');
    } catch (e) {
      toast(errMsg(e), 'error');
    }
  };

  const active = bookings.filter(
    (b) => !['Completed', 'Cancelled'].includes(b.status)
  ).length;

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
              Welcome to Sahulat
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-white md:text-4xl">
              Hello, {user.name.split(' ')[0]} 👋
            </h1>

            <p className="mt-2 text-gray-400">
              Manage your bookings and wallet.
            </p>
          </div>

          <Link
            to="/services"
            className="rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-black shadow-lg transition hover:bg-[#b8962e]"
          >
            + New booking
          </Link>
        </div>

        {/* DASHBOARD CARDS */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">

          {/* WALLET */}
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#302817] to-[#1F1F1F] p-6 shadow-xl">

            <div className="text-sm font-bold uppercase tracking-wider text-[#D4AF37]">
              Sahulat Wallet
            </div>

            <div className="mt-3 text-3xl font-extrabold text-[#D4AF37]">
              PKR {user.wallet?.toLocaleString()}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <input
                type="number"
                min="100"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-28 rounded-lg border border-[#D4AF37]/40 bg-[#111111] px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
              />

              <button
                onClick={topup}
                className="rounded-lg bg-[#D4AF37] px-4 py-2 font-bold text-black transition hover:bg-[#b8962e]"
              >
                Top up
              </button>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Simulated money for demo
            </p>
          </div>

          {/* ACTIVE BOOKINGS */}
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-6 shadow-lg transition hover:border-[#D4AF37]">
            <div className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Active Bookings
            </div>

            <div className="mt-4 text-4xl font-extrabold text-[#D4AF37]">
              {active}
            </div>

            <p className="mt-2 text-sm text-gray-400">
              Currently running bookings
            </p>
          </div>

          {/* TOTAL BOOKINGS */}
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-6 shadow-lg transition hover:border-[#D4AF37]">
            <div className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Total Bookings
            </div>

            <div className="mt-4 text-4xl font-extrabold text-[#D4AF37]">
              {bookings.length}
            </div>

            <p className="mt-2 text-sm text-gray-400">
              All your service bookings
            </p>
          </div>
        </div>

        {/* MY BOOKINGS */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#D4AF37]">
              My Bookings
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Track and manage your services
            </p>
          </div>

          <select
            className="rounded-xl border border-[#D4AF37]/50 bg-[#1F1F1F] px-4 py-3 text-white outline-none focus:border-[#D4AF37]"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>

            {[
              'Requested',
              'Accepted',
              'On the way',
              'In Progress',
              'Completed',
              'Cancelled'
            ].map((s) => (
              <option key={s} value={s} className="bg-[#1F1F1F]">
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="py-16 text-center text-[#D4AF37]">
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (

          <div className="mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-12 text-center">
            <div className="text-5xl">📋</div>

            <h3 className="mt-4 text-xl font-bold text-[#D4AF37]">
              No Bookings Yet
            </h3>

            <p className="mt-2 text-gray-400">
              Book your first service with Sahulat.
            </p>

            <Link
              to="/services"
              className="mt-6 inline-block rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-black transition hover:bg-[#b8962e]"
            >
              Explore Services →
            </Link>
          </div>

        ) : (

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {bookings.map((b) => (
              <Link
                key={b._id}
                to={`/booking/${b._id}`}
                className="rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-[#D4AF37]/10"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-gray-500">
                      {b.trackingNumber}
                    </div>

                    <div className="mt-2 text-lg font-bold text-white">
                      {b.serviceTitle}
                    </div>
                  </div>

                  <StatusBadge status={b.status} />
                </div>

                <div className="mt-4 text-sm text-gray-400">
                  📍 {b.area} - {new Date(b.createdAt).toLocaleDateString()}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#D4AF37]/20 pt-4">
                  <span className="font-extrabold text-[#D4AF37]">
                    PKR {b.amount.toLocaleString()}
                  </span>

                  <span
                    className={
                      b.paid
                        ? 'font-semibold text-emerald-400'
                        : 'font-semibold text-amber-400'
                    }
                  >
                    {b.paid ? '✓ Paid' : 'Unpaid'}
                  </span>
                </div>

                {b.provider && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-300">
                    {b.provider.name}

                    {b.provider.verificationStatus === 'verified' && (
                      <VerifiedBadge small />
                    )}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
