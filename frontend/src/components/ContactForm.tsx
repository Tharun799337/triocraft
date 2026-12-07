import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { PROFILE } from '../data/profile';
import { submitContact } from '../lib/contacts';
import { Button } from './Button';
import { 
  Send, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const RUPEE_BUDGET_OPTIONS = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000+',
  'Not sure yet — need consultation',
];

export const ContactForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || '';
  const budgetParam = searchParams.get('budget') || 'Not sure yet — need consultation';
  const messageParam = searchParams.get('message') || '';

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: serviceParam,
    budget: budgetParam,
    message: messageParam,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Auto-sync search param service if set
  useEffect(() => {
    if (serviceParam) {
      setFormData(prev => ({ ...prev, service: serviceParam }));
    }
  }, [serviceParam]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a primary service';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please share a few details about your project';
    } else if (formData.message.trim().length < 15) {
      newErrors.message = 'Project description must be at least 15 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const selectedService = SERVICES.find(service => service.id === formData.service);
      await submitContact({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        service: selectedService?.title ?? formData.service,
        message: formData.message.trim(),
      });
      setSubmitSuccess(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send message. Please reach out directly.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl glass-card p-6 sm:p-10 bg-white/95 border border-slate-200 shadow-card-3d text-[#25263A]">
      {submitSuccess ? (
        <div className="text-center py-8 space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-2xl font-bold font-display text-[#25263A] mb-2">
              Quote request received
            </h3>
            <p className="text-[#5B5D7A] text-sm max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#25263A]">{formData.name}</strong>. We reply within 2 hours, 7 days a week.
            </p>
            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-[#475569] space-y-1.5">
              <div className="font-bold text-[#1a1f22] uppercase tracking-wider font-mono text-[11px]">What happens next</div>
              <div>1. We review your details and reply within 2 hours</div>
              <div>2. Free consultation call to align on goals</div>
              <div>3. Clear fixed quote &amp; delivery timeline</div>
            </div>
          </div>

          <button
            onClick={() => {
              setSubmitSuccess(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                service: '',
                budget: 'Not sure yet — need consultation',
                message: ''
              });
            }}
            className="text-xs text-indigo-600 hover:underline inline-block pt-2 font-medium"
          >
            ← Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {submitError && (
            <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-800 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
              <div>
                <p className="font-semibold">Unable to submit form</p>
                <p className="text-xs mt-1 text-red-700">{submitError}</p>
                <p className="text-xs mt-2">
                  You can email us directly at{' '}
                  <a href={`mailto:${PROFILE.email}`} className="underline font-bold text-[#25263A]">
                    {PROFILE.email}
                  </a>
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[#25263A] mb-2 font-mono">
                Your Name <span className="text-indigo-600">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Rivera"
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-[#25263A] text-sm placeholder-[#8E90A6] focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                  errors.name 
                    ? 'border-red-400 focus:ring-red-200' 
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#25263A] mb-2 font-mono">
                Your Email <span className="text-indigo-600">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-[#25263A] text-sm placeholder-[#8E90A6] focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                  errors.email 
                    ? 'border-red-400 focus:ring-red-200' 
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone / WhatsApp */}
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#25263A] mb-2 font-mono">
                Phone / WhatsApp
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your WhatsApp number"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[#25263A] text-sm placeholder-[#8E90A6] focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
              />
            </div>

            {/* Service Selection */}
            <div>
              <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-[#25263A] mb-2 font-mono">
                Select Service <span className="text-indigo-600">*</span>
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 text-[#25263A] text-sm border focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                  errors.service
                    ? 'border-red-400 focus:ring-red-200'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
                aria-invalid={!!errors.service}
              >
                <option value="">-- Choose a service --</option>
                {SERVICES.map(srv => (
                  <option key={srv.id} value={srv.id}>
                    {srv.title}
                  </option>
                ))}
                <option value="other-custom">Other / Custom AI &amp; Web Project</option>
              </select>
              {errors.service && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.service}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Company (Optional) */}
            <div>
              <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-[#25263A] mb-2 font-mono">
                Company <span className="text-[#8E90A6] text-[11px] font-normal">(Optional)</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                placeholder="Your business or brand name"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[#25263A] text-sm placeholder-[#8E90A6] focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
              />
            </div>

            {/* Estimated Budget (INR) */}
            <div>
              <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-wider text-[#25263A] mb-2 font-mono">
                Estimated Budget (₹)
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 text-[#25263A] text-sm border border-slate-200 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
              >
                {RUPEE_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Details */}
          <div>
            <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#25263A] mb-2 font-mono">
              Project Details <span className="text-indigo-600">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about what you are building, target timeline, key technical requirements, or problems you need solved..."
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-[#25263A] text-sm placeholder-[#8E90A6] focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                errors.message 
                  ? 'border-red-400 focus:ring-red-200' 
                  : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.message}
              </p>
            )}
          </div>

          {/* Submit CTA */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
            icon={Send}
            className="w-full"
          >
            Get Free Consultation &amp; Quote
          </Button>

          <p className="text-center text-xs text-[#5B5D7A] font-mono">
            We reply within 2 hours, 7 days a week.
          </p>
        </form>
      )}
    </div>
  );
};
