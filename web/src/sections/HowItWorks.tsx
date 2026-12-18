import { Fragment } from "react";
import { ArrowRightIcon } from "../assets/icons/FeatureIcons";
import Container from "../components/common/Container";
import DeviceScreenPreview from "../components/ui/DeviceScreenPreview";
import { HOW_IT_WORKS_STEPS } from "../constants/navigation";

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 overflow-hidden bg-background-main pt-14 pb-20 sm:pt-16 sm:pb-24"
    >
      {/* Subtle organic pale curve on bottom-right matching mockup */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 h-44 w-72 text-background-green/80 sm:h-52 sm:w-96"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M360 220H0c45-70 115-102 185-96 65 5 110-48 175-124v220Z"
          fill="currentColor"
        />
      </svg>

      <Container className="relative z-10">
        {/* Centered Heading with Flanking Lines */}
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <span
            className="h-px w-14 bg-primary-500/45 sm:w-28"
            aria-hidden="true"
          />
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
            How It Works
          </h2>
          <span
            className="h-px w-14 bg-primary-500/45 sm:w-28"
            aria-hidden="true"
          />
        </div>

        {/* 3 Horizontal Steps */}
        <ol className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center lg:gap-4">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <Fragment key={step.number}>
              <li className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
                {step.type === "device" ? (
                  <DeviceScreenPreview />
                ) : (
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="h-28 w-36 shrink-0 rounded-2xl object-cover shadow-md ring-1 ring-border-light"
                  />
                )}

                <div className="min-w-0">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-text-white shadow-xs">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-[210px] text-sm leading-snug text-text-secondary">
                    {step.description}
                  </p>
                </div>
              </li>

              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <li
                  aria-hidden="true"
                  className="hidden items-center justify-center px-1 text-brand-main lg:flex"
                >
                  <ArrowRightIcon className="h-6 w-6" />
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </Container>

      {/* Bottom Layered Organic Green Wave Transition into Footer */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          className="h-12 w-full sm:h-16"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 44c190-26 360 22 570 12 220-10 380-46 580-30 130 11 215 32 290 20v44H0V44Z"
            fill="#84CC16"
            fillOpacity="0.4"
          />
          <path
            d="M0 54c240-34 450 28 720 6 240-20 460-24 720 12v18H0V54Z"
            fill="#15803D"
          />
          <path
            d="M0 68c290-24 520 18 820 4 240-11 430-6 620 14v4H0V68Z"
            fill="#064E2B"
          />
        </svg>
      </div>
    </section>
  );
}

export default HowItWorks;
