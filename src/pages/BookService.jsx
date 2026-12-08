
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext.jsx';
import { AREAS } from './Register.jsx';

export default function BookService() {
  const { id } = useParams();
  const { user, toast } = useAuth();
  const nav = useNavigate();

  const [service, setService] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: { area: user?.area || '' }
  });

  useEffect(() => {
    api.get('/services')
      .then((r) =>
        setService(r.data.services.find((s) => s._id === id) || false)
      )
      .catch((e) => setErr(errMsg(e)));
  }, [id]);

  const onSubmit = async (v) => {
    setBusy(true);
    setErr('');

    try {
      const { data } = await api.post('/bookings', {
        serviceId: id,
        ...v
      });

      toast(`Booking ${data.booking.trackingNumber} created`, 'success');
      nav(`/booking/${data.booking._id}`);
    } catch (e) {
      setErr(errMsg(e));
    }

    setBusy(false);
  };

  const fieldClass =
    "w-full rounded-xl border border-[#D4AF37]/30 bg-[#111111] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40";

  if (service === null) {
    return (
      <div className="min-h-screen bg-[#111111] p-20 text-center text-[#D4AF37]">
        {err || 'Loading...'}
      </div>
    );
  }

  if (service === false) {
    return (
      <div className="min-h-screen bg-[#111111] p-20 text-center text-gray-400">
        Service not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        {/* PAGE HEADING */}
        <div className="mb-8 text-center">
          <p className="font-semibold uppercase tracking-widest text-[#D4AF37]">
            SAHULAT SERVICES
          </p>

          <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">
            Book Your <span className="text-[#D4AF37]">Service</span>
          </h1>

          <p className="mt-3 text-gray-400">
            Fill in your details and get trusted professional help.
          </p>
        </div>

        <div className="grid items-start gap-7 md:grid-cols-5">

          {/* SERVICE DETAILS */}
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#1F1F1F] shadow-xl md:col-span-2">

            <div className="h-52 bg-[#111111]">
              {service.image && (
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}
            </div>

            <div className="p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                {service.category}
              </div>

              <h2 className="mt-2 text-2xl font-extrabold text-white">
                {service.title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {service.description}
              </p>

              <div className="mt-6 border-t border-[#D4AF37]/20 pt-5">
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Service Price
                </p>

                <div className="mt-2 text-3xl font-extrabold text-[#D4AF37]">
                  PKR {Number(service.price || 0).toLocaleString()}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#D4AF37]/30 bg-[#111111] p-4">
                <p className="text-xs text-gray-400">
                  Your Sahulat Wallet
                </p>

                <p className="mt-1 text-xl font-bold text-[#D4AF37]">
                  PKR {user?.wallet?.toLocaleString() || 0}
                </p>
              </div>
            </div>
          </div>

          {/* BOOKING FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-2xl border border-[#D4AF37]/30 bg-[#1F1F1F] p-6 shadow-xl md:col-span-3 md:p-8"
          >
            <h2 className="border-b border-[#D4AF37]/20 pb-4 text-2xl font-extrabold text-[#D4AF37]">
              Booking Details
            </h2>

            {err && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                {err}
              </div>
            )}

            {/* AREA */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-200">
                Select Your Area *
              </label>

              <select
                className={fieldClass}
                {...register('area', {
                  required: 'Select your area'
                })}
              >
                <option value="">Select area</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>

              {errors.area && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.area.message}
                </p>
              )}
            </div>

            {/* ADDRESS */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-200">
                Full Address *
              </label>

              <input
                className={fieldClass}
                placeholder="House, street, landmark"
                {...register('address', {
                  required: 'Address is required'
                })}
              />

              {errors.address && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* DATE */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-200">
                Preferred Date & Time
              </label>

              <input
                className={fieldClass}
                type="datetime-local"
                {...register('scheduledAt')}
              />
            </div>

            {/* NOTES */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-200">
                Describe Your Problem
              </label>

              <textarea
                className={fieldClass}
                rows={4}
                placeholder="Describe the service you need..."
                {...register('notes')}
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-[#D4AF37] px-6 py-4 font-extrabold text-black shadow-lg transition hover:bg-[#E5C45A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? 'Booking...' : 'Confirm Booking →'}
            </button>

            <p className="text-center text-xs text-gray-500">
              You can pay from your Sahulat Wallet after booking.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
