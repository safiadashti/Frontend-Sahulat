
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext.jsx';

export default function Notifications() {
  const { tick, setUnread } = useAuth();
  const [items, setItems] = useState([]);

  const load = useCallback(() => {
    api.get('/notifications')
      .then((r) => {
        setItems(r.data.notifications);
        setUnread(r.data.unread);
      })
      .catch(() => {});
  }, [setUnread]);

  useEffect(() => {
    load();
  }, [load, tick]);

  const markOne = async (n) => {
    if (n.read) return;

    try {
      const { data } = await api.patch(`/notifications/${n._id}/read`);

      setItems((l) =>
        l.map((x) => (x._id === n._id ? data.notification : x))
      );

      setUnread(data.unread);
    } catch (error) {
      console.error('Unable to mark notification as read:', error);
    }
  };

  const markAll = async () => {
    try {
      await api.patch('/notifications/read-all');

      setItems((l) => l.map((x) => ({ ...x, read: true })));
      setUnread(0);
    } catch (error) {
      console.error('Unable to mark all notifications as read:', error);
    }
  };

  const unread = items.filter((i) => !i.read).length;

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-10 text-white">

      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
              Stay Updated
            </p>

            <h1 className="text-3xl font-extrabold">
              Notifications

              {unread > 0 && (
                <span className="ml-3 rounded-full bg-[#D4AF37] px-3 py-1 align-middle text-sm font-bold text-[#111111]">
                  {unread}
                </span>
              )}
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Keep track of your latest updates and bookings.
            </p>
          </div>

          {unread > 0 && (
            <button
              className="rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm font-bold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#111111]"
              onClick={markAll}
            >
              Mark All as Read
            </button>
          )}

        </div>

        {/* Notifications */}
        <div className="mt-8 space-y-4">

          {items.length === 0 && (
            <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-12 text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]/10 text-3xl text-[#D4AF37]">
                <span>♢</span>
              </div>

              <h3 className="text-lg font-bold text-white">
                No Notifications Yet
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                You're all caught up! New updates will appear here.
              </p>

            </div>
          )}

          {items.map((n) => (
            <div
              key={n._id}
              onClick={() => markOne(n)}
              className={`cursor-pointer rounded-2xl border p-5 transition duration-200 hover:border-[#D4AF37]/50 ${
                n.read
                  ? 'border-white/5 bg-[#1F1F1F] opacity-75'
                  : 'border-[#D4AF37]/50 bg-[#1F1F1F] shadow-lg shadow-[#D4AF37]/5'
              }`}
            >

              <div className="flex items-start justify-between gap-4">

                <div className="min-w-0">

                  <div className="flex items-center gap-2">

                    {!n.read && (
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D4AF37] shadow-sm shadow-[#D4AF37]" />
                    )}

                    <h3 className="font-bold text-white">
                      {n.title}
                    </h3>

                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {n.message}
                  </p>

                  <p className="mt-3 text-xs text-gray-500">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>

                  {!n.read && (
                    <span className="mt-3 inline-block rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#D4AF37]">
                      New Notification
                    </span>
                  )}

                </div>

                {n.booking && (
                  <Link
                    onClick={(e) => e.stopPropagation()}
                    to={`/booking/${n.booking}`}
                    className="shrink-0 rounded-lg border border-[#D4AF37]/40 px-3 py-2 text-sm font-bold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    Open
                  </Link>
                )}

              </div>

            </div>
          ))}

        </div>

        {/* Footer */}
        {items.length > 0 && (
          <p className="mt-8 text-center text-xs font-medium tracking-wider text-gray-500">
            SAHULAT • YOUR TRUSTED SERVICES PLATFORM
          </p>
        )}

      </div>
    </div>
  );
}
