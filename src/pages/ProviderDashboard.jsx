
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext.jsx';
import StatusBadge, { VerifiedBadge } from '../components/StatusBadge.jsx';
import { CATEGORIES } from './Register.jsx';

const NEXT = {
  Accepted: 'On the way',
  'On the way': 'In Progress',
  'In Progress': 'Completed'
};

export default function ProviderDashboard() {
  const { user, tick, toast, refreshUser } = useAuth();

  const [tab, setTab] = useState('open');
  const [open, setOpen] = useState([]);
  const [mine, setMine] = useState([]);
  const [files, setFiles] = useState([]);
  const [category, setCategory] = useState(user.category || '');
  const [bio, setBio] = useState(user.bio || '');
  const [busy, setBusy] = useState(false);

  const verified = user.verificationStatus === 'verified';

  const load = useCallback(() => {
    api.get('/bookings', { params: { scope: 'open' } })
      .then((r) => setOpen(r.data.bookings))
      .catch(() => {});

    api.get('/bookings')
      .then((r) => setMine(r.data.bookings))
      .catch(() => {});
  }, []);

  useEffect(() => {
    load();
    refreshUser();
  }, [load, tick]);

  const act = async (id, status) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      toast(`Marked as ${status}`, 'success');
      load();
      refreshUser();
    } catch (e) {
      toast(errMsg(e), 'error');
      load();
    }
  };

  const apply = async (e) => {
    e.preventDefault();

    if (!files.length)
      return toast('Please choose at least one document', 'error');

    const fd = new FormData();

    files.forEach((f) => fd.append('documents', f));
    fd.append('category', category);
    fd.append('bio', bio);

    setBusy(true);

    try {
      await api.post('/providers/apply', fd);
      toast('Application submitted. Admin will review it.', 'success');
      setFiles([]);
      refreshUser();
    } catch (e2) {
      toast(errMsg(e2), 'error');
    }

    setBusy(false);
  };

  const earned = mine
    .filter((b) => b.status === 'Completed' && b.paid)
    .reduce((s, b) => s + b.amount, 0);

  const tabStyle = (active) =>
    `rounded-xl px-5 py-3 text-sm font-bold transition ${
      active
        ? 'bg-[#D4AF37] text-[#111111] shadow-lg shadow-[#D4AF37]/10'
        : 'border border-[#D4AF37]/20 bg-[#1F1F1F] text-gray-300 hover:border-[#D4AF37]'
    }`;

  const card = 'rounded-2xl border border-[#D4AF37]/15 bg-[#1F1F1F] shadow-xl shadow-black/20';

  const goldButton =
    'rounded-xl bg-[#D4AF37] px-5 py-2.5 font-bold text-[#111111] transition hover:bg-[#e5c454] disabled:cursor-not-allowed disabled:opacity-50';

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Dashboard Header */}
        <div className="flex flex-wrap items-center justify-between gap-5">

          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
              Provider Panel
            </div>

            <h1 className="text-3xl font-extrabold sm:text-4xl">
              Provider Dashboard
            </h1>

            <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
              {user.name} - {user.category || 'No category'}
              {verified && <VerifiedBadge />}
            </div>
          </div>

          {/* Earnings */}
          <div className={`${card} min-w-[220px] p-5`}>
            <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Earnings Wallet
            </div>

            <div className="mt-2 text-2xl font-extrabold text-[#D4AF37]">
              PKR {user.wallet?.toLocaleString() || 0}
            </div>
          </div>

        </div>

        {/* Verification Section */}
        {!verified && (
          <div className={`${card} mt-8 p-6`}>

            <div className="mb-3 text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Account Verification
            </div>

            <h2 className="text-xl font-extrabold">
              {user.verificationStatus === 'pending'
                ? 'Your application is under review'
                : user.verificationStatus === 'rejected'
                ? 'Your application was rejected'
                : 'Get verified to receive jobs'}
            </h2>

            {user.verificationStatus === 'rejected' &&
              user.rejectionReason && (
                <div className="mt-3 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-400">
                  Reason: {user.rejectionReason}
                </div>
              )}

            {user.verificationStatus !== 'pending' && (
              <form onSubmit={apply} className="mt-6 grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#D4AF37]">
                    Category
                  </label>

                  <select
                    className="w-full rounded-xl border border-[#D4AF37]/20 bg-[#111111] p-3 text-white outline-none focus:border-[#D4AF37]"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">Select Category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#D4AF37]">
                    Documents (CNIC, Certificate)
                  </label>

                  <input
                    className="w-full rounded-xl border border-[#D4AF37]/20 bg-[#111111] p-3 text-sm text-gray-300 file:mr-3 file:rounded-lg file:border-0 file:bg-[#D4AF37] file:px-3 file:py-2 file:font-bold file:text-black"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={(e) => setFiles(Array.from(e.target.files))}
                  />

                  <p className="mt-2 text-xs text-gray-500">
                    PDF / JPG / PNG / WEBP, max 5MB
                  </p>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#D4AF37]">
                    About You
                  </label>

                  <textarea
                    className="w-full rounded-xl border border-[#D4AF37]/20 bg-[#111111] p-3 text-white outline-none placeholder:text-gray-600 focus:border-[#D4AF37]"
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Experience, skills, area covered..."
                  />
                </div>

                <button className={`${goldButton} md:col-span-2`} disabled={busy}>
                  {busy ? 'Uploading...' : 'Submit for Verification'}
                </button>

              </form>
            )}

            {user.verificationStatus === 'pending' && (
              <p className="mt-3 text-sm text-gray-400">
                We will notify you as soon as the admin decides.
              </p>
            )}

          </div>
        )}

        {/* Job Tabs */}
        <div className="mt-10 flex flex-wrap gap-3">

          <button onClick={() => setTab('open')} className={tabStyle(tab === 'open')}>
            New Jobs ({open.length})
          </button>

          <button onClick={() => setTab('mine')} className={tabStyle(tab === 'mine')}>
            My Jobs ({mine.length})
          </button>

        </div>

        {/* Jobs Grid */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">

          {/* Open Jobs */}
          {tab === 'open' && open.length === 0 && (
            <div className={`${card} p-10 text-center text-gray-400 md:col-span-2`}>
              {verified
                ? 'No new jobs right now. New job alerts appear here live.'
                : 'Verification is required to see jobs.'}
            </div>
          )}

          {tab === 'open' && open.map((b) => (
            <div key={b._id} className={`${card} p-6 transition hover:border-[#D4AF37]/50`}>

              <div className="flex justify-between gap-3">
                <div className="font-mono text-xs text-gray-500">
                  {b.trackingNumber}
                </div>
                <StatusBadge status={b.status} />
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                {b.serviceTitle}
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                {b.area} - {b.address}
              </p>

              {b.notes && (
                <p className="mt-3 rounded-xl bg-[#111111] p-3 text-sm text-gray-400">
                  "{b.notes}"
                </p>
              )}

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-lg font-extrabold text-[#D4AF37]">
                  PKR {b.amount.toLocaleString()}
                </span>

                <button
                  className={goldButton}
                  onClick={() => act(b._id, 'Accepted')}
                >
                  Accept Job
                </button>
              </div>

            </div>
          ))}

          {/* My Jobs */}
          {tab === 'mine' && mine.length === 0 && (
            <div className={`${card} p-10 text-center text-gray-400 md:col-span-2`}>
              You have not accepted any job yet.
            </div>
          )}

          {tab === 'mine' && mine.map((b) => (
            <div key={b._id} className={`${card} p-6 transition hover:border-[#D4AF37]/50`}>

              <div className="flex justify-between gap-3">
                <div className="font-mono text-xs text-gray-500">
                  {b.trackingNumber}
                </div>
                <StatusBadge status={b.status} />
              </div>

              <h3 className="mt-4 text-xl font-bold">
                {b.serviceTitle}
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                {b.customer?.name}
                {b.customer?.phone && ` - ${b.customer.phone}`}
              </p>

              <p className="mt-1 text-sm text-gray-400">
                {b.address}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                <span className="text-sm font-bold text-[#D4AF37]">
                  PKR {b.amount.toLocaleString()} - {b.paid ? 'Paid' : 'Unpaid'}
                </span>

                <div className="flex flex-wrap gap-2">

                  <Link
                    to={`/booking/${b._id}`}
                    className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm font-bold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    Details
                  </Link>

                  {NEXT[b.status] && (
                    <button
                      className={`${goldButton} !px-4 !py-2 text-sm`}
                      onClick={() => act(b._id, NEXT[b.status])}
                    >
                      {NEXT[b.status]}
                    </button>
                  )}

                </div>
              </div>

            </div>
          ))}

        </div>

        {/* Earnings Summary */}
        {user.role === 'provider' && mine.length > 0 && (
          <div className={`${card} mt-8 flex flex-wrap items-center justify-between gap-3 p-6`}>
            <div>
              <div className="text-sm font-semibold text-gray-400">
                Completed Paid Jobs Value
              </div>
              <div className="mt-1 text-2xl font-extrabold text-[#D4AF37]">
                PKR {earned.toLocaleString()}
              </div>
            </div>

            <div className="rounded-xl bg-[#D4AF37]/10 px-4 py-2 text-sm font-bold text-[#D4AF37]">
              Earnings Summary
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
