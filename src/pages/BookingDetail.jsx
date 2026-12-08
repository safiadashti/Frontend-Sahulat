
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext.jsx';
import StatusBadge, { Stepper, VerifiedBadge } from '../components/StatusBadge.jsx';

const NEXT_PROVIDER = {
  Requested: 'Accepted',
  Accepted: 'On the way',
  'On the way': 'In Progress',
  'In Progress': 'Completed'
};

export default function BookingDetail() {
  const { id } = useParams();
  const { user, tick, toast, refreshUser } = useAuth();

  const [b, setB] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const payKey = useRef(null);

  const load = useCallback(() => {
    api.get(`/bookings/${id}`)
      .then((r) => setB(r.data.booking))
      .catch((e) => setErr(errMsg(e)));
  }, [id]);

  useEffect(() => {
    load();
  }, [load, tick]);

  const setStatus = async (status) => {
    setBusy(true);
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      await load();
      refreshUser();
    } catch (e) {
      toast(errMsg(e), 'error');
    }
    setBusy(false);
  };

  const pay = async () => {
    setBusy(true);

    if (!payKey.current) {
      payKey.current = `pay-${id}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    try {
      const { data } = await api.post(
        '/payments/pay',
        { bookingId: id },
        { headers: { 'Idempotency-Key': payKey.current } }
      );

      toast(
        data.replayed
          ? 'Already paid (no double charge)'
          : 'Payment successful',
        'success'
      );

      payKey.current = null;
      await load();
      refreshUser();
    } catch (e) {
      toast(errMsg(e), 'error');
    }

    setBusy(false);
  };

  const review = async () => {
    try {
      await api.post(`/bookings/${id}/review`, { rating, comment });
      toast('Thanks for your review', 'success');
      load();
    } catch (e) {
      toast(errMsg(e), 'error');
    }
  };

  if (err) {
    return (
      <div className="min-h-screen bg-[#111111] p-20 text-center text-rose-400">
        {err}
      </div>
    );
  }

  if (!b) {
    return (
      <div className="min-h-screen bg-[#111111] p-20 text-center text-gray-400">
        Loading...
      </div>
    );
  }

  const isCustomer = user.role === 'customer';
  const isProvider = user.role === 'provider';
  const isAdmin = user.role === 'admin';

  const next = NEXT_PROVIDER[b.status];

  const canCancel =
    (isCustomer && ['Requested', 'Accepted'].includes(b.status)) ||
    (isAdmin && !['Completed', 'Cancelled'].includes(b.status));

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-10 text-white">
      <div className="mx-auto max-w-4xl">

        {/* Booking Details */}
        <div className="card rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-6 shadow-xl">

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="font-mono text-sm text-gray-400">
                {b.trackingNumber}
              </div>

              <h1 className="text-2xl font-extrabold text-[#D4AF37]">
                {b.serviceTitle}
              </h1>

              <div className="text-sm text-gray-400">
                {b.category} - {b.area}
              </div>
            </div>

            <StatusBadge status={b.status} />
          </div>

          <div className="mt-8">
            <Stepper status={b.status} />
          </div>

          {/* Address and Provider */}
          <div className="mt-8 grid gap-4 text-sm sm:grid-cols-2">

            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#111111] p-4">
              <div className="mb-2 font-bold text-[#D4AF37]">
                Address
              </div>

              <div className="text-gray-200">{b.address}</div>

              {b.scheduledAt && (
                <div className="mt-2 text-gray-400">
                  Scheduled: {new Date(b.scheduledAt).toLocaleString()}
                </div>
              )}

              {b.notes && (
                <div className="mt-2 text-gray-400">
                  Note: {b.notes}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#111111] p-4">
              <div className="mb-2 font-bold text-[#D4AF37]">
                {isProvider ? 'Customer' : 'Provider'}
              </div>

              {isProvider || isAdmin ? (
                <div className="text-gray-200">
                  {b.customer?.name}{' '}
                  {b.customer?.phone && `- ${b.customer.phone}`}
                </div>
              ) : null}

              {!isProvider && (
                b.provider ? (
                  <div className="flex items-center gap-2 text-gray-200">
                    {b.provider.name}

                    {b.provider.verificationStatus === 'verified' && (
                      <VerifiedBadge small />
                    )}

                    {b.provider.phone && (
                      <span className="text-gray-400">
                        - {b.provider.phone}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="text-gray-400">
                    Waiting for a provider to accept...
                  </div>
                )
              )}
            </div>
          </div>

          {/* Payment and Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">

            <div className="text-xl font-extrabold text-[#D4AF37]">
              PKR {b.amount.toLocaleString()}
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                b.paid
                  ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                  : 'border border-amber-500/30 bg-amber-500/10 text-amber-400'
              }`}
            >
              {b.paid ? 'Paid' : 'Unpaid'}
            </span>

            <div className="ml-auto flex flex-wrap gap-2">

              {isCustomer && !b.paid && b.status !== 'Cancelled' && (
                <button
                  className="rounded-lg bg-[#D4AF37] px-4 py-2 font-bold text-black transition hover:bg-[#b8962e] disabled:opacity-50"
                  disabled={busy}
                  onClick={pay}
                >
                  Pay from wallet
                </button>
              )}

              {b.paid && (
                <Link
                  to={`/receipt/${b._id}`}
                  className="rounded-lg border border-[#D4AF37] px-4 py-2 font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
                >
                  View receipt
                </Link>
              )}

              {(isProvider || isAdmin) && next && (
                <button
                  className="rounded-lg bg-[#D4AF37] px-4 py-2 font-bold text-black transition hover:bg-[#b8962e] disabled:opacity-50"
                  disabled={busy}
                  onClick={() => setStatus(next)}
                >
                  Mark: {next}
                </button>
              )}

              {canCancel && (
                <button
                  className="rounded-lg border border-rose-500 px-4 py-2 font-semibold text-rose-400 transition hover:bg-rose-500 hover:text-white disabled:opacity-50"
                  disabled={busy}
                  onClick={() =>
                    window.confirm('Cancel this booking?') &&
                    setStatus('Cancelled')
                  }
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {isCustomer && !b.paid && b.status !== 'Cancelled' && (
            <p className="mt-3 text-xs text-gray-400">
              Wallet balance: PKR {user.wallet?.toLocaleString()}.
              Clicking pay twice is safe - you are never charged twice.
            </p>
          )}
        </div>

        {/* Review Section */}
        {isCustomer && b.status === 'Completed' && !b.reviewed && (
          <div className="card mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-6">

            <h2 className="font-extrabold text-[#D4AF37]">
              Rate this service
            </h2>

            <div className="mt-2 flex gap-1 text-3xl">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setRating(n)}
                  className={
                    n <= rating
                      ? 'text-[#D4AF37]'
                      : 'text-gray-600'
                  }
                >
                  &#9733;
                </button>
              ))}
            </div>

            <textarea
              className="mt-3 w-full rounded-xl border border-[#D4AF37]/30 bg-[#111111] p-3 text-white placeholder-gray-500 outline-none focus:border-[#D4AF37]"
              rows={2}
              placeholder="Write a short review (optional)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <button
              className="mt-3 rounded-lg bg-[#D4AF37] px-5 py-2 font-bold text-black transition hover:bg-[#b8962e]"
              onClick={review}
            >
              Submit review
            </button>
          </div>
        )}

        {/* Status History */}
        <div className="card mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-6">

          <h2 className="font-extrabold text-[#D4AF37]">
            Status history
          </h2>

          <ol className="mt-4 space-y-3 border-l-2 border-[#D4AF37]/40 pl-5">
            {[...b.history].reverse().map((h, i) => (
              <li key={i} className="relative">

                <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-[#D4AF37]" />

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={h.status} />

                  <span className="text-xs text-gray-400">
                    {new Date(h.at).toLocaleString()}
                  </span>
                </div>

                <div className="text-xs text-gray-400">
                  {h.byName ? `by ${h.byName}` : ''}
                  {' '}
                  {h.note ? `- ${h.note}` : ''}
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-4 text-[11px] text-gray-500">
            History is permanent and cannot be edited.
          </p>
        </div>

      </div>
    </div>
  );
}
