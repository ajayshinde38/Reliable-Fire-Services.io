import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found (404) | Reliable Fire Services',
    description:
      'The requested page could not be found. Return to Reliable Fire Services Home or Services Overview.',
  });

  return (
    <section className="bg-canvas py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[780px] px-4 sm:px-6 lg:px-8">
        <div className="border border-hairline-strong bg-surface p-6 sm:p-12">
          <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
            Error 404 · Route Not Found
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-5xl">
            This Page Could Not Be Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            The URL you requested does not match an active page on Reliable Fire Services. Return to our homepage or browse all fire protection divisions below.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-charcoal px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-black sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services/"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover sm:w-auto"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-canvas px-4 py-2.5 font-mono text-sm font-medium text-charcoal hover:border-charcoal sm:w-auto"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

