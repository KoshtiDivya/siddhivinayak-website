import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../data/assets';
import { NAV_ITEMS } from '../data/siteData';

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsSticky((prev) => {
        if (y > 50) return true;
        if (y < 15) return false;
        return prev;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full lg:fixed lg:left-0 lg:right-0 lg:top-0"
    >
      {/* Top Heading Line: smoothly collapses when scrolled and expands back at top */}
      <div
        aria-hidden={isSticky}
        className={`grid bg-[#1d6e6a] text-white transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isSticky
            ? 'pointer-events-none grid-rows-[0fr] opacity-0'
            : 'grid-rows-[1fr] opacity-100'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:h-10 lg:px-8 lg:py-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href="tel:+919824548916"
                tabIndex={isSticky ? -1 : 0}
                className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium tracking-wide text-white transition-opacity hover:opacity-85 sm:text-sm"
              >
                <img
                  src={ASSETS.phoneAlt}
                  alt=""
                  aria-hidden="true"
                  className="size-3.5 shrink-0 sm:size-4"
                />
                <span>+91 98245 48916</span>
              </a>

              <a
                href="mailto:info@siddhivinayakind80.com"
                tabIndex={isSticky ? -1 : 0}
                className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium tracking-wide text-white transition-opacity hover:opacity-85 sm:text-sm"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-3.5 shrink-0 sm:size-4"
                >
                  <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11A2.5 2.5 0 0 1 19.5 20h-15A2.5 2.5 0 0 1 2 17.5v-11Zm2.3-.5L12 11.4 19.7 6H4.3Zm15.7 2.04-7.42 5.2a1 1 0 0 1-1.16 0L4 8.04V17.5c0 .28.22.5.5.5h15a.5.5 0 0 0 .5-.5V8.04Z" />
                </svg>
                <span>info@siddhivinayakind80.com</span>
              </a>
            </div>

            <div className="flex items-center gap-4">
              {ASSETS.socialTop.map((item) => (
                <a
                  key={item.label}
                  href="#contact"
                  aria-label={item.label}
                  tabIndex={isSticky ? -1 : 0}
                  className="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110"
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="size-3.5 object-contain sm:size-4"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`w-full transition-all duration-300 ease-in-out ${
          isSticky
            ? 'bg-white/95 shadow-lg backdrop-blur-md'
            : 'bg-white/75 shadow-[0px_8.5px_5.7px_0px_rgba(0,0,0,0.25)]'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 ease-in-out sm:px-6 lg:px-8 ${
            isSticky ? 'h-16' : 'h-16 lg:h-20'
          }`}
        >
          <a
            href="#home"
            onClick={handleLinkClick}
            className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6e6a]"
          >
            <img
              src={ASSETS.logo}
              alt="Shiddhivinayak Enterprise — Quality Beyond Expectation"
              fetchPriority="high"
              decoding="sync"
              className={`w-auto object-contain transition-all duration-300 ease-in-out ${
                isSticky ? 'h-11' : 'h-12 lg:h-14'
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-4 lg:flex xl:gap-6">
            {NAV_ITEMS.map((item) => {
              const isOpen = openDropdown === item.label;
              return (
                <li
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
                >
                  {item.hasDropdown ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                        className="relative inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap py-1 text-[12px] font-bold tracking-wide text-black transition-colors duration-300 ease-out after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#1d6e6a] after:transition-transform after:duration-300 after:ease-out hover:text-[#1d6e6a] hover:after:scale-x-100 xl:text-[13px]"
                      >
                        <span>{item.label}</span>
                        <img
                          src={ASSETS.plusIcon}
                          alt=""
                          aria-hidden="true"
                          className={`size-3 shrink-0 object-contain transition-transform duration-300 ease-out xl:size-3.5 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="absolute left-0 top-full pt-3">
                          <ul className="min-w-[220px] rounded-md border border-[#d2d6e7] bg-white py-1.5 shadow-xl">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <a
                                  href={child.href}
                                  onClick={handleLinkClick}
                                  className="block whitespace-nowrap px-4 py-2 text-[13px] font-medium text-[#121212] transition-all duration-200 ease-out hover:bg-[#1d6e6a] hover:pl-5 hover:text-white"
                                >
                                  {child.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      onClick={handleLinkClick}
                      className="relative inline-block whitespace-nowrap py-1 text-[12px] font-bold tracking-wide text-black transition-colors duration-300 ease-out after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#1d6e6a] after:transition-transform after:duration-300 after:ease-out hover:text-[#1d6e6a] hover:after:scale-x-100 xl:text-[13px]"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile/Tablet Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-[#d2d6e7] bg-white text-[#121212] transition-colors hover:border-[#1d6e6a] hover:text-[#1d6e6a] lg:hidden"
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile/Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="max-h-[calc(100vh-80px)] overflow-y-auto border-t border-[#d2d6e7] bg-white px-4 py-3 shadow-lg lg:hidden">
            <ul className="mx-auto flex max-w-7xl flex-col gap-0.5">
              {NAV_ITEMS.map((item) => {
                const expanded = mobileExpanded === item.label;
                return (
                  <li key={item.label} className="border-b border-gray-100 last:border-none">
                    {item.hasDropdown ? (
                      <div>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setMobileExpanded(expanded ? null : item.label)}
                          className="flex w-full items-center justify-between py-2.5 text-left text-sm font-bold text-[#121212]"
                        >
                          <span>{item.label}</span>
                          <img
                            src={ASSETS.plusIcon}
                            alt=""
                            aria-hidden="true"
                            className={`size-3.5 transition-transform duration-200 ${expanded ? 'rotate-45' : ''}`}
                          />
                        </button>
                        {expanded && (
                          <ul className="mb-2 ml-3 flex flex-col gap-1 border-l-2 border-[#1d6e6a] pl-3">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <a
                                  href={child.href}
                                  onClick={handleLinkClick}
                                  className="block py-1.5 text-sm font-medium text-gray-700 hover:text-[#1d6e6a]"
                                >
                                  {child.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        onClick={handleLinkClick}
                        className="block py-2.5 text-sm font-bold text-[#121212] hover:text-[#1d6e6a]"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
