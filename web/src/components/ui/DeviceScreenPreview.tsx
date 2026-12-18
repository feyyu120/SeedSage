import { SeedSageMark } from "../../assets/icons/SeedSageLogo";

function DeviceScreenPreview() {
  const crops = [
    { rank: 1, name: "Maize" },
    { rank: 2, name: "Wheat" },
    { rank: 3, name: "Teff" },
  ];

  return (
    <div
      className="relative h-28 w-36 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#175B38] to-[#0E3F26] p-2 pb-0 shadow-md ring-1 ring-brand-dark/20"
      aria-label="SeedSage handheld screen showing top 3 crop recommendations"
    >
      {/* Side button details */}
      <span className="absolute top-6 -left-0.5 h-3 w-1 rounded-r bg-brand-dark" />
      <span className="absolute top-12 -right-0.5 h-5 w-1 rounded-l bg-brand-dark" />

      {/* Screen */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-t-xl border-2 border-[#082B19] bg-gradient-to-b from-background-white via-background-secondary to-primary-200 px-2.5 pt-1.5">
        <div className="flex items-center justify-center gap-1">
          <SeedSageMark className="h-3.5 w-3.5" />
          <span className="text-[10px] font-bold tracking-tight text-text-primary">
            SeedSage
          </span>
        </div>

        <p className="mt-1 text-[9px] font-bold leading-none text-text-primary">
          Top 3 Crops:
        </p>

        <ul className="relative z-10 mt-1 space-y-1">
          {crops.map((crop) => (
            <li
              key={crop.rank}
              className="flex items-center gap-1.5 text-[9.5px] font-semibold leading-none text-text-primary"
            >
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary-600 text-[8px] font-bold text-text-white">
                {crop.rank}
              </span>
              <span>
                {crop.rank}. {crop.name}
              </span>
            </li>
          ))}
        </ul>

        {/* Mini green hill graphic at bottom of screen */}
        <svg
          viewBox="0 0 120 24"
          fill="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-4 w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 15C28 6 58 20 92 9c12-4 21-3 28 0v15H0V15Z"
            fill="#84CC16"
            fillOpacity="0.45"
          />
          <path
            d="M0 18C32 9 68 22 120 11v13H0v-6Z"
            fill="#15803D"
            fillOpacity="0.85"
          />
        </svg>
      </div>
    </div>
  );
}

export default DeviceScreenPreview;
