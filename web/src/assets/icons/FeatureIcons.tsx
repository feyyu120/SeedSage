import type { FeatureItem } from "../../types";

interface IconProps {
  className?: string;
}

export function SoilAnalysisIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 25V13"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16 14.5C16 10 12 7 7.5 7.5 7.5 12 10.5 15.5 16 15.5Z"
        fill="currentColor"
      />
      <path
        d="M16 17.5C16 13 20 10 24.5 10.5 24.5 15 21.5 18.5 16 18.5Z"
        fill="currentColor"
      />
      <path
        d="M9.5 25.5c2-1.3 4.2-2 6.5-2s4.5.7 6.5 2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SmartRecommendationsIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4v2.5M7.5 7.5l1.8 1.8M24.5 7.5l-1.8 1.8M4.5 15H7M25 15h2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 8.5a6.5 6.5 0 0 0-4.4 11.3c.7.7 1.2 1.6 1.4 2.7h6c.2-1.1.7-2 1.4-2.7A6.5 6.5 0 0 0 16 8.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 25.5h5M14.3 28h3.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 18v-4.5m0 2.5c0-1.5 1.3-2.5 2.7-2.5M16 15.5c0-1.5-1.3-2.5-2.7-2.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WorksOfflineIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5.5 12.5a15.5 15.5 0 0 1 21 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M9.5 16.8a10 10 0 0 1 13 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M13.5 21a4.2 4.2 0 0 1 5 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="24.8" r="1.6" fill="currentColor" />
      <path
        d="M7 6.5 25 25.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AffordablePortableIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.5 8.5 11 5.5h10l-1.5 3"
        fill="currentColor"
      />
      <path
        d="M11.5 9h9c3.4 3 5.5 7 5.5 11.2 0 3.6-2.4 5.8-6.3 5.8h-7.4C8.4 26 6 23.8 6 20.2 6 16 8.1 12 11.5 9Z"
        fill="currentColor"
      />
      <path
        d="M16 13.5v8.2M18.2 15.3c0-.9-.9-1.5-2.2-1.5s-2.2.6-2.2 1.5c0 1.8 4.4 1.3 4.4 3.3 0 1-.9 1.6-2.2 1.6s-2.3-.6-2.3-1.6"
        stroke="#DCFCE7"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FeatureIcon({
  name,
  className,
}: {
  name: FeatureItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "soil":
      return <SoilAnalysisIcon className={className} />;
    case "recommendations":
      return <SmartRecommendationsIcon className={className} />;
    case "offline":
      return <WorksOfflineIcon className={className} />;
    case "affordable":
      return <AffordablePortableIcon className={className} />;
  }
}

export function ArrowRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayCircleIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="14"
        cy="14"
        r="12.25"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M11.75 9.8 18.5 14l-6.75 4.2V9.8Z"
        fill="currentColor"
      />
    </svg>
  );
}
