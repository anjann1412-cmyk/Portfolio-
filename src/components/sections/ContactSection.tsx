import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { FadeIn } from '../ui/FadeIn';

interface FormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  projectType: SITE_CONFIG.contact.projectTypes[0],
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Tell us a bit about your ad goal (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappBriefLink = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    `Hi Adsparkstudio, I'm ${form.name} (${form.email}). Interested in ${form.projectType}: ${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn y={30}>
          <h2
            style={{ fontSize: 'clamp(2.5rem, 9vw, 120px)' }}
            className="hero-heading font-black uppercase text-center leading-[0.95] tracking-tight text-balance mb-14 sm:mb-20"
          >
            {SITE_CONFIG.contact.heading}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Direct Contact Channels */}
          <FadeIn delay={0.1} y={24} className="lg:col-span-5 flex flex-col gap-8">
            <p className="text-base sm:text-lg font-light text-[#D7E2EA]/80 leading-relaxed">
              Have a product launch, seasonal campaign, or fresh batch of Reels in mind? Reach out
              directly or drop your brief and we will get back within 24 hours.
            </p>

            <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {/* WhatsApp */}
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-5 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400] rounded"
              >
                <div className="flex items-center gap-4">
                  <span className="w-11 h-11 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#FFB400] shrink-0 group-hover:border-[#FFB400] transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                      WhatsApp
                    </span>
                    <span className="text-base sm:text-lg font-medium text-white tabular-nums group-hover:text-[#FFB400] transition-colors">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#D7E2EA]/50 group-hover:text-[#FFB400] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="group py-5 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400] rounded"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-11 h-11 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#FFB400] shrink-0 group-hover:border-[#FFB400] transition-colors">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                      Email
                    </span>
                    <span className="text-base sm:text-lg font-medium text-white truncate group-hover:text-[#FFB400] transition-colors">
                      {SITE_CONFIG.contact.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#D7E2EA]/50 group-hover:text-[#FFB400] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                Follow Us
              </span>
              <div className="flex items-center gap-3">
                {SITE_CONFIG.contact.socials.map((social) => {
                  const Icon = social.name === 'Instagram' ? Instagram : Linkedin;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="w-11 h-11 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] hover:border-[#FFB400] hover:text-[#FFB400] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400]"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.2} y={24} className="lg:col-span-7">
            <div className="rounded-[32px] border border-[#D7E2EA]/25 bg-[#121316] p-6 sm:p-8 md:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-8 flex flex-col items-center text-center gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-[#FFB400]/15 border border-[#FFB400]/40 flex items-center justify-center text-[#FFB400]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white">
                      Brief Received
                    </h3>
                    <p className="text-sm sm:text-base font-light text-[#D7E2EA]/75 max-w-md">
                      Thanks, {form.name}. We have your <span className="text-white">{form.projectType}</span>{' '}
                      request and will reply to <span className="text-white">{form.email}</span> shortly.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappBriefLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-[#0C0C0C] font-semibold uppercase tracking-wider text-xs sm:text-sm px-6 py-3 hover:brightness-105 transition-all whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send on WhatsApp Too
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-[#D7E2EA]/35 text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm px-6 py-3 hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Send Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/75"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-2xl bg-[#0C0C0C] border px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#FFB400] transition-colors ${
                          errors.name ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.name && (
                        <span className="flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/75"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@brand.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-2xl bg-[#0C0C0C] border px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#FFB400] transition-colors ${
                          errors.email ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.email && (
                        <span className="flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Type Dropdown */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-project-type"
                      className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/75"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={form.projectType}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, projectType: e.target.value }));
                        if (errors.projectType) {
                          setErrors((prev) => ({ ...prev, projectType: undefined }));
                        }
                      }}
                      className="w-full rounded-2xl bg-[#0C0C0C] border border-white/15 px-4 py-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-[#FFB400] transition-colors cursor-pointer"
                    >
                      {SITE_CONFIG.contact.projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-[#0C0C0C] text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <span className="flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.projectType}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/75"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your product, target platform (Reels, TikTok, Shorts), and timeline..."
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full rounded-2xl bg-[#0C0C0C] border px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#FFB400] transition-colors resize-none ${
                        errors.message ? 'border-red-400' : 'border-white/15'
                      }`}
                    />
                    {errors.message && (
                      <span className="flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      style={{
                        background:
                          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                        boxShadow:
                          '0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset',
                        outline: '2px solid #FFFFFF',
                        outlineOffset: '-3px',
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full text-white font-medium uppercase tracking-widest px-10 py-3.5 text-xs sm:text-sm transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
