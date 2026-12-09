import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { VisualAccentCard } from '../components/ui/VisualAccentCard';
import { useQuote } from '../context/QuoteContext';
import { BUSINESS, SECTORS } from '../data/business';
import { CORE_SYSTEMS, SERVICE_DIVISIONS } from '../data/services';
import { getRouteSeo, useDocumentMeta } from '../hooks/useDocumentMeta';

export function ServicesOverviewPage() {
  const seo = getRouteSeo('/services/');
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/services/',
  });

  const { requestQuote } = useQuote();

  return (
    <>
      {/* Editorial Overview Header */}
      <section className="page-intro border-b border-hairline py-10 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services' },
            ]}
          />

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Capabilities
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                Fire protection services
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Specialized engineering across active fire suppression, portable safety hardware, annual extinguisher maintenance, hydraulic hydrant networks, and Fire NOC liaisoning.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => requestQuote('General Fire Safety Consultation')}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover cursor-pointer sm:w-auto"
              >
                Request a Quote
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-surface px-4 py-2.5 font-mono text-xs font-medium text-charcoal transition-colors hover:border-charcoal sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Primary 6-Division Service Grid */}
      <section
        aria-labelledby="divisions-heading"
        className="border-b border-hairline bg-surface py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="border-b border-hairline pb-5 sm:pb-6">
            <h2
              id="divisions-heading"
              className="mt-2 font-display text-2xl font-bold text-charcoal sm:text-3xl"
            >
              Explore our services
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DIVISIONS.map((division) => (
              <article
                key={division.id}
                className="surface-card group flex flex-col border border-hairline bg-canvas"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-hairline bg-muted">
                  <img
                    src={division.image}
                    alt={division.imageAlt}
                    className="industrial-photo h-full w-full object-cover group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="section-label">{division.eyebrow}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-charcoal">
                    <Link to={division.path} className="hover:text-accent transition-colors">
                      {division.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {division.shortSummary}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-hairline pt-4">
                    {division.deliverables.slice(0, 3).map((d) => (
                      <li key={d.code} className="font-mono text-xs text-ink-secondary">
                        {d.title}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-hairline pt-3 sm:mt-6 sm:pt-4">
                    <Link
                      to={division.path}
                      className="inline-flex min-h-[44px] items-center gap-1.5 py-1 text-sm font-semibold text-charcoal hover:text-accent sm:min-h-0"
                    >
                      <span>Explore division</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => requestQuote(division.title)}
                      className="inline-flex min-h-[44px] items-center py-1 font-mono text-xs font-medium text-accent hover:text-accent-hover cursor-pointer sm:min-h-0"
                    >
                      Quote →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Systems Technical Matrix (01 - 06 from reference /services/) */}
      <section
        aria-labelledby="core-systems-heading"
        className="border-b border-hairline bg-canvas py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              System Architecture
            </span>
            <h2
              id="core-systems-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-charcoal sm:text-4xl"
            >
              Core Fire Safety Systems (01–06)
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Integrated mechanical, electrical, and detection subsystems tailored to building height, occupancy classification, and statutory compliance.
            </p>
          </div>

          <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
            {CORE_SYSTEMS.map((sys, idx) => (
              <article
                key={sys.number}
                className="grid items-center gap-5 border border-hairline bg-surface p-4 sm:gap-6 sm:p-7 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden border border-hairline bg-muted">
                    <img
                      src={sys.image}
                      alt={sys.imageAlt}
                      className="industrial-photo h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div
                  className={`min-w-0 lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3.5 sm:gap-4 sm:pb-4">
                    <span className="font-mono text-2xl font-bold text-accent">
                      {sys.number}
                    </span>
                    <Link
                      to={sys.relatedServicePath}
                      className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-semibold text-charcoal uppercase hover:text-accent sm:min-h-0"
                    >
                      <span>{sys.relatedServiceLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-charcoal sm:text-2xl">
                    {sys.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:mt-3 sm:text-base">
                    {sys.description}
                  </p>

                  {(sys.visualLanguage === 'extinguisher' || sys.visualLanguage === 'hydrant') && (
                    <div className="mt-5 max-w-md sm:mt-6">
                      <VisualAccentCard
                        kind={sys.visualLanguage}
                        code={`SYS-${sys.number}`}
                        title={`${sys.name} Assembly`}
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors & CTA */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
            {SECTORS.map((sector) => (
              <div key={sector.id} className="border border-hairline bg-canvas p-5 sm:p-6">
                <span className="font-mono text-xs text-accent">{sector.code}</span>
                <h2 className="mt-2 font-display text-lg font-bold text-charcoal">
                  {sector.title}
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">{sector.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

