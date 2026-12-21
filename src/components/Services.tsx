import {
  ArrowRight,
  HeartHandshake,
  Layers,
  ShieldPlus,
  Smile,
  Sparkles,
  Sun,
} from 'lucide-react';
import { clinicData, type ServiceItem } from '../data/clinicData';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const iconMap: Record<ServiceItem['iconName'], typeof Sparkles> = {
  sparkles: Sparkles,
  shieldPlus: ShieldPlus,
  smile: Smile,
  layers: Layers,
  sun: Sun,
  heartHandshake: HeartHandshake,
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-teal-700 mb-2">
            {clinicData.services.kicker}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-navy-900 tracking-tight text-balance mb-3">
            {clinicData.services.heading}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {clinicData.services.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clinicData.services.items.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between bg-white rounded-2xl p-6 sm:p-7 shadow-[0_2px_16px_rgba(11,31,58,0.06)] hover:shadow-[0_10px_28px_rgba(11,31,58,0.1)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-navy-900 mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-5">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 tabular-nums mb-4">
                    <span>{service.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.visitType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-navy-900 font-semibold">{service.priceHint}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md"
                  >
                    <span>{clinicData.services.bookActionLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
