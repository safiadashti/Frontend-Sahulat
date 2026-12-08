import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const CATS = [
  { name: 'Electrician', ur: 'الیکٹریشن', icon: '⚡' },
  { name: 'Plumber', ur: 'پلمبر', icon: '🚿' },
  { name: 'Tutor', ur: 'ٹیوٹر', icon: '📚' },
  { name: 'Appliance Repair', ur: 'مرمت', icon: '🔧' },
  { name: 'Health', ur: 'صحت', icon: '🩺' },
  { name: 'Bills', ur: 'بل', icon: '💳' },
  { name: 'Cleaning', ur: 'صفائی', icon: '🧹' },
];

export default function Home() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/services')
      .then((r) => setServices((r.data.services || []).slice(0, 6)))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#111111] text-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#40351b] bg-gradient-to-br from-[#111111] via-[#19170f] to-[#29210f]">

        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl" />
        <div className="absolute -bottom-20 left-10 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">

          <div>
            <span className="inline-block rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#e8ca70]">
              PAKISTAN'S EVERYDAY SERVICES APP
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Har Khidmat,
              <br />
              <span className="text-[#d4af37]">ek app.</span>
            </h1>

            <p className="urdu mt-5 text-xl leading-[2.2] text-[#e8ca70]">
              گھر کی ہر سروس، ایک ہی جگہ
            </p>

            <p className="mt-3 max-w-lg leading-7 text-gray-300">
              Book electricians, plumbers, home tutors, appliance repair,
              doctors and bill help. Verified providers, live tracking
              and wallet payment.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/services"
                className="rounded-xl bg-[#d4af37] px-6 py-3 font-bold text-[#111111] shadow-lg shadow-[#d4af37]/20 transition hover:bg-[#f1d77a]"
              >
                Book a service →
              </Link>

              <Link
                to="/register"
                className="rounded-xl border border-[#d4af37] px-6 py-3 font-bold text-[#d4af37] transition hover:bg-[#d4af37]/10"
              >
                Join as provider
              </Link>

            </div>

            {/* STATS */}
            <div className="mt-10 grid grid-cols-3 gap-5">

              <div>
                <div className="text-2xl font-extrabold text-[#d4af37]">
                  500+
                </div>
                <div className="mt-1 text-xs text-gray-400">
                  Verified pros
                </div>
              </div>

              <div>
                <div className="text-2xl font-extrabold text-[#d4af37]">
                  Live
                </div>
                <div className="mt-1 text-xs text-gray-400">
                  Job tracking
                </div>
              </div>

              <div>
                <div className="text-2xl font-extrabold text-[#d4af37]">
                  24/7
                </div>
                <div className="mt-1 text-xs text-gray-400">
                  Chat support
                </div>
              </div>

            </div>
          </div>


      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16">

        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#d4af37]">
            What do you need today?
          </h2>

          <p className="mt-2 text-gray-400">
            Choose a category to see services
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">

          {CATS.map((c) => (
            <Link
              key={c.name}
           to={`/services?category=${encodeURIComponent(c.name)}`}
              className="rounded-2xl border border-[#40351b] bg-[#1c1c1c] p-5 text-center transition duration-300 hover:-translate-y-2 hover:border-[#d4af37] hover:bg-[#292313]"
            >

              <div className="text-4xl">
                {c.icon}
              </div>

              <div className="mt-3 text-sm font-bold text-white">
                {c.name}
              </div>

              <div className="urdu mt-2 text-xs text-[#d4af37]">
                {c.ur}
              </div>

            </Link>
          ))}

        </div>
{/* HERO SECTION */}
<section className="relative overflow-hidden border-b border-[#40351b] bg-gradient-to-br from-[#080b12] via-[#17150e] to-[#29210f]">

  <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">

    {/* LEFT CONTENT */}
    <div>
      <span className="inline-block rounded-full border border-[#d4af37] px-5 py-3 text-sm font-semibold text-[#e8ca70]">
        🏠 Pakistan's everyday services app
      </span>

      <h1 className="mt-7 text-5xl font-extrabold leading-tight text-white md:text-7xl">
        Har Khidmat,
        <br />
        <span className="text-[#f2bd38]">ek app.</span>
      </h1>

      <p className="urdu mt-5 text-2xl leading-relaxed text-[#e8ca70]">
        گھر کی ہر سروس، ایک ہی جگہ
      </p>

      <p className="mt-5 max-w-lg text-base leading-7 text-gray-300">
        Book electricians, plumbers, home tutors, appliance repair,
        doctors and bill help. Verified providers, live tracking
        and wallet payment.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/services"
          className="rounded-full bg-[#f2bd38] px-8 py-4 font-bold text-black shadow-lg transition hover:bg-[#ffe08a]"
        >
          Book a service →
        </Link>

        <Link
          to="/register"
          className="rounded-full border-2 border-[#d4af37] px-8 py-4 font-bold text-white transition hover:bg-[#d4af37] hover:text-black"
        >
          Join as provider
        </Link>
      </div>

      {/* STATS */}
      <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#d4af37]/40 pt-7">

        <div>
          <div className="text-3xl font-extrabold text-[#f2bd38]">500+</div>
          <div className="mt-1 text-xs text-gray-300">Verified pros</div>
        </div>

        <div>
          <div className="text-3xl font-extrabold text-[#f2bd38]">Live</div>
          <div className="mt-1 text-xs text-gray-300">Job tracking</div>
        </div>

        <div>
          <div className="text-3xl font-extrabold text-[#f2bd38]">24/7</div>
          <div className="mt-1 text-xs text-gray-300">Chat support</div>
        </div>

      </div>
    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="relative">
      <img
        src="/sahulat-worker.png"
        alt="Sahulat professional service providers"
        className="h-[400px] w-full rounded-3xl border border-[#d4af37]/50 object-cover object-[85%_center] shadow-2xl md:h-[560px]"
      />

      <div className="absolute -bottom-5 left-4 rounded-2xl border border-[#d4af37]/40 bg-[#171717] p-4 shadow-xl">
        <div className="text-xs text-gray-400">
          Professional Home Services
        </div>
        <div className="mt-1 font-bold text-[#d4af37]">
          Trusted Workers ✓
        </div>
      </div>
    </div>

  </div>
