import { useState } from "react";
import { ArrowRightIcon } from "../../assets/icons/FeatureIcons";
import { SeedSageMark } from "../../assets/icons/SeedSageLogo";
import { NAV_ITEMS } from "../../constants/navigation";
import Button from "../common/Button";
import Container from "../common/Container";

function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-light/70 bg-background-white/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-6">
        {/* Brand */}
        <a
          href="#home"
          onClick={() => handleNavClick("#home")}
          className="inline-flex items-center gap-2.5 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-main"
          aria-label="SeedSage home"
        >
          <SeedSageMark className="h-9 w-9" />
          <span className="text-xl font-extrabold tracking-tight text-text-primary">
            SeedSage
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`relative py-1 text-sm font-medium transition-colors ${
                      isActive
                        ? "font-semibold text-brand-main after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-brand-main"
                        : "text-text-secondary hover:text-brand-main"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Button href="#how-it-works" className="hidden sm:inline-flex">
            <span>Get Started</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border-light bg-background-white text-text-primary transition-colors hover:bg-background-secondary md:hidden"
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border-light bg-background-white md:hidden">
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-background-green font-semibold text-brand-main"
                          : "text-text-secondary hover:bg-background-secondary hover:text-text-primary"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 pt-3 border-t border-border-light sm:hidden">
              <Button
                href="#how-it-works"
                onClick={() => handleNavClick("#how-it-works")}
                className="w-full"
              >
                <span>Get Started</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

export default Navbar;
