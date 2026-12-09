import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactSection } from '../components/sections/ContactSection';
import { useQuote } from '../context/QuoteContext';
import { SECTORS, WORK_PROCESS } from '../data/business';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';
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
      <section className="studio-intro" aria-labelledby="hero-heading">
        <div className="studio-intro-content">
          <p className="studio-location"><MapPin size={15} /> Pune &amp; Pimpri-Chinchwad</p>
          <h1 id="hero-heading">Fire protection<br /><em>for your building.</em></h1>
          <p>Fire fighting systems, equipment and maintenance for commercial, residential and industrial properties.</p>
          <div className="studio-actions">
            <button className="action action-primary" onClick={() => requestQuote()}>Request a quote <ArrowUpRight size={18} /></button>
            <a href="#services">Explore services <ChevronDown size={16} /></a>
          </div>
        </div>
      </section>

      <section id="about" className="studio-section studio-about">
        <p className="section-label">About Reliable</p>
        <h2>From the first site visit to the next inspection, we help keep buildings ready.</h2>
        <div className="studio-facts">
          <a href="#services"><strong>{SERVICE_DIVISIONS.length}</strong> Fire protection services</a>
          <Link to="/projects/"><strong>{PROJECTS.length}</strong> Listed projects</Link>
          <div><strong>{SECTORS.length}</strong> Sectors served</div>
        </div>
      </section>

      <section id="services" className="studio-section" aria-labelledby="services-heading">
        <div className="studio-section-head">
          <h2 id="services-heading">Fire protection services</h2>
          <Link to="/services/">All services <ArrowRight size={17} /></Link>
        </div>
        {SERVICE_DIVISIONS.map(service => (
          <details className="studio-service" key={service.id}>
            <summary><span>{service.title}</span><ChevronDown size={23} /></summary>
            <div className="studio-service-body">
              <img src={service.image} alt={service.imageAlt} loading="lazy" />
              <div><p>{service.shortSummary}</p>
                <div className="studio-actions">
                  <Link to={service.path}>Service details <ArrowRight size={16} /></Link>
                  <button onClick={() => requestQuote(service.title)}>Request a quote <ArrowUpRight size={16} /></button>
                </div>
              </div>
            </div>
          </details>
        ))}
      </section>

      {/* Featured projects */}
      <section
        id="projects"
        aria-labelledby="featured-projects-heading"
        className="border-b border-hairline bg-surface py-12 sm:py-16 lg:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 border-b border-hairline pb-6 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Our work
              </span>
              <h2
                id="featured-projects-heading"
                className="mt-2 font-display text-[1.75rem] font-bold tracking-tight text-charcoal sm:text-4xl"
              >
                Selected installations
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                Selected commercial and residential developments protected across Pune and Pimpri-Chinchwad.
              </p>
            </div>
            <Link
              to="/projects/"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-charcoal px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-canvas sm:w-auto"
            >
              <span>View all {PROJECTS.length} projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="studio-work-track" tabIndex={0} role="region" aria-label="Featured project gallery">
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
                <div className="p-4 sm:p-5">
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
        className="bg-canvas py-12 sm:py-16 lg:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              Process
            </span>
            <h2
              id="process-heading"
              className="mt-2 font-display text-[1.75rem] font-bold tracking-tight text-charcoal sm:text-4xl"
            >
              From site visit to handover
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              We review the site, plan the system and test the installation with your team.
            </p>
          </div>

          <div className="mt-8 grid border border-hairline bg-surface sm:mt-12 md:grid-cols-3 md:divide-x md:divide-hairline">
            {WORK_PROCESS.map((step) => (
              <div
                key={step.number}
                className="border-b border-hairline p-5 last:border-b-0 sm:p-8 md:border-b-0"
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

