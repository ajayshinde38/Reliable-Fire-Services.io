import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, Factory, House, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import fireFightingPumpImg from '../assets/media/services/fire-fighting-pump.jpg';
import { ExtinguisherHero } from '../components/hero/ExtinguisherHero';
import { ContactSection } from '../components/sections/ContactSection';
import { useQuote } from '../context/QuoteContext';
import { BUSINESS, SECTORS, WORK_PROCESS } from '../data/business';
import { FEATURED_PROJECTS } from '../data/projects';
import { SERVICE_DIVISIONS } from '../data/services';
import { getRouteSeo, useDocumentMeta } from '../hooks/useDocumentMeta';

export function HomePage() {
  const seo = getRouteSeo('/');
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/',
  });

  const { requestQuote } = useQuote();

  return (
    <>
      <section className="home-hero" aria-labelledby="hero-heading">
        <div className="page-container hero-grid">
          <div className="hero-copy">
            <p className="section-label hero-location">
              <MapPin size={15} aria-hidden="true" /> Pune &amp; Pimpri-Chinchwad
            </p>
            <h1 id="hero-heading">
              Fire protection<br className="hero-break" /> for <em>your building.</em>
            </h1>
            <p className="hero-description">
              Fire fighting systems, equipment and maintenance for commercial, residential and industrial buildings.
              We also help coordinate municipal Fire NOC approvals.
            </p>
            <div className="hero-actions">
              <button type="button" className="action action-primary" onClick={() => requestQuote()}>
                Request a quote <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <Link to="/services/" className="action action-secondary">
                Explore services <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ExtinguisherHero />
        </div>
      </section>

      <div className="sector-band">
        <div className="page-container sector-band-inner">
          <p className="section-label">Sectors we serve</p>
          <ul aria-label="Sectors we serve">
            <li><Building2 size={21} aria-hidden="true" /> Commercial</li>
            <li><House size={21} aria-hidden="true" /> Residential</li>
            <li><Factory size={21} aria-hidden="true" /> Industrial</li>
          </ul>
        </div>
      </div>

      {/* Services */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-b border-hairline bg-canvas py-14 lg:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <h2
                id="services-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
              >
                Fire protection services
              </h2>
            </div>
            <Link
              to="/services/"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-charcoal uppercase transition-colors hover:text-accent"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DIVISIONS.map((service) => (
              <article
                key={service.id}
                className="surface-card group flex flex-col border border-hairline bg-surface"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-hairline bg-muted">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="industrial-photo h-full w-full object-cover group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="section-label">{service.eyebrow}</p>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-charcoal">
                    <Link
                      to={service.path}
                      className="transition-colors hover:text-accent"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {service.shortSummary}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-hairline pt-4">
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal transition-colors hover:text-accent"
                    >
                      <span>Service details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => requestQuote(service.title)}
                      className="text-sm font-medium text-accent transition-colors hover:text-accent-hover cursor-pointer"
                    >
                      Request Quote →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About and sector coverage */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-b border-hairline bg-surface py-14 lg:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="photo-frame overflow-hidden border border-hairline bg-canvas">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={fireFightingPumpImg}
                    alt="Fire pump room installation with diesel fire pump, control panels, and overhead red suppression piping"
                    className="industrial-photo h-full w-full object-cover"
                    loading="lazy"
                    width={1024}
                    height={680}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                {BUSINESS.aboutEyebrow}
              </span>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
              >
                {BUSINESS.aboutHeadline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {BUSINESS.aboutDescription}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-hairline pt-6">
                {[
                  'Dedicated fire safety specialists covering engineering, supply, and commissioning',
                  'Seamless coordination for provisional and final municipal Fire NOC clearances',
                  'Structured annual maintenance programs keeping equipment inspection-ready',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Commercial / Residential / Industrial Sector Bar */}
          <div className="mt-16 grid border border-hairline bg-canvas md:grid-cols-3 md:divide-x md:divide-hairline">
            {SECTORS.map((sector) => (
              <div
                key={sector.id}
                className="border-b border-hairline p-6 last:border-b-0 md:border-b-0 sm:p-7"
              >
                <h3 className="mt-2 font-display text-lg font-bold text-charcoal">
                  {sector.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {sector.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4">
                  {sector.typicalSystems.map((sys) => (
                    <li
                      key={sys}
                      className="font-mono text-xs text-ink-secondary"
                    >
                      — {sys}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section
        id="projects"
        aria-labelledby="featured-projects-heading"
        className="border-b border-hairline bg-surface py-14 lg:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Our work
              </span>
              <h2
                id="featured-projects-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
              >
                Selected installations
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                Selected commercial and residential developments protected across Pune and Pimpri-Chinchwad.
              </p>
            </div>
            <Link
              to="/projects/"
              className="inline-flex min-h-[42px] items-center gap-2 border border-charcoal px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-canvas"
            >
              <span>View all 15 projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="surface-card group flex flex-col border border-hairline bg-canvas"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-hairline bg-muted">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    style={{ objectPosition: project.imagePosition ?? 'center center' }}
                    className="industrial-photo h-full w-full object-cover group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
                    {project.sector}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-charcoal">
                    {project.featuredLabel ?? project.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {project.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Work process */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="bg-canvas py-14 lg:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              Process
            </span>
            <h2
              id="process-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
            >
              From site visit to handover
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              A structured three-stage framework aligning site assessment, engineered drawings, and commissioning inspections for reliable handovers.
            </p>
          </div>

          <div className="mt-12 grid border border-hairline bg-surface md:grid-cols-3 md:divide-x md:divide-hairline">
            {WORK_PROCESS.map((step) => (
              <div
                key={step.number}
                className="border-b border-hairline p-6 last:border-b-0 md:border-b-0 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <span className="font-mono text-2xl font-bold text-accent">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {step.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-hairline pt-4">
                  {step.deliverables.map((item) => (
                    <li key={item} className="font-mono text-xs text-ink-secondary">
                      · {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact and quotes */}
      <ContactSection />
    </>
  );
}

