import { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

/**
 * Structured submission adapter.
 * Replace the simulated request below with your backend POST endpoint
 * (e.g., fetch('/api/contact', { method: 'POST', body: JSON.stringify(payload) })).
 */
async function submitContactInquiry(payload) {
  await new Promise((resolve) => setTimeout(resolve, 650));
  return {
    ok: true,
    referenceId: `AZB-${Date.now().toString().slice(-6)}`,
    submittedAt: new Date().toISOString(),
    payload,
  };
}

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const cleanedPhone = values.phone.replace(/[\s\-()]/g, '');
  if (!cleanedPhone || !/^\+?[0-9]{8,15}$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid phone number (e.g. +234 902 419 1097).';
  }

  if (!values.service) {
    errors.service = 'Please select the service you need.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please describe your issue or requirement (at least 10 characters).';
  }

  return errors;
}

const SERVICE_OPTIONS = [
  'Computer Service & Maintenance',
  'Computer Spare Parts & Training',
  'Licensed NIN & BVN Enrollment',
  'NIN / BVN Data Correction (Name, DOB, Phone, Sex, Address)',
  'Commercial Printing Press',
  '2-Minute Express Passport Photos',
  'POS & Daily Contribution Services',
  'Online Registration & Book Shop',
  'Home Service Request (T&C Apply)',
];

export function ContactSection({ preselectedService = '', hideHeading = false }) {
  const { contact } = SITE_CONFIG;

  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: preselectedService || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', referenceId: '' });

  useEffect(() => {
    if (preselectedService) {
      setFormValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => {
        if (!prev.service) return prev;
        const next = { ...prev };
        delete next.service;
        return next;
      });
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status.type === 'error') {
      setStatus({ type: 'idle', message: '', referenceId: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
        referenceId: '',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '', referenceId: '' });

    try {
      const response = await submitContactInquiry(formValues);
      if (response.ok) {
        setStatus({
          type: 'success',
          message:
            'Thank you. Your request has been received by Azubross Computers Ltd and our Ikeja team will respond promptly.',
          referenceId: response.referenceId,
        });
        setFormValues({
          fullName: '',
          email: '',
          phone: '',
          service: '',
          message: '',
        });
        setErrors({});
      } else {
        throw new Error('Submission declined');
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not submit your request right now. Please try again or reach us directly via phone or WhatsApp.',
        referenceId: '',
      });
    }
  };

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Azubross Computers Ltd, I would like to request support or a service quote.'
  )}`;

  return (
    <section id="contact" className="bg-[#F2F7FF] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {!hideHeading && (
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D61C1C] mb-3">
              CONTACT US
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061A5C]">
              Visit Our Ikeja Centre or Request a Service
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Walk into Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, or reach our 24-hour desk for computer services, NIN/BVN enrollment, printing, and POS inquiries.
            </p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Business Info */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-blue-100 p-7 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" strokeWidth={1.85} />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#061A5C]">
                    Office Location
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {contact.addressFull}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" strokeWidth={1.85} />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#061A5C]">
                    Phone Lines
                  </h3>
                  <div className="mt-1 flex flex-col space-y-1 tabular-nums">
                    <a
                      href={contact.phoneHref}
                      className="text-sm font-medium text-[#0F35A3] hover:text-[#D61C1C] transition-colors"
                    >
                      {contact.phoneDisplay} (Primary / WhatsApp)
                    </a>
                    <a
                      href={contact.secondaryPhoneHref}
                      className="text-sm font-medium text-[#0F35A3] hover:text-[#D61C1C] transition-colors"
                    >
                      {contact.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" strokeWidth={1.85} />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#061A5C]">
                    Email Address
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 inline-block text-sm font-medium text-[#0F35A3] hover:text-[#D61C1C] transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" strokeWidth={1.85} />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-sm font-semibold text-[#061A5C]">
                    Service Hours &amp; Availability
                  </h3>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    {contact.businessHours.map((item) => (
                      <div key={item.days} className="flex items-center justify-between gap-4">
                        <dt className="text-slate-600">{item.days}</dt>
                        <dd className="font-medium text-slate-900 tabular-nums text-right">
                          {item.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp ({contact.phoneDisplay})</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-xl border border-blue-100 p-7 sm:p-9 space-y-6"
            >
              {status.type === 'success' && (
                <div
                  role="status"
                  className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-emerald-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm leading-relaxed">
                    <p className="font-semibold">Request Submitted Successfully</p>
                    <p className="mt-1 text-emerald-800">{status.message}</p>
                    {status.referenceId && (
                      <p className="mt-1.5 font-mono text-xs text-emerald-700 tabular-nums">
                        Reference: {status.referenceId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="rounded-lg bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-red-900"
                >
                  <AlertCircle className="w-5 h-5 text-[#D61C1C] shrink-0 mt-0.5" />
                  <p className="text-sm font-medium">{status.message}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-slate-800 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formValues.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Chinedu Okafor"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-colors ${
                      errors.fullName
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#061A5C] focus:ring-blue-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#D61C1C]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-800 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formValues.email}
                    onChange={handleChange}
                    placeholder="name@email.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-colors ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#061A5C] focus:ring-blue-100'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#D61C1C]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-slate-800 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formValues.phone}
                    onChange={handleChange}
                    placeholder="+234 800 000 0000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-colors tabular-nums ${
                      errors.phone
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#061A5C] focus:ring-blue-100'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#D61C1C]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-slate-800 mb-2"
                  >
                    Service Required
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formValues.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 transition-colors ${
                      errors.service
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#061A5C] focus:ring-blue-100'
                    }`}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs text-[#D61C1C]">{errors.service}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-800 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formValues.message}
                  onChange={handleChange}
                  placeholder="Describe your computer issue, NIN/BVN update, printing order, or home service request..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-colors resize-y ${
                    errors.message
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#061A5C] focus:ring-blue-100'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#D61C1C]">{errors.message}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  24-hour service desk at Mammy Market, TA Lagbaja Cantonment, Ikeja.
                </p>

                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#061A5C] hover:bg-[#0A2580] disabled:bg-slate-400 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61C1C]"
                >
                  <Send className="w-4 h-4 text-red-400" />
                  <span>
                    {status.type === 'submitting' ? 'Submitting Request...' : 'Submit Request'}
                  </span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
