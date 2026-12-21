import { useState } from 'react';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { clinicData } from '../data/clinicData';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="bg-gradient-to-b from-slate-50/80 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-teal-700 mb-3">
              {clinicData.hero.kicker}
            </p>

            <h1
              className="font-display font-bold text-navy-900 tracking-tight leading-[1.12] text-balance mb-5"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              {clinicData.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              {clinicData.hero.subtext}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{clinicData.hero.primaryCta}</span>
              </button>

              <a
                href={clinicData.hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-navy-900 bg-white border border-slate-300 hover:border-teal-600 hover:text-teal-700 rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
                <span>{clinicData.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Media Card */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-100 shadow-lg border border-slate-200/70 min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
              {!imageError ? (
                <img
                  src={clinicData.hero.image}
                  alt={clinicData.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-left"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-teal-50 via-white to-slate-100 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-teal-600/10 text-teal-700 flex items-center justify-center mb-4">
                    <CalendarCheck className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="font-display font-semibold text-navy-900 text-lg">
                    {clinicData.brand.name}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    {clinicData.brand.city}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Clinic Highlight Strip */}
      <div className="border-y border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            {clinicData.hero.trustHighlights.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                <dd className="text-sm sm:text-base font-semibold text-navy-900 mt-0.5 tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
