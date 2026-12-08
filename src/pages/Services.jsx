
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api';
import { CATEGORIES } from './Register.jsx';

export default function Services() {
  const [sp, setSp] = useSearchParams();
  const category = sp.get('category') || '';
  const [q, setQ] = useState('');
  const [list, setList] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category) params.category = category;
    if (q) params.q = q;

    api.get('/services', { params })
      .then((r) => setList(r.data.services))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, q]);

  useEffect(() => {
    api.get('/services/providers/verified', {
      params: category ? { category } : {}
    }).then((r) => setProviders(r.data.providers)).catch(() => {});
  }, [category]);

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        <h1 className="text-3xl font-extrabold text-white">
          Our <span className="text-[#D4AF37]">Services</span>
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Find trusted professionals for your everyday needs.
        </p>

        <div className="mt-5 flex flex-col gap-3 md:flex-row">

          <input
            className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#1F1F1F] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] md:max-w-sm"
            placeholder="Search services..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSp({})}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                !category
                  ? 'border-[#D4AF37] bg-[#D4AF37] text-[#111111]'
                  : 'border-[#D4AF37]/40 bg-[#1F1F1F] text-white hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              All
            </button>

            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setSp({ category: c })}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  category === c
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#111111]'
                    : 'border-[#D4AF37]/40 bg-[#1F1F1F] text-white hover:border-[#D4AF37] hover:text-[#D4AF37]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-[#D4AF37]">
            Loading services...
          </div>
        ) : list.length === 0 ? (
          <div className="py-20 text-center text-gray-400">
            No services found.
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((s) => (
              <div
                key={s._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-[#D4AF37]/10"
              >
                <div className="h-40 bg-[#111111]">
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

                <div className="flex flex-1 flex-col p-4">
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    {s.category}
                  </div>

                  <div className="mt-1 font-bold leading-snug text-white">
                    {s.title}
                  </div>

                  {s.titleUr && (
                    <div className="urdu text-sm text-gray-400">
                      {s.titleUr}
                    </div>
                  )}

                  <div className="mt-1 flex-1 text-sm text-gray-400">
                    {s.description}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="font-extrabold text-[#D4AF37]">
                      PKR {s.price.toLocaleString()}
                    </div>

                    <Link
                      to={`/book/${s._id}`}
                      className="rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-bold text-[#111111] transition hover:bg-white"
                    >
                      Book now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {providers.length > 0 && (
          <div className="mt-12">

            <h2 className="text-xl font-extrabold text-white">
              Verified <span className="text-[#D4AF37]">Providers</span>
              {category && ` - ${category}`}
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Professionals you can trust.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {providers.map((p) => (
                <div
                  key={p._id}
                  className="rounded-2xl border border-[#D4AF37]/20 bg-[#1F1F1F] p-4 transition hover:border-[#D4AF37] hover:shadow-lg hover:shadow-[#D4AF37]/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-bold text-white">
                      {p.name}
                    </div>

                    <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2 py-0.5 text-[10px] font-semibold text-[#D4AF37]">
                      &#10003; Verified
                    </span>
                  </div>

                  <div className="text-xs text-gray-400">
                    {p.category} - {p.area}
                  </div>

                  <div className="mt-2 text-sm text-gray-300">
                    {p.bio}
                  </div>

                  <div className="mt-2 text-sm font-semibold text-[#D4AF37]">
                    &#9733; {p.ratingAvg || 'New'}
                    {p.ratingCount > 0 && (
                      <span className="font-normal text-gray-400">
                        {' '}({p.ratingCount})
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

