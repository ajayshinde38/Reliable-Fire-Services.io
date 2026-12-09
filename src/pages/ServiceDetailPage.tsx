import { ArrowRight, ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { VisualAccentCard } from '../components/ui/VisualAccentCard';
import { useQuote } from '../context/QuoteContext';
import { BUSINESS } from '../data/business';
import { getServiceById, SERVICE_DIVISIONS } from '../data/services';
import { getRouteSeo, useDocumentMeta } from '../hooks/useDocumentMeta';

interface ServiceDetailPageProps {
  serviceId: string;
}

export function ServiceDetailPage({ serviceId }: ServiceDetailPageProps) {
  const service = getServiceById(serviceId) ?? SERVICE_DIVISIONS[0];
  const seo = getRouteSeo(service.path);

  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: service.path,
  });

  const { requestQuote } = useQuote();
  const relatedServices = service.relatedIds
    .map((id) => getServiceById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      {/* Editorial Detail Header */}
      <section className="page-intro border-b border-hairline py-10 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services/' },
              { label: service.title },
            ]}
          />

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 border border-hairline-strong bg-surface px-3 py-1">
                <span className="font-mono text-[11px] font-semibold text-accent uppercase">
                  {service.code} · {service.eyebrow}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-charcoal break-words sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                {service.heroSummary}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => requestQuote(service.title)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-6 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover cursor-pointer sm:w-auto"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-surface px-5 py-3 font-mono text-sm font-medium text-charcoal transition-colors hover:border-charcoal sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-hairline bg-surface p-2">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="industrial-photo h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Body + Visual Language Sidebar */}
      <section className="border-b border-hairline bg-surface py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Overview */}
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                {service.editorialTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {service.editorialLead}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
                {service.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="border border-hairline bg-canvas p-5"
                  >
                    <h3 className="font-display text-base font-bold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar: Perspective Technical Card + Direct Dispatch */}
            <aside className="min-w-0 space-y-6 lg:col-span-5">
              <VisualAccentCard
                kind={service.visualLanguage}
                code={service.code}
                title={service.title}
              />

              <div className="border border-hairline bg-canvas p-5 sm:p-6">
                <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                  Site Survey &amp; Estimate
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-charcoal">
                  Schedule an Inspection for {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Carry this service selection directly into our quote builder or call our team on {BUSINESS.phoneDisplay}.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={() => requestQuote(service.title)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] bg-charcoal px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-black cursor-pointer sm:w-auto"
                  >
                    Quote {service.navLabel}
                  </button>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-hairline-strong bg-surface px-4 py-2 font-mono text-xs font-medium text-charcoal hover:border-charcoal sm:w-auto"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Deliverables Specification Grid (01-06) */}
      <section
        aria-labelledby="deliverables-heading"
        className="border-b border-hairline bg-canvas py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              Scope of Work
            </span>
            <h2
              id="deliverables-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl"
            >
              {service.deliverablesHeading}
            </h2>
            <p className="mt-2.5 text-base text-ink-secondary">
              {service.deliverablesLead}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <div
                key={item.code}
                className="border border-hairline bg-surface p-5 sm:p-6"
              >
                <span className="font-mono text-xs font-bold text-accent">
                  {item.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Readiness Standards & Secondary Photography */}
      <section className="border-b border-hairline bg-surface py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="border border-hairline bg-canvas p-2">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.secondaryImage}
                    alt={service.secondaryImageAlt}
                    className="industrial-photo h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Compliance &amp; Execution
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                {service.readinessTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {service.readinessSummary}
              </p>

              <ul className="mt-6 grid gap-3 border-t border-hairline pt-6 sm:grid-cols-2">
                {service.readinessPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section
        aria-labelledby="related-services-heading"
        className="bg-canvas py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5 sm:pb-6">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Connected Capabilities
              </span>
              <h2
                id="related-services-heading"
                className="mt-2 font-display text-2xl font-bold text-charcoal"
              >
                Related Services
              </h2>
            </div>
            <Link
              to="/services/"
              className="inline-flex min-h-[40px] items-center font-mono text-xs font-semibold text-charcoal uppercase hover:text-accent sm:min-h-0"
            >
              All Services →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                to={rel.path}
                className="group flex flex-col border border-hairline bg-surface p-5 transition-colors hover:border-charcoal sm:p-6"
              >
                <span className="font-mono text-xs text-accent">
                  {rel.code} · {rel.eyebrow}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-charcoal group-hover:text-accent">
                  {rel.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {rel.shortSummary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal">
                  <span>View service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

