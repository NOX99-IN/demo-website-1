import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(clinicData.faq.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-teal-700 mb-2">
            {clinicData.faq.kicker}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-navy-900 tracking-tight text-balance mb-3">
            {clinicData.faq.heading}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {clinicData.faq.subheading}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-[0_2px_18px_rgba(11,31,58,0.05)] divide-y divide-slate-100 px-5 sm:px-8">
          {clinicData.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-lg"
                >
                  <span className="font-display font-semibold text-base sm:text-lg text-navy-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-teal-700 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div id={panelId} className="pb-5 pr-8 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-slate-600">
          <span>{clinicData.faq.stillHaveQuestions}</span>
          <a
            href={clinicData.hero.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:text-navy-900 underline underline-offset-4 transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{clinicData.faq.whatsappPrompt}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
