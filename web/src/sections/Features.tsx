import { FeatureIcon } from "../assets/icons/FeatureIcons";
import Container from "../components/common/Container";
import { FEATURES } from "../constants/navigation";

function Features() {
  return (
    <section
      id="features"
      className="relative z-20 -mt-14 scroll-mt-24 sm:-mt-16"
    >
      <Container>
        <div className="rounded-2xl border border-border-light/90 bg-background-white px-5 py-6 shadow-xl shadow-brand-dark/5 sm:rounded-3xl sm:px-7 sm:py-7">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[0.95fr_1.28fr_0.9fr_1.12fr] lg:gap-4">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-3.5 lg:border-r lg:border-border-light/60 lg:pr-4 lg:last:border-r-0 lg:last:pr-0"
              >
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-primary-100 text-brand-dark xl:h-14 xl:w-14">
                  <FeatureIcon name={feature.icon} className="h-6 w-6 xl:h-7 xl:w-7" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[15px] font-bold leading-snug text-text-primary xl:text-base">
                    {feature.title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-snug text-text-secondary sm:text-[13px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Features;
