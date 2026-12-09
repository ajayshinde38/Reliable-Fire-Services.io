import { ArrowUpRight, MessageSquare, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/media/logo/reliable-logo.jpg';
import { BUSINESS, buildWhatsAppUrl } from '../../data/business';
import { SERVICE_DIVISIONS } from '../../data/services';

export function Footer() {
  return (
    <footer className="border-t-2 border-accent bg-charcoal text-canvas">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
          {/* Brand & Verified Contact */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-10 shrink-0 items-center justify-center border border-white/15 bg-black/40 p-0.5">
                <img
                  src={logoImg}
                  alt="Reliable Fire Services emblem"
                  className="h-full w-full object-contain"
                  width={40}
                  height={44}
                />
              </span>
              <div>
                <span className="block font-display text-base font-bold tracking-tight text-canvas">
                  RELIABLE FIRE SERVICES
                </span>
                <span className="block font-mono text-[11px] tracking-wider text-stone-400 uppercase">
                  Fire Safety Engineering &amp; Compliance
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-300">
              {BUSINESS.aboutDescription}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-stone-600 bg-white/5 px-4 py-2.5 font-mono text-xs font-medium text-canvas transition-colors hover:border-canvas sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Reliable Fire Services, I would like to discuss fire safety requirements.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-stone-600 bg-white/5 px-4 py-2.5 text-xs font-medium text-canvas transition-colors hover:border-canvas sm:w-auto"
              >
                <MessageSquare className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                <span>WhatsApp Desk</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Services Navigation */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Services
            </h2>
            <ul className="mt-3 space-y-1 text-sm sm:mt-4 sm:space-y-2.5">
              <li>
                <Link
                  to="/services/"
                  className="inline-flex min-h-[38px] items-center text-stone-200 transition-colors hover:text-white sm:min-h-0"
                >
                  Services Overview
                </Link>
              </li>
              {SERVICE_DIVISIONS.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.path}
                    className="inline-flex min-h-[38px] items-center text-stone-300 transition-colors hover:text-white sm:min-h-0"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Quick Paths */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Company
            </h2>
            <ul className="mt-3 space-y-1 text-sm sm:mt-4 sm:space-y-2.5">
              <li>
                <Link to="/" className="inline-flex min-h-[38px] items-center text-stone-300 transition-colors hover:text-white sm:min-h-0">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#about" className="inline-flex min-h-[38px] items-center text-stone-300 transition-colors hover:text-white sm:min-h-0">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects/" className="inline-flex min-h-[38px] items-center text-stone-300 transition-colors hover:text-white sm:min-h-0">
                  Projects Gallery
                </Link>
              </li>
              <li>
                <Link to="/#process" className="inline-flex min-h-[38px] items-center text-stone-300 transition-colors hover:text-white sm:min-h-0">
                  Work Process
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="inline-flex min-h-[38px] items-center text-stone-300 transition-colors hover:text-white sm:min-h-0">
                  Request a Quote
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="inline-flex min-h-[38px] items-center font-mono text-xs text-stone-400 transition-colors hover:text-white sm:min-h-0"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-stone-800 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {BUSINESS.copyrightYear} {BUSINESS.name}. All rights reserved.</p>
          <p className="font-mono">
            Direct Phone: <a href={BUSINESS.phoneHref} className="text-stone-200 hover:text-white">{BUSINESS.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

