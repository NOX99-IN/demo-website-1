import { useState } from 'react';
import { Calendar, UserRound } from 'lucide-react';
import { clinicData } from '../data/clinicData';

interface DoctorsProps {
  onConsultDoctor: (doctorName: string) => void;
}

export function Doctors({ onConsultDoctor }: DoctorsProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="doctors" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-teal-700 mb-2">
            {clinicData.doctors.kicker}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-navy-900 tracking-tight text-balance mb-3">
            {clinicData.doctors.heading}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {clinicData.doctors.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {clinicData.doctors.profiles.map((doctor) => {
            const hasFailed = failedImages[doctor.id];
            return (
              <article
                key={doctor.id}
                className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_2px_18px_rgba(11,31,58,0.06)] hover:shadow-[0_12px_30px_rgba(11,31,58,0.1)] transition-all duration-200"
              >
                <div className="aspect-[3/4] w-full bg-slate-100 overflow-hidden">
                  {!hasFailed ? (
                    <img
                      src={doctor.image}
                      alt={doctor.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [doctor.id]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-teal-50 text-navy-900 p-6 text-center">
                      <UserRound className="w-12 h-12 text-teal-700 mb-3" aria-hidden="true" />
                      <p className="font-display font-bold text-lg">{doctor.name}</p>
                      <p className="text-xs text-slate-500 mt-1">{doctor.qualifications}</p>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl text-navy-900">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-medium text-teal-700 mt-0.5">
                      {doctor.role}
                    </p>
                    <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
                      {doctor.qualifications}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 tabular-nums">
                      {doctor.experience} <span aria-hidden="true">·</span> {doctor.registration}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed mt-4">
                      {doctor.bio}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-xs font-medium text-slate-500 mb-3">
                      {doctor.specialties.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onConsultDoctor(doctor.name)}
                      className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-navy-900 bg-slate-100 hover:bg-teal-600 hover:text-white rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{clinicData.doctors.bookWithDoctorLabel}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
