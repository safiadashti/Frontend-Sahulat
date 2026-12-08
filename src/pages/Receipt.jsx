
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import api, { errMsg } from '../api';

export default function Receipt() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    api.get(`/payments/receipt/${id}`)
      .then((r) => setData(r.data))
      .catch((e) => setErr(errMsg(e)));
  }, [id]);

  if (err)
    return (
      <div className="min-h-screen bg-[#111111] p-20 text-center text-rose-500">
        {err}
      </div>
    );

  if (!data)
    return (
      <div className="min-h-screen bg-[#111111] p-20 text-center text-[#D4AF37]">
        Loading...
      </div>
    );

  const { booking: b, payment: p } = data;

  const trackUrl = `${window.location.origin}/track/${b.trackingNumber}`;

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-10 text-white">

      <div className="mx-auto max-w-xl">

        <div
          className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#1F1F1F] shadow-2xl shadow-black/40"
          id="receipt"
        >

          {/* Header */}
          <div className="bg-[#D4AF37] p-6 text-[#111111]">
            <div className="text-xs font-bold uppercase tracking-[0.3em]">
              Payment Receipt
            </div>

            <div className="mt-2 text-3xl font-extrabold">
              Sahulat<span className="text-white">.</span>
            </div>

            <p className="mt-1 text-sm font-medium text-[#111111]/70">
              Your trusted everyday services platform
            </p>
          </div>

          {/* Receipt Details */}
          <div className="space-y-4 p-6 text-sm">

            {[
              ['Receipt No.', p.receiptNumber],
              ['Tracking No.', b.trackingNumber],
              ['Service', b.serviceTitle],
              ['Customer', b.customer?.name],
              ['Provider', b.provider?.name || 'Not assigned'],
              ['Method', p.method],
              ['Date', new Date(p.createdAt).toLocaleString()],
              ['Status', p.status],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between gap-4 border-b border-[#D4AF37]/20 pb-3"
              >
                <span className="text-gray-400">{k}</span>

                <span className="text-right font-semibold text-white">
                  {v || 'N/A'}
                </span>
              </div>
            ))}

            {/* Total */}
            <div className="flex items-center justify-between border-t border-[#D4AF37]/30 pt-5 text-lg font-extrabold">
              <span className="text-white">Total Paid</span>

              <span className="text-[#D4AF37]">
                PKR {p.amount.toLocaleString()}
              </span>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center gap-3 pt-6">

              <div className="rounded-2xl bg-white p-4">
                <QRCodeSVG value={trackUrl} size={140} />
              </div>

              <div className="text-xs font-medium text-gray-400">
                Scan to track this booking
              </div>

              <div className="text-xs font-bold tracking-wider text-[#D4AF37]">
                THANK YOU FOR CHOOSING SAHULAT
              </div>

            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row print:hidden">

          <button
            className="flex-1 rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-[#111111] transition hover:bg-[#e5c454]"
            onClick={() => window.print()}
          >
            Print / Save PDF
          </button>

          <Link
            to={`/booking/${b._id}`}
            className="flex-1 rounded-xl border border-[#D4AF37] px-5 py-3 text-center font-bold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#111111]"
          >
            Back to Booking
          </Link>

        </div>
      </div>

      {/* Print Styling */}
      <style>{`
        @media print {
          body {
            background: white !important;
          }

          body * {
            visibility: hidden;
          }

          #receipt, #receipt * {
            visibility: visible;
          }

          #receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: #1F1F1F !important;
            color: white !important;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>

    </div>
  );
}
