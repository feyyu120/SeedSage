import { useState } from "react";
import { ArrowRightIcon } from "../../assets/icons/FeatureIcons";
import { SeedSageMark } from "../../assets/icons/SeedSageLogo";
import { FOOTER_COLUMNS } from "../../constants/navigation";
import Container from "../common/Container";

function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="bg-brand-dark text-text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand & About */}
          <div id="about" className="scroll-mt-24 lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-text-white"
              aria-label="SeedSage home"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background-white p-1.5 shadow-sm">
                <SeedSageMark className="h-full w-full" />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                SeedSage
              </span>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-100/85">
              SeedSage empowers farmers with affordable, portable soil analysis
              and intelligent crop recommendations — engineered to work reliably
              in the field with zero internet connection.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Offline-First AI", "Instant Soil Metrics", "Field Rugged"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-primary-700/80 bg-primary-900/70 px-3 py-1 text-xs font-medium text-primary-200"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading} className="lg:col-span-2">
              <h3 className="text-xs font-bold tracking-wider text-brand-accent uppercase">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-100/80 transition-colors hover:text-text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact & Field Demo Request */}
          <div id="contact" className="scroll-mt-24 lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-brand-accent uppercase">
              Contact
            </h3>
            <div className="mt-4 space-y-2 text-sm text-primary-100/85">
              <p>
                Email:{" "}
                <a
                  href="mailto:hello@seedsage.ag"
                  className="font-medium text-text-white underline decoration-brand-light/60 underline-offset-4 hover:decoration-brand-accent"
                >
                  hello@seedsage.ag
                </a>
              </p>
              <p className="text-primary-200/80">
                Field support for cooperatives, agronomists, and smallholder
                growers.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-5">
              <label htmlFor="footer-email" className="sr-only">
                Request SeedSage updates or demo
              </label>
              <div className="flex items-center gap-2 rounded-full border border-primary-700 bg-primary-900/70 p-1 pl-4 focus-within:border-brand-accent">
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent text-sm text-text-white placeholder:text-primary-200/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-brand-light px-4 py-2 text-xs font-bold text-brand-dark transition-colors hover:bg-brand-accent"
                >
                  <span>Connect</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
              {submitted && (
                <p
                  role="status"
                  className="mt-2 text-xs font-medium text-brand-accent"
                >
                  Thanks! Our agri-tech team will reach out shortly.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-800/80 pt-6 text-xs text-primary-200/75 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} SeedSage. Understand Your Soil.
            Grow Smarter.
          </p>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-text-white">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-text-white">
              How It Works
            </a>
            <a href="#home" className="hover:text-text-white">
              Back to top
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
