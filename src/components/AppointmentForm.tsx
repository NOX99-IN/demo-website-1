import { useEffect, useState } from 'react';
import { AlertCircle, CalendarCheck2, CheckCircle2, Clock } from 'lucide-react';
import { clinicData } from '../data/clinicData';

interface AppointmentFormProps {
  selectedService: string;
  prefilledNote: string;
}

interface FormValues {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentForm({ selectedService, prefilledNote }: AppointmentFormProps) {
  const today = getTodayIsoDate();

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    service: selectedService || clinicData.appointment.serviceOptions[0],
    date: today,
    time: clinicData.appointment.timeSlots[0],
    message: prefilledNote || '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues & { refId: string } | null>(null);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmittedData(null);
    }
  }, [selectedService]);

  useEffect(() => {
    if (prefilledNote) {
      setValues((prev) => ({ ...prev, message: prefilledNote }));
      setSubmittedData(null);
    }
  }, [prefilledNote]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = form.phone.replace(/[\s\-()]/g, '');
    const normalizedIndia = digitsOnly.replace(/^(\+91|91|0)/, '');
    if (!/^[6-9]\d{9}$/.test(normalizedIndia)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (e.g. 98450 12345).';
    }

    if (!form.service) {
      nextErrors.service = 'Please select a dental service.';
    }

    if (!form.date) {
      nextErrors.date = 'Please pick a preferred appointment date.';
    } else if (form.date < today) {
      nextErrors.date = 'Please select today or a future date.';
    }

    if (!form.time) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedData({
      ...values,
      refId: `BS-${randomCode}`,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
    setValues({
      name: '',
      phone: '',
      service: clinicData.appointment.serviceOptions[0],
      date: today,
      time: clinicData.appointment.timeSlots[0],
      message: '',
    });
  };

  return (
    <section id="appointment" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              {clinicData.appointment.kicker}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-navy-900 tracking-tight text-balance mb-4">
              {clinicData.appointment.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              {clinicData.appointment.subheading}
            </p>

            <div className="space-y-4 mb-8">
              {clinicData.appointment.highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50 rounded-xl p-4 border border-slate-200/70"
                >
                  <p className="font-display font-semibold text-sm text-navy-900">
                    {item.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {clinicData.appointment.demoNote}
            </p>
          </div>

          {/* Right Column Form / Confirmation */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_6px_30px_rgba(11,31,58,0.08)] border border-slate-200/70">
              {submittedData ? (
                <div className="animate-fade-up">
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 inline-flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-navy-900">
                        {clinicData.appointment.successTitle}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {clinicData.appointment.successSubtitle}
                      </p>
                    </div>
                  </div>

                  <dl className="bg-slate-50 rounded-xl p-5 divide-y divide-slate-200/80 border border-slate-200/80 mb-6">
                    <div className="py-2.5 flex justify-between gap-4 text-sm">
                      <dt className="text-slate-500">Demo Reference</dt>
                      <dd className="font-semibold text-navy-900 tabular-nums">
                        {submittedData.refId}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4 text-sm">
                      <dt className="text-slate-500">Patient Name</dt>
                      <dd className="font-semibold text-navy-900">{submittedData.name}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4 text-sm">
                      <dt className="text-slate-500">Mobile Number</dt>
                      <dd className="font-semibold text-navy-900 tabular-nums">
                        {submittedData.phone}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4 text-sm">
                      <dt className="text-slate-500">Treatment</dt>
                      <dd className="font-semibold text-teal-700">{submittedData.service}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4 text-sm">
                      <dt className="text-slate-500">Requested Date & Time</dt>
                      <dd className="font-semibold text-navy-900 tabular-nums">
                        {submittedData.date} · {submittedData.time}
                      </dd>
                    </div>
                    {submittedData.message.trim() && (
                      <div className="py-2.5 flex justify-between gap-4 text-sm">
                        <dt className="text-slate-500 shrink-0">Notes</dt>
                        <dd className="text-slate-700 text-right">{submittedData.message}</dd>
                      </div>
                    )}
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-teal-700 rounded-xl transition-colors cursor-pointer"
                  >
                    {clinicData.appointment.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        {clinicData.appointment.fields.nameLabel}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={clinicData.appointment.fields.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.name ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        {clinicData.appointment.fields.phoneLabel}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder={clinicData.appointment.fields.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.phone ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Service */}
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        {clinicData.appointment.fields.serviceLabel}
                      </label>
                      <select
                        id="booking-service"
                        value={values.service}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, service: e.target.value }));
                          if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                        }}
                        aria-invalid={Boolean(errors.service)}
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.service ? 'border-red-500' : 'border-slate-300'
                        }`}
                      >
                        {clinicData.appointment.serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p role="alert" className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    {/* Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        {clinicData.appointment.fields.dateLabel}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={today}
                        value={values.date}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, date: e.target.value }));
                          if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        aria-invalid={Boolean(errors.date)}
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.date ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.date && (
                        <p role="alert" className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Time Slot Buttons */}
                  <div>
                    <span className="block text-sm font-semibold text-navy-900 mb-2">
                      {clinicData.appointment.fields.timeLabel}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {clinicData.appointment.timeSlots.map((slot) => {
                        const selected = values.time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => {
                              setValues((prev) => ({ ...prev, time: slot }));
                              if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                            }}
                            aria-pressed={selected}
                            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 border transition-colors cursor-pointer tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                              selected
                                ? 'bg-teal-600 text-white border-teal-600'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-teal-600 hover:text-navy-900'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{slot}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && (
                      <p role="alert" className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.time}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      {clinicData.appointment.fields.messageLabel}
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={values.message}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder={clinicData.appointment.fields.messagePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-sm transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                  >
                    <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{clinicData.appointment.submitLabel}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
