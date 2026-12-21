import { IndianRupee, ScanLine, ShieldCheck, Stethoscope } from 'lucide-react';
import { clinicData, type WhyChoosePoint } from '../data/clinicData';

const pointIcons: Record<WhyChoosePoint['iconName'], typeof ScanLine> = {
  scanLine: ScanLine,
  shieldCheck: ShieldCheck,
  indianRupee: IndianRupee,
  stethoscope: Stethoscope,
};

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-16 sm:py-20 lg:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              {clinicData.whyChooseUs.kicker}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight text-balance mb-4">
              {clinicData.whyChooseUs.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {clinicData.whyChooseUs.subheading}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {clinicData.whyChooseUs.points.map((point) => {
              const Icon = pointIcons[point.iconName];
              return (
                <div
                  key={point.id}
                  className="bg-white rounded-2xl p-6 shadow-[0_2px_14px_rgba(11,31,58,0.05)]"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-white inline-flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-navy-900 mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
