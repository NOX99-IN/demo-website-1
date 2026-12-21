import { useRef, useState } from 'react';
import { ArrowRight, MoveHorizontal, Sparkles } from 'lucide-react';
import { clinicData } from '../data/clinicData';

interface BeforeAfterGalleryProps {
  onBookAssessment: () => void;
}

export function BeforeAfterGallery({ onBookAssessment }: BeforeAfterGalleryProps) {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = clinicData.gallery.cases[activeCaseIndex];

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, Math.round(rawPercent)));
    setSliderPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const handleCaseSelect = (index: number) => {
    setActiveCaseIndex(index);
    setSliderPosition(50);
  };

  const beforeBroken = imageErrors[`${activeCase.id}-before`];
  const afterBroken = imageErrors[`${activeCase.id}-after`];

  return (
    <section id="results" className="py-16 sm:py-20 lg:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              {clinicData.gallery.kicker}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-navy-900 tracking-tight text-balance mb-3">
              {clinicData.gallery.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {clinicData.gallery.subheading}
            </p>
          </div>

          {/* Interactive Case Switcher */}
          <div
            role="tablist"
            aria-label="Smile transformation cases"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white rounded-xl shadow-xs border border-slate-200/80 self-start lg:self-auto"
          >
            {clinicData.gallery.cases.map((item, idx) => {
              const selected = idx === activeCaseIndex;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleCaseSelect(idx)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    selected
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl p-5 sm:p-8 shadow-[0_4px_24px_rgba(11,31,58,0.06)]">
          {/* Interactive Comparison Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full rounded-xl overflow-hidden select-none touch-none cursor-ew-resize bg-slate-100"
            >
              {/* After Image (Base layer) */}
              {!afterBroken ? (
                <img
                  src={activeCase.afterImage}
                  alt={activeCase.afterAlt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() =>
                    setImageErrors((prev) => ({
                      ...prev,
                      [`${activeCase.id}-after`]: true,
                    }))
                  }
                  className={`absolute inset-0 w-full h-full object-cover ${
                    activeCase.afterFilterClass ?? ''
                  }`}
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-teal-50 text-navy-900 p-6">
                  <Sparkles className="w-8 h-8 text-teal-700 mb-2" aria-hidden="true" />
                  <p className="font-semibold text-sm">{activeCase.afterLabel}</p>
                </div>
              )}

              {/* Before Image (Clipped overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                {!beforeBroken ? (
                  <img
                    src={activeCase.beforeImage}
                    alt={activeCase.beforeAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() =>
                      setImageErrors((prev) => ({
                        ...prev,
                        [`${activeCase.id}-before`]: true,
                      }))
                    }
                    className={`w-full h-full object-cover ${
                      activeCase.beforeFilterClass ?? ''
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-200 text-slate-700 p-6">
                    <p className="font-semibold text-sm">{activeCase.beforeLabel}</p>
                  </div>
                )}
              </div>

              {/* Corner Labels */}
              <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-navy-900/80 text-white text-xs font-semibold backdrop-blur-xs">
                {activeCase.beforeLabel}
              </span>
              <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md bg-teal-700/90 text-white text-xs font-semibold backdrop-blur-xs">
                {activeCase.afterLabel}
              </span>

              {/* Divider Line & Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-navy-900 shadow-lg border border-slate-200 flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Accessible Range Control for Keyboard & Fine Adjustments */}
            <div className="mt-4 flex items-center gap-4">
              <label
                htmlFor="before-after-range"
                className="text-xs font-medium text-slate-500 whitespace-nowrap"
              >
                {clinicData.gallery.dragHint}
              </label>
              <input
                id="before-after-range"
                type="range"
                min={5}
                max={95}
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                aria-label="Compare before and after dental treatment photo"
                className="w-full accent-teal-600 cursor-pointer"
              />
              <span className="text-xs font-semibold text-navy-900 tabular-nums w-10 text-right">
                {sliderPosition}%
              </span>
            </div>
          </div>

          {/* Case Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-teal-700 mb-2">
                {activeCase.tabLabel}
              </p>
              <h3 className="font-display font-bold text-2xl text-navy-900 mb-3">
                {activeCase.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {activeCase.patientContext}
              </p>

              <dl className="divide-y divide-slate-100 border-y border-slate-100 mb-7">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Treatment Protocol</dt>
                  <dd className="text-sm font-semibold text-navy-900 text-right">
                    {activeCase.treatmentUsed}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Timeline</dt>
                  <dd className="text-sm font-semibold text-navy-900 text-right tabular-nums">
                    {activeCase.duration}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={onBookAssessment}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              <span>{clinicData.gallery.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
