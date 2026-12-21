import { Info, Quote } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              {clinicData.testimonials.kicker}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-navy-900 tracking-tight text-balance mb-3">
              {clinicData.testimonials.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {clinicData.testimonials.subheading}
            </p>
          </div>

          <div className="inline-flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 max-w-sm">
            <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-slate-600 leading-relaxed">
              {clinicData.testimonials.sampleNotice}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clinicData.testimonials.items.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between bg-slate-50/70 rounded-2xl p-6 sm:p-7 border border-slate-200/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Quote className="w-6 h-6 text-teal-600/70 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {review.visitMonth}
                  </span>
                </div>

                <p className="text-xs font-medium text-teal-700 mb-2">
                  {review.treatment}
                </p>

                <p className="text-xs text-slate-500 mb-3 italic">
                  “{review.beforeContext}”
                </p>

                <blockquote className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-6">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                <p className="font-display font-bold text-base text-navy-900">
                  {review.patientName}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{review.area}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
