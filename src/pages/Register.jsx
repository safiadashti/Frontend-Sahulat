
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext.jsx';

export const CATEGORIES = ['Electrician', 'Plumber', 'Tutor', 'Appliance Repair', 'Health', 'Bills', 'Cleaning'];
export const AREAS = ['Gulshan-e-Iqbal', 'North Nazimabad', 'DHA', 'Clifton', 'Saddar', 'Korangi', 'Malir', 'Johar'];

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ defaultValues: { role: 'customer' } });
  const { login } = useAuth();
  const nav = useNavigate();
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const role = watch('role');

  const onSubmit = async (v) => {
    setBusy(true);
    setErr('');
    try {
      const { data } = await api.post('/auth/register', v);
      login(data.token, data.user);
      nav(`/${data.user.role}`, { replace: true });
    } catch (e) {
      setErr(errMsg(e));
    }
    setBusy(false);
  };

  const inputStyle = "w-full rounded-xl border border-[#D4AF37]/30 bg-[#111111] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition";

  const labelStyle = "mb-1.5 block text-sm font-semibold text-[#D4AF37]";

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-12 text-white">
      <div className="mx-auto max-w-xl">

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 rounded-2xl border border-[#D4AF37]/30 bg-[#1F1F1F] p-7 shadow-2xl shadow-black/30"
        >

          <div className="text-center">
            <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-[#D4AF37] text-2xl font-extrabold text-[#111111]">
              S
            </div>

            <h1 className="text-2xl font-extrabold text-white">
              Create your <span className="text-[#D4AF37]">Account</span>
            </h1>

            <p className="mt-1 text-sm text-gray-400">
              Join Sahulat and enjoy trusted everyday services.
            </p>
          </div>

          {err && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {err}
            </div>
          )}

          <div>
            <label className={labelStyle}>Select Account Type</label>

            <div className="grid grid-cols-3 gap-2">
              {['customer', 'provider', 'admin'].map((r) => (
                <label
                  key={r}
                  className={`cursor-pointer rounded-xl border p-3 text-center text-sm font-semibold capitalize transition ${
                    role === r
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#111111]'
                      : 'border-[#D4AF37]/30 bg-[#111111] text-white hover:border-[#D4AF37] hover:text-[#D4AF37]'
                  }`}
                >
                  <input
                    type="radio"
                    value={r}
                    className="hidden"
                    {...register('role')}
                  />
                  {r}
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <div>
              <label className={labelStyle}>Full name</label>
              <input
                className={inputStyle}
                placeholder="Enter your name"
                {...register('name', { required: 'Name is required' })}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className={labelStyle}>Phone</label>
              <input
                className={inputStyle}
                placeholder="03XX-XXXXXXX"
                {...register('phone')}
              />
            </div>

          </div>

          <div>
            <label className={labelStyle}>Email</label>
            <input
              className={inputStyle}
              type="email"
              placeholder="Enter your email"
              {...register('email', { required: 'Email is required' })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className={labelStyle}>Password (min 6)</label>
            <input
              className={inputStyle}
              type="password"
              placeholder="Create a password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'At least 6 characters'
                }
              })}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className={labelStyle}>Area</label>
            <select className={inputStyle} {...register('area')}>
              <option value="" className="bg-[#1F1F1F]">Select area</option>
              {AREAS.map((a) => (
                <option key={a} value={a} className="bg-[#1F1F1F]">{a}</option>
              ))}
            </select>
          </div>

          {role === 'provider' && (
            <div>
              <label className={labelStyle}>Your service category</label>
              <select
                className={inputStyle}
                {...register('category', { required: role === 'provider' })}
              >
                <option value="" className="bg-[#1F1F1F]">Select category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="bg-[#1F1F1F]">{c}</option>
                ))}
              </select>
            </div>
          )}

          {role === 'admin' && (
            <div>
              <label className={labelStyle}>Admin invite code</label>
              <input
                className={inputStyle}
                {...register('inviteCode', { required: role === 'admin' })}
                placeholder="Enter invite code"
              />
              <p className="mt-1 text-xs text-gray-400">
                Admin accounts need a valid invite code.
              </p>
            </div>
          )}

          <button
            className="w-full rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-[#111111] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={busy}
          >
            {busy ? 'Creating...' : 'Create account'}
          </button>

          <div className="text-center text-sm text-gray-400">
            Already registered?{' '}
            <Link
              className="font-bold text-[#D4AF37] hover:text-white"
              to="/login"
            >
              Login
            </Link>
          </div>

          <div className="border-t border-[#D4AF37]/20 pt-4 text-center text-xs text-gray-500">
            © Sahulat - One App for Everyday Services
          </div>

        </form>
      </div>
    </div>
  );
}

