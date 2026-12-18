import { ArrowRightIcon, PlayCircleIcon } from "../assets/icons/FeatureIcons";
import Button from "../components/common/Button";
import Container from "../components/common/Container";

interface HeroProps {
  onWatchDemo: () => void;
}

function Hero({ onWatchDemo }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background-main pt-12 pb-24 sm:pt-16 sm:pb-28 lg:min-h-[540px] lg:pt-20 lg:pb-36"
    >
      {/* Desktop right-aligned photorealistic background image with seamless soft-left and bottom fade */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-full lg:block lg:w-[82%] xl:w-[78%]"
        aria-hidden="true"
      >
        <img
          src="/images/hero-device.jpg"
          alt=""
          className="h-full w-full object-cover object-[right_12%]"
        />
        {/* Smooth blend into left text area */}
        <div className="absolute inset-0 bg-gradient-to-r from-background-main via-background-main/95 via-36% to-transparent" />
        {/* Smooth top and bottom edges so image melts seamlessly into background-main */}
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-background-white/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background-main via-background-main/70 to-transparent" />
      </div>

      {/* Subtle organic pale green decorative leaf curve on far left edge */}
      <svg
        viewBox="0 0 180 420"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 h-full w-24 text-background-green/90 sm:w-32"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0h95C52 98 118 228 135 320c10 54-24 85-135 100V0Z"
          fill="currentColor"
        />
      </svg>

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="relative max-w-xl lg:col-span-6">
            {/* Three small green accent rays above headline */}
            <svg
              viewBox="0 0 36 28"
              fill="none"
              className="mb-1 -ml-3 h-6 w-8 text-primary-600"
              aria-hidden="true"
            >
              <path
                d="M7 18 3 13M16 12 14 4M26 14l5-6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            <h1 className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] xl:text-[3.65rem]">
              Understand Your Soil.
              <span className="mt-1 block bg-gradient-to-r from-brand-main via-primary-600 to-brand-light bg-clip-text text-transparent">
                Grow Smarter.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-text-secondary sm:text-lg">
              SeedSage brings soil analysis and intelligent crop recommendations
              directly to farmers.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button
                href="#features"
                className="px-7 py-3.5 text-sm sm:text-base"
              >
                <span>Discover SeedSage</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Button>

              <button
                type="button"
                onClick={onWatchDemo}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full py-2 pr-3 text-sm font-semibold text-text-primary transition-colors hover:text-brand-main focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-main sm:text-base"
              >
                <PlayCircleIcon className="h-8 w-8 text-text-primary transition-transform duration-200 group-hover:scale-105 group-hover:text-brand-main" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Visual Card */}
          <div className="lg:hidden">
            <div className="overflow-hidden rounded-3xl border border-border-light bg-background-white shadow-lg">
              <img
                src="/images/hero-device.jpg"
                alt="SeedSage handheld soil analysis device and probe in farmland soil showing Top 3 Crops: Maize, Wheat, and Teff"
                className="aspect-[16/10] w-full object-cover object-right"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