</section>
      </section>

      {/* POPULAR SERVICES */}
      {services.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12">

          <div className="flex items-end justify-between gap-3">

            <div>
              <h2 className="text-3xl font-extrabold text-[#d4af37]">
                Popular Services
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Explore our most popular services
              </p>
            </div>

            <Link
              to="/services"
              className="text-sm font-bold text-[#d4af37] hover:text-[#f1d77a]"
            >
              See all →
            </Link>

          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((s) => (
              <Link
                to={`/book/${s._id}`}
                key={s._id}
                className="overflow-hidden rounded-2xl border border-[#40351b] bg-[#1c1c1c] transition duration-300 hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-xl hover:shadow-[#d4af37]/10"
              >

                <div className="h-44 bg-[#292929]">

                  {s.image && (
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}

                </div>

                <div className="p-5">

                  <div className="text-xs font-bold uppercase tracking-wide text-[#d4af37]">
                    {s.category}
                  </div>

                  <div className="mt-2 text-lg font-bold text-white">
                    {s.title}
                  </div>

                  <div className="mt-2 line-clamp-2 text-sm text-gray-400">
                    {s.description}
                  </div>

                  <div className="mt-4 border-t border-[#40351b] pt-3 font-extrabold text-[#d4af37]">
                    PKR {Number(s.price || 0).toLocaleString()}
                  </div>

                </div>

              </Link>
            ))}

          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-16">

        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#d4af37]">
            How Sahulat Works
          </h2>

          <p className="mt-2 text-gray-400">
            Get your work done in four easy steps
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 md:grid-cols-4">

          {[
            ['1', 'Choose service', 'Pick what you need and your area.'],
            ['2', 'Provider accepts', 'A verified provider takes your job.'],
            ['3', 'Track live', 'See On the way and In Progress instantly.'],
            ['4', 'Pay & review', 'Pay from wallet, get a receipt, rate the work.'],
          ].map(([n, t, d]) => (

            <div
              key={n}
              className="rounded-2xl border border-[#40351b] bg-[#1c1c1c] p-6 transition hover:border-[#d4af37]"
            >

              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#d4af37] text-lg font-extrabold text-[#111111]">
                {n}
              </div>

              <div className="mt-4 font-bold text-[#d4af37]">
                {t}
              </div>

              <div className="mt-2 text-sm leading-6 text-gray-400">
                {d}
              </div>

            </div>

          ))}

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16">

        <div className="rounded-3xl border border-[#d4af37]/40 bg-gradient-to-r from-[#292313] to-[#171717] px-6 py-12 text-center">

          <h2 className="text-3xl font-extrabold text-[#d4af37]">
            Need a helping hand?
          </h2>

          <p className="mt-3 text-gray-300">
            Find trusted professionals for your everyday needs.
          </p>

          <Link
            to="/services"
            className="mt-7 inline-block rounded-xl bg-[#d4af37] px-7 py-3 font-bold text-[#111111] transition hover:bg-[#f1d77a]"
          >
            Explore Services →
          </Link>

        </div>
      </section>

    </div>
  );
}
