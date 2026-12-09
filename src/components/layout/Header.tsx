import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../../assets/media/logo/reliable-logo.jpg';
import { BUSINESS } from '../../data/business';
import { SERVICE_DIVISIONS } from '../../data/services';
import { useQuote } from '../../context/QuoteContext';

function normalizePath(path: string): string {
  if (path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function Header() {
  const location = useLocation();
  const currentPath = normalizePath(location.pathname);
  const { requestQuote } = useQuote();

  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  const servicesOpen = hoverOpen || pinnedOpen;

  const dropdownRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const servicesMenuId = useId();
  const mobileDrawerId = useId();

  const activeService = SERVICE_DIVISIONS.find((s) => s.path === currentPath);
  const isServicesSectionActive =
    currentPath === '/services/' || Boolean(activeService);

  // Close menus on route changes
  useEffect(() => {
    setHoverOpen(false);
    setPinnedOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Outside click and Escape handling for desktop Services dropdown
  useEffect(() => {
    if (!servicesOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setHoverOpen(false);
        setPinnedOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setHoverOpen(false);
        setPinnedOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesOpen]);

  // Close mobile menu on Escape, lock background scroll, and auto-close above lg breakpoint
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };

    const mq = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    document.addEventListener('keydown', handleKey);
    mq.addEventListener('change', handleBreakpoint);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
      mq.removeEventListener('change', handleBreakpoint);
    };
  }, [mobileOpen]);

  const handleQuoteClick = () => {
    setMobileOpen(false);
    requestQuote(activeService?.title);
  };

  const handleDropdownArrowNav = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown' && !servicesOpen) {
      event.preventDefault();
      setPinnedOpen(true);
      requestAnimationFrame(() => {
        dropdownRef.current?.querySelector<HTMLAnchorElement>('[data-service-item]')?.focus();
      });
      return;
    }

    const links = Array.from(
      dropdownRef.current?.querySelectorAll<HTMLAnchorElement>('[data-service-item="true"]') ?? [],
    );
    if (!links.length) return;
    const activeIndex = links.indexOf(document.activeElement as HTMLAnchorElement);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = links[(activeIndex + 1) % links.length];
      next?.focus();
    } else if (event.key === 'ArrowUp' && servicesOpen) {
      event.preventDefault();
      const prev = links[(activeIndex - 1 + links.length) % links.length];
      prev?.focus();
    }
  };

  return (
    <header className="site-header sticky top-0 z-50 border-b border-hairline bg-surface">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-2.5 px-4 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand lockup */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-w-0 items-center gap-2.5 py-1 transition-opacity hover:opacity-90 sm:gap-3"
        >
          <span className="flex h-10 w-9 shrink-0 items-center justify-center overflow-hidden border border-charcoal bg-charcoal p-0.5">
            <img
              src={logoImg}
              alt=""
              className="h-full w-full object-contain"
              width={36}
              height={40}
            />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-[15px] font-bold tracking-tight text-charcoal sm:text-lg">
              Reliable Fire Services
            </span>
            <span className="hidden text-xs text-ink-muted sm:block">
              Fire Protection &amp; Compliance
            </span>
          </span>
        </Link>

        {/* Desktop primary navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          <Link
            to="/"
            aria-current={currentPath === '/' ? 'page' : undefined}
            className={`py-2 text-sm font-medium transition-colors ${
              currentPath === '/'
                ? 'text-accent font-semibold'
                : 'text-charcoal hover:text-accent'
            }`}
          >
            Home
          </Link>

          {/* Accessible Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setHoverOpen(true)}
            onMouseLeave={() => setHoverOpen(false)}
            onKeyDown={handleDropdownArrowNav}
          >
            <div className="inline-flex items-center gap-1">
              <Link
                to="/services/"
                aria-current={currentPath === '/services/' ? 'page' : undefined}
                className={`py-2 text-sm font-medium transition-colors ${
                  isServicesSectionActive
                    ? 'text-accent font-semibold'
                    : 'text-charcoal hover:text-accent'
                }`}
              >
                Services
              </Link>
              <button
                ref={toggleBtnRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={servicesMenuId}
                aria-label="Toggle Services submenu"
                onClick={() => {
                  if (pinnedOpen) {
                    setPinnedOpen(false);
                    setHoverOpen(false);
                  } else {
                    setPinnedOpen(true);
                  }
                }}
                className="inline-flex h-8 w-7 items-center justify-center text-ink-secondary transition-colors hover:text-accent cursor-pointer"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180 text-accent' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Dropdown panel */}
            {servicesOpen && (
              <div
                id={servicesMenuId}
                role="region"
                aria-label="Services pages"
                className="nav-dropdown absolute left-0 top-full w-[340px] border border-hairline bg-surface p-2"
              >
                <Link
                  to="/services/"
                  data-service-item="true"
                  className={`flex items-center justify-between border-b border-hairline px-3 py-2.5 text-sm font-semibold transition-colors ${
                    currentPath === '/services/'
                      ? 'bg-accent-tint text-accent'
                      : 'text-charcoal hover:bg-muted'
                  }`}
                >
                  <span>All services</span>
                </Link>

                <ul className="mt-1 space-y-0.5">
                  {SERVICE_DIVISIONS.map((service) => {
                    const active = currentPath === service.path;
                    return (
                      <li key={service.id}>
                        <Link
                          to={service.path}
                          data-service-item="true"
                          aria-current={active ? 'page' : undefined}
                          className={`flex flex-col px-3 py-2 transition-colors ${
                            active
                              ? 'bg-accent-tint text-accent'
                              : 'text-charcoal hover:bg-muted'
                          }`}
                        >
                          <span className="text-sm font-medium">{service.navLabel}</span>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {service.eyebrow}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <Link
            to="/projects/"
            aria-current={currentPath === '/projects/' ? 'page' : undefined}
            className={`py-2 text-sm font-medium transition-colors ${
              currentPath === '/projects/'
                ? 'text-accent font-semibold'
                : 'text-charcoal hover:text-accent'
            }`}
          >
            Projects
          </Link>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 border border-hairline-strong bg-surface px-3.5 py-2 font-mono text-xs font-medium text-charcoal transition-colors hover:border-charcoal"
          >
            <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={handleQuoteClick}
            className="action action-primary header-quote"
          >
            Request a Quote
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-hairline bg-surface text-charcoal transition-colors hover:border-charcoal"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
          </a>
          <button
            type="button"
            ref={mobileToggleRef}
            aria-expanded={mobileOpen}
            aria-controls={mobileDrawerId}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-hairline bg-surface text-charcoal transition-colors hover:border-charcoal cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id={mobileDrawerId}
          className="mobile-drawer-panel overscroll-contain overflow-y-auto border-t border-hairline bg-surface shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-[1280px] px-4 py-5 pb-7 sm:px-6">
            <ul className="divide-y divide-hairline border-y border-hairline">
              <li>
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  aria-current={currentPath === '/' ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between py-3 text-base font-medium ${
                    currentPath === '/' ? 'text-accent font-semibold' : 'text-charcoal'
                  }`}
                >
                  <span>Home</span>
                </Link>
              </li>

              <li>
                <div className="flex min-h-[44px] items-center justify-between py-1.5">
                  <Link
                    to="/services/"
                    onClick={() => setMobileOpen(false)}
                    aria-current={currentPath === '/services/' ? 'page' : undefined}
                    className={`flex min-h-[44px] flex-1 items-center py-1.5 text-base font-medium ${
                      isServicesSectionActive ? 'text-accent font-semibold' : 'text-charcoal'
                    }`}
                  >
                    Services Overview
                  </Link>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-label="Toggle service divisions list"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-ink-secondary cursor-pointer"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {mobileServicesOpen && (
                  <ul className="mb-3 ml-2 space-y-0.5 border-l border-hairline pl-3">
                    {SERVICE_DIVISIONS.map((service) => {
                      const active = currentPath === service.path;
                      return (
                        <li key={service.id}>
                          <Link
                            to={service.path}
                            onClick={() => setMobileOpen(false)}
                            aria-current={active ? 'page' : undefined}
                            className={`flex min-h-[44px] items-center py-2 text-sm ${
                              active
                                ? 'font-semibold text-accent'
                                : 'text-ink-secondary hover:text-charcoal'
                            }`}
                          >
                            {service.navLabel}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>

              <li>
                <Link
                  to="/projects/"
                  onClick={() => setMobileOpen(false)}
                  aria-current={currentPath === '/projects/' ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between py-3 text-base font-medium ${
                    currentPath === '/projects/' ? 'text-accent font-semibold' : 'text-charcoal'
                  }`}
                >
                  <span>Projects</span>
                </Link>
              </li>
            </ul>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[4px] border border-hairline-strong bg-canvas px-4 py-2.5 font-mono text-sm font-medium text-charcoal"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={handleQuoteClick}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-accent px-4 py-2.5 text-sm font-semibold text-canvas hover:bg-accent-hover cursor-pointer"
              >
                Request a Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

