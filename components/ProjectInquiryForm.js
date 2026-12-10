'use client';

import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { buildWhatsappInquiryUrl, contactConfig } from '@/data/contact';

const initialFormState = {
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service) {
    errors.service = 'Please select what you need.';
  }

  if (!values.budget) {
    errors.budget = 'Please select an estimated project budget.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please tell us a little about your project.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please share at least 10 characters about your project.';
  }

  return errors;
}

export default function ProjectInquiryForm({ onSubmitInquiry }) {
  const [values, setValues] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const formRef = useRef(null);

  const requiredCount = [
    values.name.trim().length >= 2,
    EMAIL_PATTERN.test(values.email.trim()),
    Boolean(values.service),
    Boolean(values.budget),
    values.message.trim().length >= 10,
  ].filter(Boolean).length;

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const handleBlur = (field) => () => {
    const fieldErrors = validateFields(values);
    if (fieldErrors[field]) {
      setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateFields(values);
    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: 'Please complete the highlighted required fields.',
      });

      const firstInvalid = formRef.current?.querySelector(`[name="${errorKeys[0]}"]`);
      firstInvalid?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ status: 'idle', message: '' });

    try {
      const whatsappInquiryUrl = buildWhatsappInquiryUrl(values);

      if (typeof onSubmitInquiry === 'function') {
        await onSubmitInquiry(values);
      } else if (contactConfig.endpointUrl) {
        const response = await fetch(contactConfig.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`);
        }
      }

      const opened = window.open(whatsappInquiryUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.assign(whatsappInquiryUrl);
      }

      setValues(initialFormState);
      setErrors({});
      setSubmitState({
        status: 'success',
        message: 'Redirecting to WhatsApp with your project inquiry details...',
        whatsappHref: whatsappInquiryUrl,
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not submit your inquiry right now. Please try again later once the submission service is available.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-xl bg-white px-4 py-3 font-hero-sans text-sm text-[#09234D] placeholder:text-[#7E8CA3] border transition-all duration-150 focus:outline-none focus:ring-4 focus:ring-[#087BFF]/15 focus:border-[#087BFF] hover:border-[#B9C6DC]';

  return (
    <div className="relative rounded-3xl bg-[#F7F4EA] text-[#09234D] overflow-hidden border border-white/85 shadow-[0_32px_72px_-16px_rgba(3,23,64,0.45)]">
      {/* Electric-to-sky blue top accent ribbon */}
      <div
        className="h-1.5 w-full bg-gradient-to-r from-[#087BFF] via-[#25B8FF] to-[#087BFF]"
        aria-hidden="true"
      />

      <div className="p-6 sm:p-8 lg:p-10">
        {/* Form Decorative Header */}
        <div className="pb-5 border-b border-[#E2DAC4] flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-hero-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#087BFF]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              TELL US WHAT YOU&apos;RE THINKING.
            </span>
            <h3 className="mt-1.5 font-hero-display uppercase text-2xl sm:text-3xl tracking-wide text-[#09234D]">
              PROJECT INQUIRY FORM
            </h3>
          </div>

          <span className="px-3 py-1 rounded-full bg-white border border-[#E2DAC4] font-hero-sans text-[11px] font-semibold text-[#475873] tabular-nums">
            {requiredCount}/5 completed
          </span>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 01 — YOUR NAME */}
            <div>
              <label
                htmlFor="inquiry-name"
                className="block font-hero-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#09234D] mb-1.5"
              >
                <span className="text-[#087BFF] mr-1.5">01 —</span>
                YOUR NAME <span className="text-rose-600">*</span>
              </label>
              <input
                id="inquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                disabled={isSubmitting}
                value={values.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                className={`${inputBase} ${
                  errors.name ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/15' : 'border-[#DCD3BC]'
                }`}
              />
              {errors.name && (
                <p id="inquiry-name-error" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            {/* 02 — EMAIL ADDRESS */}
            <div>
              <label
                htmlFor="inquiry-email"
                className="block font-hero-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#09234D] mb-1.5"
              >
                <span className="text-[#087BFF] mr-1.5">02 —</span>
                EMAIL ADDRESS <span className="text-rose-600">*</span>
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                disabled={isSubmitting}
                value={values.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                className={`${inputBase} ${
                  errors.email ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/15' : 'border-[#DCD3BC]'
                }`}
              />
              {errors.email && (
                <p id="inquiry-email-error" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          {/* 03 — COMPANY / BUSINESS */}
          <div>
            <label
              htmlFor="inquiry-company"
              className="block font-hero-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#09234D] mb-1.5"
            >
              <span className="text-[#087BFF] mr-1.5">03 —</span>
              COMPANY / BUSINESS{' '}
              <span className="text-[#6B7A90] font-medium normal-case tracking-normal">
                (Optional)
              </span>
            </label>
            <input
              id="inquiry-company"
              name="company"
              type="text"
              autoComplete="organization"
              disabled={isSubmitting}
              value={values.company}
              onChange={handleChange('company')}
              placeholder="Your company name"
              className={`${inputBase} border-[#DCD3BC]`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 04 — WHAT DO YOU NEED? */}
            <div>
              <label
                htmlFor="inquiry-service"
                className="block font-hero-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#09234D] mb-1.5"
              >
                <span className="text-[#087BFF] mr-1.5">04 —</span>
                WHAT DO YOU NEED? <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <select
                  id="inquiry-service"
                  name="service"
                  required
                  disabled={isSubmitting}
                  value={values.service}
                  onChange={handleChange('service')}
                  onBlur={handleBlur('service')}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'inquiry-service-error' : undefined}
                  className={`${inputBase} appearance-none pr-10 ${
                    !values.service ? 'text-[#7E8CA3]' : 'text-[#09234D]'
                  } ${
                    errors.service ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/15' : 'border-[#DCD3BC]'
                  }`}
                >
                  <option value="">Select a service</option>
                  {contactConfig.serviceOptions.map((option) => (
                    <option key={option} value={option} className="text-[#09234D]">
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5D6D85]"
                  aria-hidden="true"
                />
              </div>
              {errors.service && (
                <p id="inquiry-service-error" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.service}</span>
                </p>
              )}
            </div>

            {/* 05 — PROJECT BUDGET */}
            <div>
              <label
                htmlFor="inquiry-budget"
                className="block font-hero-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#09234D] mb-1.5"
              >
                <span className="text-[#087BFF] mr-1.5">05 —</span>
                PROJECT BUDGET <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <select
                  id="inquiry-budget"
                  name="budget"
                  required
                  disabled={isSubmitting}
                  value={values.budget}
                  onChange={handleChange('budget')}
                  onBlur={handleBlur('budget')}
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby={errors.budget ? 'inquiry-budget-error' : undefined}
                  className={`${inputBase} appearance-none pr-10 ${
                    !values.budget ? 'text-[#7E8CA3]' : 'text-[#09234D]'
                  } ${
                    errors.budget ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/15' : 'border-[#DCD3BC]'
                  }`}
                >
                  <option value="">Select budget range</option>
                  {contactConfig.budgetRanges.map((range) => (
                    <option key={range} value={range} className="text-[#09234D]">
                      {range}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5D6D85]"
                  aria-hidden="true"
                />
              </div>
              {errors.budget && (
                <p id="inquiry-budget-error" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.budget}</span>
                </p>
              )}
            </div>
          </div>

          {/* 06 — TELL US ABOUT YOUR PROJECT */}
          <div>
            <label
              htmlFor="inquiry-message"
              className="block font-hero-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#09234D] mb-1.5"
            >
              <span className="text-[#087BFF] mr-1.5">06 —</span>
              TELL US ABOUT YOUR PROJECT <span className="text-rose-600">*</span>
            </label>
            <textarea
              id="inquiry-message"
              name="message"
              rows={4}
              required
              disabled={isSubmitting}
              value={values.message}
              onChange={handleChange('message')}
              onBlur={handleBlur('message')}
              placeholder="Tell us about your goals, requirements, and ideas..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
              className={`${inputBase} resize-y min-h-[116px] ${
                errors.message ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/15' : 'border-[#DCD3BC]'
              }`}
            />
            {errors.message && (
              <p id="inquiry-message-error" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          {/* Submission Status Banner */}
          {submitState.status !== 'idle' && (
            <div
              role={submitState.status === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              className={`rounded-xl p-3.5 flex items-start gap-2.5 text-xs sm:text-sm border ${
                submitState.status === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {submitState.status === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="leading-relaxed flex flex-wrap items-center gap-2">
                <span>{submitState.message}</span>
                {submitState.whatsappHref && (
                  <a
                    href={submitState.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline underline-offset-2 text-emerald-800 hover:text-emerald-950"
                  >
                    Open WhatsApp Chat →
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#0662E8] to-[#087BFF] text-white font-hero-sans text-sm sm:text-base font-bold tracking-wide shadow-lg shadow-[#087BFF]/30 hover:brightness-110 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EA]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>SENDING PROJECT INQUIRY...</span>
              </>
            ) : (
              <>
                <span>SEND PROJECT INQUIRY</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>

          {/* Privacy Reassurance */}
          <p className="pt-1 flex items-center justify-center gap-1.5 text-center font-hero-sans text-xs text-[#5A6A82]">
            <Lock className="w-3.5 h-3.5 text-[#087BFF] shrink-0" aria-hidden="true" />
            <span>Your project details will only be used to respond to your inquiry.</span>
          </p>
        </form>
      </div>
    </div>
  );
}
