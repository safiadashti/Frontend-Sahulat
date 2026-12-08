
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm();

  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async (v) => {
    setBusy(true);
    setErr('');

    try {
      const { data } = await api.post('/auth/login', v);
      login(data.token, data.user);

      nav(loc.state?.from || `/${data.user.role}`, {
        replace: true
      });
    } catch (e) {
      setErr(errMsg(e));
    }

    setBusy(false);
  };

  const demo = (email) => {
    setValue('email', email);
    setValue('password', 'password123');
  };

  const demoButton =
    'rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-sm font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black';

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-12 text-white">

      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">

        {/* Left Welcome Section */}
        <div className="hidden overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#1F1F1F] p-10 md:block">

          <div className="mb-6 inline-flex rounded-xl bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            Welcome to Sahulat
          </div>

          <h1 className="text-4xl font-extrabold leading-tight">
            Welcome <span className="text-[#D4AF37]">Back.</span>
          </h1>

          <p className="urdu mt-4 text-lg leading-[2.2] text-gray-300">
            خوش آمدید! اپنے اکاؤنٹ میں لاگ ان کریں
          </p>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            Your trusted everyday services platform.
            Login to manage bookings, services and your account.
          </p>

          {/* Demo Accounts */}
          <div className="mt-10 rounded-2xl border border-[#D4AF37]/20 bg-[#111111] p-5">

            <div className="mb-4 font-bold text-[#D4AF37]">
              Demo Accounts
            </div>

            <p className="mb-4 text-xs text-gray-500">
              Password: password123
            </p>

            <div className="flex flex-wrap gap-2">

              <button
                type="button"
                onClick={() => demo('customer@sahulat.pk')}
                className={demoButton}
              >
                Customer
              </button>

              <button
                type="button"
                onClick={() => demo('provider@sahulat.pk')}
                className={demoButton}
              >
                Provider
              </button>

              <button
                type="button"
                onClick={() => demo('admin@sahulat.pk')}
                className={demoButton}
              >
                Admin
              </button>

            </div>
          </div>

          <div className="mt-10 border-t border-[#D4AF37]/20 pt-5 text-xs tracking-widest text-gray-500">
            SAHULAT • YOUR TRUSTED SERVICES PLATFORM
          </div>

        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-3xl border border-[#D4AF37]/25 bg-[#1F1F1F] p-7 shadow-2xl shadow-black/40 sm:p-9"
        >

          <div className="mb-6">

            <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
              Account Access
            </div>

            <h2 className="text-3xl font-extrabold">
              Login to <span className="text-[#D4AF37]">Sahulat.</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Enter your details to access your account.
            </p>

          </div>

          {/* Error */}
          {err && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-400">
              {err}
            </div>
          )}

          {/* Email */}
          <div className="mt-5">

            <label className="mb-2 block text-sm font-semibold text-[#D4AF37]">
              Email Address
            </label>

            <input
              className="w-full rounded-xl border border-[#D4AF37]/20 bg-[#111111] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
              type="email"
              placeholder="Enter your email"
              {...register('email', {
                required: 'Email is required'
              })}
            />

            {errors.email && (
              <p className="mt-1 text-xs text-rose-400">
                {errors.email.message}
              </p>
            )}

          </div>

          {/* Password */}
          <div className="mt-5">

            <label className="mb-2 block text-sm font-semibold text-[#D4AF37]">
              Password
            </label>

            <input
              className="w-full rounded-xl border border-[#D4AF37]/20 bg-[#111111] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
              type="password"
              placeholder="Enter your password"
              {...register('password', {
                required: 'Password is required'
              })}
            />

            {errors.password && (
              <p className="mt-1 text-xs text-rose-400">
                {errors.password.message}
              </p>
            )}

          </div>

          {/* Login Button */}
          <button
            className="mt-7 w-full rounded-xl bg-[#D4AF37] py-3.5 font-extrabold text-[#111111] shadow-lg shadow-[#D4AF37]/10 transition hover:bg-[#e5c454] disabled:cursor-not-allowed disabled:opacity-50"
            disabled={busy}
          >
            {busy ? 'Signing in...' : 'Login to Account →'}
          </button>

          {/* Register */}
          <div className="mt-6 text-center text-sm text-gray-400">
            New here?{' '}
            <Link
              className="font-bold text-[#D4AF37] transition hover:text-[#e5c454]"
              to="/register"
            >
              Create Account
            </Link>
          </div>

          {/* Mobile Demo Accounts */}
          <div className="mt-7 border-t border-[#D4AF37]/20 pt-5 md:hidden">

            <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
              Try Demo Accounts
            </p>

            <div className="flex flex-wrap justify-center gap-2">

              <button
                type="button"
                onClick={() => demo('customer@sahulat.pk')}
                className={demoButton}
              >
                Customer
              </button>

              <button
                type="button"
                onClick={() => demo('provider@sahulat.pk')}
                className={demoButton}
              >
                Provider
              </button>

              <button
                type="button"
                onClick={() => demo('admin@sahulat.pk')}
                className={demoButton}
              >
                Admin
              </button>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
}
