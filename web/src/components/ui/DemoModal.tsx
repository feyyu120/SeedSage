import { useEffect, useState } from "react";
import { SeedSageMark } from "../../assets/icons/SeedSageLogo";
import Button from "../common/Button";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_PLOTS = [
  {
    id: "highland-loam",
    label: "Highland Loam",
    ph: "6.4",
    moisture: "42%",
    nitrogen: "Optimal",
    phosphorus: "Medium",
    potassium: "High",
    crops: ["Maize", "Wheat", "Teff"],
  },
  {
    id: "valley-clay",
    label: "Valley Clay-Loam",
    ph: "6.8",
    moisture: "51%",
    nitrogen: "High",
    phosphorus: "Optimal",
    potassium: "Medium",
    crops: ["Teff", "Sorghum", "Chickpea"],
  },
  {
    id: "sandy-terrace",
    label: "Sandy Terrace",
    ph: "5.9",
    moisture: "29%",
    nitrogen: "Low",
    phosphorus: "Medium",
    potassium: "Medium",
    crops: ["Millet", "Groundnut", "Haricot Bean"],
  },
];

function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePlot = SAMPLE_PLOTS[selectedIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-border-light bg-background-main p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SeedSageMark className="h-7 w-7" />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-brand-main">
                Offline Field Simulation
              </span>
              <h2
                id="demo-modal-title"
                className="mt-1 text-xl font-bold text-text-primary sm:text-2xl"
              >
                SeedSage Device Demo
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo modal"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-light bg-background-white text-text-secondary transition-colors hover:bg-background-secondary hover:text-text-primary"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="mt-2 text-sm text-text-secondary">
          Select a sample field reading below to preview how the handheld
          SeedSage probe analyzes soil parameters and recommends the top 3 crops
          without an internet connection.
        </p>

        {/* Plot selector */}
        <div className="mt-5 flex flex-wrap gap-2">
          {SAMPLE_PLOTS.map((plot, index) => {
            const active = index === selectedIndex;
            return (
              <button
                key={plot.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-brand-main text-text-white shadow-xs"
                    : "border border-border-light bg-background-white text-text-secondary hover:bg-background-secondary hover:text-text-primary"
                }`}
              >
                {plot.label}
              </button>
            );
          })}
        </div>

        {/* Simulated Device + Soil Telemetry */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* Soil Sensor Telemetry */}
          <div className="rounded-2xl border border-border-light bg-background-white p-4">
            <p className="text-xs font-semibold tracking-wide text-text-muted uppercase">
              Measured Soil Parameters
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-background-secondary p-2.5">
                <dt className="text-xs text-text-secondary">Soil pH</dt>
                <dd className="mt-0.5 text-base font-bold text-text-primary">
                  {activePlot.ph}
                </dd>
              </div>
              <div className="rounded-xl bg-background-secondary p-2.5">
                <dt className="text-xs text-text-secondary">Moisture</dt>
                <dd className="mt-0.5 text-base font-bold text-text-primary">
                  {activePlot.moisture}
                </dd>
              </div>
              <div className="rounded-xl bg-background-secondary p-2.5">
                <dt className="text-xs text-text-secondary">Nitrogen (N)</dt>
                <dd className="mt-0.5 text-sm font-bold text-brand-main">
                  {activePlot.nitrogen}
                </dd>
              </div>
              <div className="rounded-xl bg-background-secondary p-2.5">
                <dt className="text-xs text-text-secondary">Phosphorus / K</dt>
                <dd className="mt-0.5 text-sm font-bold text-text-primary">
                  {activePlot.phosphorus} / {activePlot.potassium}
                </dd>
              </div>
            </dl>
          </div>

          {/* Device Screen Output */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#175B38] to-[#08301B] p-4 text-text-white shadow-lg">
            <div className="rounded-xl border border-primary-800/70 bg-gradient-to-b from-background-white via-background-secondary to-primary-200 p-3.5 text-text-primary">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <SeedSageMark className="h-4 w-4" />
                  <span className="text-xs font-bold">SeedSage</span>
                </div>
                <span className="rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-semibold text-brand-main">
                  Offline AI
                </span>
              </div>
              <p className="mt-2.5 text-xs font-bold text-text-primary">
                Top 3 Crops:
              </p>
              <ol className="mt-1.5 space-y-1.5">
                {activePlot.crops.map((crop, idx) => (
                  <li
                    key={crop}
                    className="flex items-center gap-2 text-xs font-semibold text-text-primary"
                  >
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-text-white">
                      {idx + 1}
                    </span>
                    <span>
                      {idx + 1}. {crop}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-3 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous plot"
                onClick={() =>
                  setSelectedIndex(
                    (prev) =>
                      (prev - 1 + SAMPLE_PLOTS.length) % SAMPLE_PLOTS.length,
                  )
                }
                className="cursor-pointer rounded-lg bg-brand-dark/80 px-3 py-1 text-xs font-semibold text-text-white ring-1 ring-primary-700 hover:bg-primary-800"
              >
                &lt;
              </button>
              <span className="rounded-full bg-brand-dark px-4 py-1 text-xs font-bold ring-1 ring-primary-600">
                OK
              </span>
              <button
                type="button"
                aria-label="Next plot"
                onClick={() =>
                  setSelectedIndex((prev) => (prev + 1) % SAMPLE_PLOTS.length)
                }
                className="cursor-pointer rounded-lg bg-brand-dark/80 px-3 py-1 text-xs font-semibold text-text-white ring-1 ring-primary-700 hover:bg-primary-800"
              >
                &gt;
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-border-light pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button href="#contact" onClick={onClose}>
            Request Field Device
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DemoModal;
