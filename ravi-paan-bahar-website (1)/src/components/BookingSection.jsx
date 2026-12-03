import React, { useState } from 'react';
import { MessageCircle, Phone, CheckCircle, AlertCircle, Calendar, Users, MapPin } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function BookingSection({ lang, t }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: '',
    eventDate: '',
    location: '',
    guests: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = t.booking.errors.name;
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = t.booking.errors.phone;
    }
    if (!formData.eventType) nextErrors.eventType = t.booking.errors.eventType;
    if (!formData.eventDate) nextErrors.eventDate = t.booking.errors.eventDate;
    if (!formData.location.trim()) nextErrors.location = t.booking.errors.location;
    if (!formData.guests || Number(formData.guests) <= 0) {
      nextErrors.guests = t.booking.errors.guests;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const message =
      lang === 'hi'
        ? [
            '🙏 *रवि पान बहार — पान स्टॉल बुकिंग पूछताछ*',
            '',
            `👤 *ग्राहक का नाम:* ${formData.name.trim()}`,
            `📞 *मोबाइल नंबर:* ${formData.phone.trim()}`,
            `🎉 *कार्यक्रम का प्रकार:* ${formData.eventType}`,
            `📅 *कार्यक्रम की तारीख:* ${formData.eventDate}`,
            `📍 *कार्यक्रम का स्थान:* ${formData.location.trim()}`,
            `👥 *मेहमानों की संख्या:* ${formData.guests}`,
            formData.notes.trim() ? `📝 *अन्य जानकारी:* ${formData.notes.trim()}` : null,
            '',
            'कृपया उपलब्धता और रेट की जानकारी साझा करें। धन्यवाद!',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            '🙏 *Ravi Paan Bahar — Paan Stall Booking Inquiry*',
            '',
            `👤 *Customer Name:* ${formData.name.trim()}`,
            `📞 *Mobile Number:* ${formData.phone.trim()}`,
            `🎉 *Event Type:* ${formData.eventType}`,
            `📅 *Event Date:* ${formData.eventDate}`,
            `📍 *Event Location:* ${formData.location.trim()}`,
            `👥 *Number of Guests:* ${formData.guests}`,
            formData.notes.trim() ? `📝 *Additional Requirements:* ${formData.notes.trim()}` : null,
            '',
            'Please share availability and package details. Thank you!',
          ]
            .filter(Boolean)
            .join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full rounded-xl border bg-[#FAF6EE] px-4 py-3 text-sm text-[#071A12] placeholder-[#0D261C]/45 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all';

  return (
    <section id="booking" className="py-20 sm:py-24 bg-[#F4EDE0]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#14533D] mb-3">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span>{t.booking.eyebrow}</span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071A12] mb-4">
            {t.booking.title}
          </h2>
          <p className="text-[#0D261C]/80 text-base sm:text-lg leading-relaxed">
            {t.booking.subtitle}
          </p>
        </div>

        <div className="rounded-3xl border-2 border-[#D4AF37]/40 bg-white p-6 sm:p-10 shadow-xl">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Customer Name */}
              <div>
                <label htmlFor="booking-name" className="block text-sm font-semibold text-[#071A12] mb-1.5">
                  {t.booking.fields.name} <span className="text-red-600">*</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange('name')}
                  placeholder={t.booking.fields.namePlaceholder}
                  className={`${inputBase} ${errors.name ? 'border-red-500' : 'border-[#D4AF37]/40'}`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label htmlFor="booking-phone" className="block text-sm font-semibold text-[#071A12] mb-1.5">
                  {t.booking.fields.phone} <span className="text-red-600">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                  placeholder={t.booking.fields.phonePlaceholder}
                  className={`${inputBase} ${errors.phone ? 'border-red-500' : 'border-[#D4AF37]/40'}`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Event Type */}
              <div>
                <label htmlFor="booking-type" className="block text-sm font-semibold text-[#071A12] mb-1.5">
                  {t.booking.fields.eventType} <span className="text-red-600">*</span>
                </label>
                <select
                  id="booking-type"
                  value={formData.eventType}
                  onChange={handleChange('eventType')}
                  className={`${inputBase} ${errors.eventType ? 'border-red-500' : 'border-[#D4AF37]/40'}`}
                >
                  <option value="">-- {t.booking.fields.eventType} --</option>
                  {t.booking.eventTypes.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.eventType && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.eventType}</span>
                  </p>
                )}
              </div>

              {/* Event Date */}
              <div>
                <label htmlFor="booking-date" className="block text-sm font-semibold text-[#071A12] mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#14533D]" />
                    {t.booking.fields.eventDate} <span className="text-red-600">*</span>
                  </span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={formData.eventDate}
                  onChange={handleChange('eventDate')}
                  className={`${inputBase} ${errors.eventDate ? 'border-red-500' : 'border-[#D4AF37]/40'}`}
                />
                {errors.eventDate && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.eventDate}</span>
                  </p>
                )}
              </div>

              {/* Event Location */}
              <div>
                <label htmlFor="booking-location" className="block text-sm font-semibold text-[#071A12] mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#14533D]" />
                    {t.booking.fields.location} <span className="text-red-600">*</span>
                  </span>
                </label>
                <input
                  id="booking-location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange('location')}
                  placeholder={t.booking.fields.locationPlaceholder}
                  className={`${inputBase} ${errors.location ? 'border-red-500' : 'border-[#D4AF37]/40'}`}
                />
                {errors.location && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.location}</span>
                  </p>
                )}
              </div>

              {/* Number of Guests */}
              <div>
                <label htmlFor="booking-guests" className="block text-sm font-semibold text-[#071A12] mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#14533D]" />
                    {t.booking.fields.guests} <span className="text-red-600">*</span>
                  </span>
                </label>
                <input
                  id="booking-guests"
                  type="number"
                  min="1"
                  value={formData.guests}
                  onChange={handleChange('guests')}
                  placeholder={t.booking.fields.guestsPlaceholder}
                  className={`${inputBase} ${errors.guests ? 'border-red-500' : 'border-[#D4AF37]/40'}`}
                />
                {errors.guests && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.guests}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label htmlFor="booking-notes" className="block text-sm font-semibold text-[#071A12] mb-1.5">
                {t.booking.fields.notes}
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange('notes')}
                placeholder={t.booking.fields.notesPlaceholder}
                className={`${inputBase} border-[#D4AF37]/40`}
              />
            </div>

            {/* Submit Button & Direct Call */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-8 py-4 text-base font-bold text-white shadow-lg hover:brightness-105 transition-all cursor-pointer"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{t.booking.submitButton}</span>
              </button>

              <div className="text-sm text-[#0D261C]/80 flex items-center gap-2">
                <span>{t.booking.directCallNote}</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-bold text-[#0B2E21] hover:text-[#14533D] underline decoration-[#D4AF37]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </form>

          {/* Honest Inquiry Prepared Notice */}
          {submittedUrl && (
            <div
              role="status"
              className="mt-6 rounded-2xl border border-[#14533D]/30 bg-[#0B2E21]/5 p-5 flex items-start gap-3"
            >
              <CheckCircle className="h-5 w-5 text-[#14533D] shrink-0 mt-0.5" />
              <div className="text-sm text-[#071A12]">
                <p className="font-bold mb-1">{t.booking.noticeTitle}</p>
                <p className="text-[#0D261C]/80 mb-2">{t.booking.noticeBody}</p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14533D] underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp ({BUSINESS_INFO.phoneDisplay})</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
