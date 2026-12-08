import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#111111] text-white">

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">

        {/* Brand */}
        <div className="md:col-span-2">
          <div className="text-xl font-extrabold text-white">
            Sahulat<span className="text-[#D4AF37]">.</span>
          </div>

          <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
            Ek app, har khidmat. Book electricians, plumbers, tutors,
            appliance repair, doctors and more, in Urdu or English.
          </p>
        </div>

        {/* Explore */}
        <div>
          <div className="mb-3 text-sm font-bold text-[#D4AF37]">
            Explore
          </div>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/services" className="transition hover:text-[#D4AF37]">
                All services
              </Link>
            </li>

            <li>
              <Link to="/track" className="transition hover:text-[#D4AF37]">
                Track a booking
              </Link>
            </li>

            <li>
              <Link to="/register" className="transition hover:text-[#D4AF37]">
                Become a provider
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <div className="mb-3 text-sm font-bold text-[#D4AF37]">
            Support
          </div>

          <p className="text-sm leading-7 text-gray-400">
            Need help? Use the chat button at the bottom right to reach
            our customer service team.
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-[#D4AF37]/20 bg-[#1F1F1F] py-5 text-center text-xs text-gray-400">
        © 2026 <span className="font-semibold text-[#D4AF37]">Sahulat</span>
        {' '} - FemHack 2026 demo project. Wallet payments are simulated.
      </div>

    </footer>
  );
}
