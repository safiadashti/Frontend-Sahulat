
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout, unread } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const link = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-[#D4AF37] text-[#111111]'
        : 'text-white hover:bg-[#1F1F1F] hover:text-[#D4AF37]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/30 bg-[#111111]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">

        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#D4AF37] text-lg font-extrabold text-[#111111]">
            S
          </span>
          <span className="text-xl font-extrabold tracking-tight text-white">
            Sahulat<span className="text-[#D4AF37]">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/services" className={link}>Services</NavLink>
          <NavLink to="/track" className={link}>Track</NavLink>
          {user && <NavLink to="/dashboard" className={link}>Dashboard</NavLink>}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <Link
                to="/notifications"
                className="relative rounded-xl border border-[#D4AF37]/40 p-2.5 text-[#D4AF37] hover:bg-[#1F1F1F]"
                aria-label="Notifications"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                  <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>
                </svg>
                {unread > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-[#111111]">
                    {unread}
                  </span>
                )}
              </Link>

              <div className="text-right leading-tight">
                <div className="text-sm font-semibold text-white">{user.name}</div>
                <div className="text-[11px] capitalize text-[#D4AF37]">{user.role}</div>
              </div>

              <button
                className="rounded-lg border border-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#111111]"
                onClick={() => { logout(); nav('/'); }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-white hover:text-[#D4AF37]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-bold text-[#111111] transition hover:bg-white"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-lg border border-[#D4AF37] p-2 text-[#D4AF37] hover:bg-[#1F1F1F] md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18"/>
          </svg>
        </button>
      </div>

      {open && (
        <div
          className="space-y-1 border-t border-[#D4AF37]/30 bg-[#1F1F1F] px-4 py-3 md:hidden"
          onClick={() => setOpen(false)}
        >
          <Link className="block rounded-lg px-3 py-2 text-white hover:bg-[#111111] hover:text-[#D4AF37]" to="/">Home</Link>
          <Link className="block rounded-lg px-3 py-2 text-white hover:bg-[#111111] hover:text-[#D4AF37]" to="/services">Services</Link>
          <Link className="block rounded-lg px-3 py-2 text-white hover:bg-[#111111] hover:text-[#D4AF37]" to="/track">Track booking</Link>

          {user ? (
            <>
              <Link className="block rounded-lg px-3 py-2 text-white hover:bg-[#111111] hover:text-[#D4AF37]" to="/dashboard">Dashboard</Link>
              <Link className="block rounded-lg px-3 py-2 text-white hover:bg-[#111111] hover:text-[#D4AF37]" to="/notifications">
                Notifications {unread > 0 && `(${unread})`}
              </Link>
              <button
                className="block w-full rounded-lg px-3 py-2 text-left text-[#D4AF37]"
                onClick={() => { logout(); nav('/'); }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="block rounded-lg px-3 py-2 text-white hover:text-[#D4AF37]" to="/login">Login</Link>
              <Link className="block rounded-lg px-3 py-2 font-semibold text-[#D4AF37]" to="/register">Get started</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
