import { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { useQuote } from '../context/QuoteContext';
import { BUSINESS } from '../data/business';
import { PROJECT_SECTORS, PROJECTS, type ProjectSector } from '../data/projects';
import { getRouteSeo, useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProjectsPage() {
  const seo = getRouteSeo('/projects/');
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/projects/',
  });

  const { requestQuote } = useQuote();
  const [activeSector, setActiveSector] = useState<'All' | ProjectSector>('All');

  const filteredProjects = useMemo(() => {
    if (activeSector === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.sector === activeSector);
  }, [activeSector]);

  return (
    <>
      {/* Photo-led Gallery Header */}
      <section className="page-intro border-b border-hairline py-10 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Projects' },
            ]}
          />

          <div className="grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Portfolio
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                Fire protection projects
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Fifteen verified residential societies, commercial complexes, corporate campuses, healthcare centers, and warehousing hubs delivered across Pune, Pimpri-Chinchwad, and Greater Noida.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p role="status" className="text-sm text-ink-muted">
                Showing {filteredProjects.length} of {PROJECTS.length} Projects
              </p>
            </div>
          </div>

          {/* Sector Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by building sector"
            className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5 sm:mt-8 sm:pt-6"
          >
            {PROJECT_SECTORS.map((sector) => {
              const count =
                sector === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.sector === sector).length;
              const selected = activeSector === sector;

              return (
                <button
                  key={sector}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveSector(sector)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-3 py-2 font-mono text-xs font-medium cursor-pointer sm:px-3.5 ${
                    selected
                      ? 'border-charcoal bg-charcoal text-canvas'
                      : 'border-hairline-strong bg-surface text-charcoal hover:border-charcoal'
                  }`}
                >
                  <span>{sector}</span>
                  <span className={selected ? 'text-canvas/80' : 'text-ink-muted'}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo-Led Project Grid */}
      <section aria-label="Project gallery" className="border-b border-hairline bg-surface py-12 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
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
                    loading={index < 6 ? 'eager' : 'lazy'}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
                        {project.sector}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-bold text-charcoal">
                      {project.name}
                    </h2>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 border-t border-hairline pt-3 font-mono text-xs text-ink-secondary">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span>{project.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Project Enquiry Strip */}
      <section className="bg-canvas py-12 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border border-hairline-strong bg-surface p-5 sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                New Project or Compliance Scope
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                Planning Fire Protection for a Building or Industrial Site?
              </h2>
              <p className="mt-2 text-sm text-ink-secondary sm:text-base">
                Speak with our engineering desk for turnkey erection, Fire NOC liaisoning, or annual extinguisher maintenance.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => requestQuote('Erection and Commissioning')}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover cursor-pointer sm:w-auto"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-canvas px-5 py-2.5 font-mono text-sm font-medium text-charcoal hover:border-charcoal sm:w-auto"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

