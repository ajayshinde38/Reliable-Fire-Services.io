import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { BUSINESS, buildWhatsAppUrl } from '../../data/business';
import { SERVICE_DIVISIONS } from '../../data/services';
import { useQuote } from '../../context/QuoteContext';

const PROPERTY_TYPES = [
  'Commercial Building / Office',
  'Residential Society / High-Rise',
  'Industrial Plant / Warehouse',
  'Hospital / Healthcare Facility',
  'Corporate IT Campus',
] as const;

interface FormState {
  name: string;
  phone: string;
  service: string;
  propertyType: string;
  location: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
}

export function ContactSection() {
  const [searchParams] = useSearchParams();
  const { selectedService } = useQuote();

  const serviceParam = searchParams.get('service') || '';
  const initialService = selectedService || serviceParam || SERVICE_DIVISIONS[0].title;

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: initialService,
    propertyType: PROPERTY_TYPES[0],
    location: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitOutcome, setSubmitOutcome] = useState<
    | { kind: 'server-success'; message: string }
    | { kind: 'server-error'; message: string }
    | { kind: 'prepared'; summary: string; whatsappUrl: string }
    | null
  >(null);
  const [copied, setCopied] = useState(false);

  // Sync incoming service selection from route/quote actions
  useEffect(() => {
    const incoming = selectedService || serviceParam;
    if (incoming) {
      setForm((prev) => ({ ...prev, service: incoming }));
      setSubmitOutcome(null);
    }
  }, [selectedService, serviceParam]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Enter your name or organization contact.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Enter a valid 10-digit contact phone number.';
    }
    if (!form.service.trim()) {
      next.service = 'Select a service category.';
    }
    return next;
  };

  const formatSummary = (data: FormState): string => {
    const lines = [
      `Reliable Fire Services — Quote Enquiry`,
      `Service: ${data.service}`,
      `Property Type: ${data.propertyType}`,
      `Contact Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
    ];
    if (data.location.trim()) lines.push(`Site Location: ${data.location.trim()}`);
    if (data.notes.trim()) lines.push(`Requirements: ${data.notes.trim()}`);
    return lines.join('\n');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const summary = formatSummary(form);
    const whatsappUrl = buildWhatsAppUrl(summary);

    // If an authorized backend form endpoint is configured, submit to it cleanly
    if (BUSINESS.contactFormEndpoint) {
      setSubmitting(true);
      setSubmitOutcome(null);
      try {
        const res = await fetch(BUSINESS.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            phone: form.phone.trim(),
            service: form.service,
            propertyType: form.propertyType,
            location: form.location.trim(),
            notes: form.notes.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Submission failed (${res.status})`);
        }
        setSubmitOutcome({
          kind: 'server-success',
          message:
            'Your enquiry was received. Our engineering desk will contact you shortly on the provided phone number.',
        });
      } catch {
        setSubmitOutcome({
          kind: 'server-error',
          message:
            'The online form endpoint could not be reached. Use the direct WhatsApp or phone link below to send your enquiry immediately.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No external endpoint configured: prepare verified WhatsApp + copy brief without faking server submission
    setSubmitOutcome({
      kind: 'prepared',
      summary,
      whatsappUrl,
    });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyBrief = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-hairline bg-muted py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Verified Direct Contact Channels */}
          <div className="contact-introduction min-w-0 lg:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              Contact
            </span>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-[1.75rem] font-bold tracking-tight text-charcoal sm:text-4xl"
            >
              Tell us about your project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Discuss new installations, hydrant testing, extinguisher AMC schedules, or Fire NOC liaisoning directly with our technical team.
            </p>

            <div className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-4">
              {/* Verified Direct Phone */}
              <div className="border border-hairline-strong bg-surface p-4 sm:p-5">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-accent-tint text-accent">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
                      Direct Phone Line
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 inline-block font-mono text-lg font-semibold text-charcoal transition-colors hover:text-accent break-words sm:text-xl"
                    >
                      {BUSINESS.phoneFormatted}
                    </a>
                  </div>
                </div>
              </div>

              {/* Verified WhatsApp Channel */}
              <div className="border border-hairline-strong bg-surface p-4 sm:p-5">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-charcoal text-canvas">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
                      WhatsApp Enquiry
                    </p>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Reliable Fire Services, I need assistance with ${form.service}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex flex-wrap items-center gap-1.5 py-0.5 text-sm font-semibold text-charcoal underline underline-offset-4 transition-colors hover:text-accent"
                    >
                      <span>Message {BUSINESS.phoneDisplay} on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-1 text-xs text-ink-secondary">
                      Send project specs, site location, or AMC cylinder count directly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Service Footprint */}
              <div className="border border-hairline bg-surface p-4 sm:p-5">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-canvas text-charcoal">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
                      Delivered Project Regions
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {BUSINESS.serviceFootprint}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Structured Quote Enquiry Builder */}
          <div className="min-w-0 lg:col-span-7">
            <div className="photo-frame border border-hairline bg-surface p-5 sm:p-8">
              <div className="border-b border-hairline pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-charcoal">
                    Request a Project or AMC Quote
                  </h3>

                </div>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  {BUSINESS.contactFormEndpoint
                    ? 'Complete the brief below to submit your quote enquiry.'
                    : 'Fill in your project details to prepare a WhatsApp message for our team.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div className="min-w-0">
                    <label
                      htmlFor="quote-service"
                      className="block font-mono text-xs font-medium tracking-wider text-charcoal uppercase"
                    >
                      Service Required *
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, service: e.target.value }));
                        setErrors((prev) => ({ ...prev, service: undefined }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-2 block min-h-[44px] w-full max-w-full min-w-0 rounded-[4px] border border-hairline-strong bg-canvas px-3.5 py-2.5 text-base text-charcoal sm:text-sm"
                    >
                      {SERVICE_DIVISIONS.map((div) => (
                        <option key={div.id} value={div.title}>
                          {div.title}
                        </option>
                      ))}
                      <option value="General Fire Safety Consultation">
                        General Fire Safety Consultation
                      </option>
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="quote-property"
                      className="block font-mono text-xs font-medium tracking-wider text-charcoal uppercase"
                    >
                      Property Type
                    </label>
                    <select
                      id="quote-property"
                      name="propertyType"
                      value={form.propertyType}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, propertyType: e.target.value }))
                      }
                      className="mt-2 block min-h-[44px] w-full max-w-full min-w-0 rounded-[4px] border border-hairline-strong bg-canvas px-3.5 py-2.5 text-base text-charcoal sm:text-sm"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div className="min-w-0">
                    <label
                      htmlFor="quote-name"
                      className="block font-mono text-xs font-medium tracking-wider text-charcoal uppercase"
                    >
                      Your Name / Firm *
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g., Facility Manager, ABC Plaza"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 block min-h-[44px] w-full min-w-0 rounded-[4px] border border-hairline-strong bg-canvas px-3.5 py-2.5 text-base text-charcoal placeholder:text-ink-muted sm:text-sm"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="quote-phone"
                      className="block font-mono text-xs font-medium tracking-wider text-charcoal uppercase"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 block min-h-[44px] w-full min-w-0 rounded-[4px] border border-hairline-strong bg-canvas px-3.5 py-2.5 text-base text-charcoal placeholder:text-ink-muted sm:text-sm"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-location"
                    className="block font-mono text-xs font-medium tracking-wider text-charcoal uppercase"
                  >
                    Site Location / City
                  </label>
                  <input
                    id="quote-location"
                    name="location"
                    type="text"
                    placeholder="e.g., Tathawade, Hinjewadi, Chakan, Greater Noida"
                    value={form.location}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    className="mt-2 block min-h-[44px] w-full min-w-0 rounded-[4px] border border-hairline-strong bg-canvas px-3.5 py-2.5 text-base text-charcoal placeholder:text-ink-muted sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block font-mono text-xs font-medium tracking-wider text-charcoal uppercase"
                  >
                    Scope or System Notes
                  </label>
                  <textarea
                    id="quote-notes"
                    name="notes"
                    rows={3}
                    placeholder="Approximate floors, cylinder count, Fire NOC status, or inspection timeline..."
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    className="mt-2 block w-full min-w-0 rounded-[4px] border border-hairline-strong bg-canvas px-3.5 py-2.5 text-base text-charcoal placeholder:text-ink-muted sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-6 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover disabled:opacity-60 cursor-pointer sm:w-auto"
                  >
                    {BUSINESS.contactFormEndpoint ? (
                      <>
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{submitting ? 'Sending Enquiry…' : 'Submit Quote Enquiry'}</span>
                      </>
                    ) : (
                      <>
                        <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Prepare &amp; Open WhatsApp Enquiry</span>
                      </>
                    )}
                  </button>

                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-canvas px-5 py-3 font-mono text-sm font-medium text-charcoal transition-colors hover:border-charcoal sm:w-auto"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </form>

              {/* Outcome feedback */}
              {submitOutcome?.kind === 'server-success' && (
                <div
                  role="status"
                  className="mt-6 border border-emerald-700/40 bg-emerald-50 p-4 text-sm text-emerald-950"
                >
                  {submitOutcome.message}
                </div>
              )}

              {submitOutcome?.kind === 'server-error' && (
                <div
                  role="alert"
                  className="mt-6 border border-accent bg-accent-tint p-4 text-sm text-charcoal"
                >
                  {submitOutcome.message}
                </div>
              )}

              {submitOutcome?.kind === 'prepared' && (
                <div
                  role="status"
                  className="mt-6 border border-charcoal bg-canvas p-4 sm:p-5"
                >
                  <p className="font-mono text-xs font-semibold tracking-wider text-charcoal uppercase">
                    Enquiry Brief Prepared (Direct WhatsApp / Phone Dispatch)
                  </p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    If WhatsApp did not open automatically in a new tab, use the link below or copy this summary when calling {BUSINESS.phoneDisplay}.
                  </p>
                  <pre className="mt-3 overflow-x-auto border border-hairline bg-surface p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-charcoal">
                    {submitOutcome.summary}
                  </pre>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                    <a
                      href={submitOutcome.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[4px] bg-charcoal px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-black sm:w-auto"
                    >
                      <span>Open in WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyBrief(submitOutcome.summary)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[4px] border border-hairline-strong bg-surface px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:border-charcoal cursor-pointer sm:w-auto"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Enquiry Brief</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

