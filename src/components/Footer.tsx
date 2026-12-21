import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { clinicData } from '../data/clinicData';

interface FooterProps {
  onBookClick: () => void;
}

export function Footer({ onBookClick }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullAddress = clinicData.footer.addressLines.join(', ');
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleAnchorClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-navy-900 text-slate-200 pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#top');
              }}
              className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight"
            >
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-teal-600 text-white inline-flex items-center justify-center shrink-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M7 4c-2 0-3.5 1.8-3.5 4.2 0 2.7 1.4 5 2 8.2.3 1.7.9 3.6 2.1 3.6 1 0 1.4-1.3 1.8-2.7.4-1.2 1.1-2.3 2.6-2.3s2.2 1.1 2.6 2.3c.4 1.4.8 2.7 1.8 2.7 1.2 0 1.8-1.9 2.1-3.6.6-3.2 2-5.5 2-8.2C20.5 5.8 19 4 17 4c-1.8 0-3.1.9-5 .9S8.8 4 7 4Z" />
                </svg>
              </span>
              <span>{clinicData.brand.name}</span>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {clinicData.footer.description}
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  {clinicData.footer.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="text-xs text-slate-400 mt-1">{clinicData.footer.landmark}</p>
                </div>
              </div>

              <a
                href={clinicData.footer.phoneHref}
                className="flex items-center gap-2.5 text-slate-200 hover:text-teal-300 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <span>{clinicData.footer.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${clinicData.footer.email}`}
                className="flex items-center gap-2.5 text-slate-200 hover:text-teal-300 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <span>{clinicData.footer.email}</span>
              </a>
            </div>
          </div>

          {/* Quick Links & Timings */}
          <div className="lg:col-span-3 space-y-7">
            <div>
              <h3 className="font-display font-semibold text-sm text-white mb-3.5">
                {clinicData.footer.quickLinksHeading}
              </h3>
              <ul className="space-y-2 text-sm">
                {clinicData.navigation.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleAnchorClick(link.href);
                      }}
                      className="text-slate-300 hover:text-teal-300 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#appointment"
                    onClick={(e) => {
                      e.preventDefault();
                      onBookClick();
                    }}
                    className="text-teal-300 font-medium hover:text-teal-200 transition-colors"
                  >
                    Book Appointment
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-white mb-3">
                {clinicData.footer.timingsHeading}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {clinicData.footer.timings.map((slot) => (
                  <li key={slot.days} className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-white">{slot.days}</p>
                      <p className="text-slate-300 tabular-nums">{slot.hours}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clinic Map Placeholder */}
          <div className="lg:col-span-5">
            <h3 className="font-display font-semibold text-sm text-white mb-3.5">
              {clinicData.footer.locationHeading}
            </h3>
            <div className="rounded-2xl overflow-hidden bg-navy-800 border border-white/10">
              {/* Architectural SVG Neighborhood Map */}
              <div className="relative h-48 w-full bg-[#0f2b4c] overflow-hidden">
                <svg
                  viewBox="0 0 420 200"
                  role="img"
                  aria-label="Placeholder map showing BrightSmile Dental Care on 100 Feet Road, Indiranagar, Bengaluru"
                  className="w-full h-full object-cover"
                >
                  <rect width="420" height="200" fill="#102c4d" />
                  {/* City blocks */}
                  <rect x="20" y="20" width="110" height="65" rx="6" fill="#16375e" />
                  <rect x="155" y="20" width="115" height="65" rx="6" fill="#16375e" />
                  <rect x="295" y="20" width="105" height="65" rx="6" fill="#16375e" />
                  <rect x="20" y="110" width="110" height="70" rx="6" fill="#16375e" />
                  <rect x="155" y="110" width="115" height="70" rx="6" fill="#16375e" />
                  <rect x="295" y="110" width="105" height="70" rx="6" fill="#16375e" />

                  {/* Roads */}
                  <line x1="0" y1="98" x2="420" y2="98" stroke="#1e497a" strokeWidth="14" />
                  <line x1="142" y1="0" x2="142" y2="200" stroke="#225288" strokeWidth="16" />
                  <line x1="282" y1="0" x2="282" y2="200" stroke="#1a416e" strokeWidth="10" />

                  {/* Road labels */}
                  <text x="168" y="102" fill="#94a3b8" fontSize="9" fontWeight="600">
                    12th Main Rd
                  </text>
                  <text
                    x="145"
                    y="165"
                    fill="#cbd5e1"
                    fontSize="9"
                    fontWeight="600"
                    transform="rotate(-90 145 165)"
                  >
                    100 Feet Rd
                  </text>

                  {/* Metro badge */}
                  <rect x="304" y="128" width="84" height="22" rx="4" fill="#0b1f3a" />
                  <text x="313" y="142" fill="#5eead4" fontSize="8.5" fontWeight="600">
                    Indiranagar Metro
                  </text>

                  {/* Clinic Pin */}
                  <circle cx="212" cy="72" r="18" fill="#0d9488" fillOpacity="0.24" />
                  <circle cx="212" cy="72" r="9" fill="#14b8a6" stroke="#ffffff" strokeWidth="2.5" />
                  <rect x="150" y="34" width="124" height="24" rx="6" fill="#ffffff" />
                  <text x="160" y="50" fill="#0b1f3a" fontSize="9.5" fontWeight="700">
                    BrightSmile Dental Care
                  </text>
                </svg>
              </div>

              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-navy-800/80">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {clinicData.footer.mapTitle}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {clinicData.footer.mapSubtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                        <span>{clinicData.footer.copiedAddressLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{clinicData.footer.copyAddressLabel}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onBookClick}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {clinicData.footer.directionsLabel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>{clinicData.footer.copyright}</p>
          <p>{clinicData.footer.demoDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
