import { ArrowRight, Calendar, FolderArchive } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PROJECTS } from '../data/projects';
import { getRouteSeo, useDocumentMeta } from '../hooks/useDocumentMeta';

export function SamplePage() {
  const seo = getRouteSeo('/sample-page/');
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/sample-page/',
  });

  return (
    <section className="bg-canvas py-10 sm:py-16">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Archived Project Index' },
          ]}
        />

        <div className="border border-hairline bg-surface p-5 sm:p-10">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 border border-hairline bg-canvas px-3 py-1 font-mono text-[11px] text-ink-muted uppercase break-all">
            <FolderArchive className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span>Preserved Inbound Route · /sample-page/</span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold text-charcoal sm:text-4xl">
            Projects Directory Archive
          </h1>
          <p className="mt-3 max-w-2xl text-base text-ink-secondary">
            This URL is preserved for existing bookmarks and search links. Our full photo-led gallery with sector filtering is available on the main Projects page.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/projects/"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-2.5 text-sm font-semibold text-canvas hover:bg-accent-hover sm:w-auto"
            >
              <span>Open Projects Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services/"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-canvas px-5 py-2.5 text-sm font-medium text-charcoal hover:border-charcoal sm:w-auto"
            >
              <span>Explore Services</span>
            </Link>
          </div>

          <div className="mt-10 border-t border-hairline pt-6">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
              Verified Site List ({PROJECTS.length})
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <li
                  key={project.id}
                  className="border border-hairline bg-canvas p-3.5 text-sm"
                >
                  <span className="block font-semibold text-charcoal">
                    {project.name}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {project.location} · {project.sector}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HelloWorldPage() {
  const seo = getRouteSeo('/2024/12/04/hello-world/');
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/2024/12/04/hello-world/',
  });

  return (
    <section className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Uncategorized', to: '/category/uncategorized/' },
            { label: 'Hello world!' },
          ]}
        />

        <article className="border border-hairline bg-surface p-5 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              December 4, 2024
            </span>
            <span>·</span>
            <Link to="/category/uncategorized/" className="hover:text-accent">
              Category: Uncategorized
            </Link>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold text-charcoal sm:text-4xl">
            Hello world!
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            This archival entry from the initial December 2024 website publication is preserved so existing external links remain valid. Reliable Fire Services has since rebuilt the platform to provide direct technical documentation for our fire safety divisions, completed installations, and enquiry desk.
          </p>

          <div className="mt-8 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:flex-wrap">
            <Link
              to="/"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-charcoal px-5 py-2.5 text-sm font-semibold text-canvas hover:bg-black sm:w-auto"
            >
              <span>Return Home</span>
            </Link>
            <Link
              to="/services/"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-canvas px-5 py-2.5 text-sm font-semibold text-charcoal hover:border-charcoal sm:w-auto"
            >
              <span>Browse Fire Safety Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export function UncategorizedCategoryPage() {
  const seo = getRouteSeo('/category/uncategorized/');
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/category/uncategorized/',
  });

  return (
    <section className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Uncategorized' },
          ]}
        />

        <div className="border border-hairline bg-surface p-5 sm:p-10">
          <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
            Legacy Archive Category
          </span>
          <h1 className="mt-2 font-display text-2xl font-bold text-charcoal sm:text-3xl">
            Uncategorized
          </h1>
          <p className="mt-3 text-base text-ink-secondary">
            Archive category preserved from the legacy site structure for existing inbound links.
          </p>

          <div className="mt-8 border border-hairline bg-canvas p-5 sm:p-6">
            <span className="font-mono text-xs text-ink-muted">December 4, 2024</span>
            <h2 className="mt-2 font-display text-xl font-bold text-charcoal">
              <Link to="/2024/12/04/hello-world/" className="hover:text-accent">
                Hello world!
              </Link>
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Initial site launch archive post preserved for permalink compatibility.
            </p>
            <Link
              to="/2024/12/04/hello-world/"
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover sm:min-h-0"
            >
              <span>Read archived entry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] bg-charcoal px-5 py-2.5 text-sm font-semibold text-canvas hover:bg-black sm:w-auto"
            >
              Go to Home
            </Link>
            <Link
              to="/services/"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-hairline-strong bg-canvas px-5 py-2.5 text-sm font-semibold text-charcoal hover:border-charcoal sm:w-auto"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

