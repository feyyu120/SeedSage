interface SeedSageLogoProps {
  className?: string;
}

export function SeedSageMark({ className = "h-8 w-8" }: SeedSageLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M31 46C22 44 13 36 10 22c10 1 18 7 21 16 1 3 0 6 0 8Z"
        fill="#84CC16"
      />
      <path
        d="M15 27c4.5 5 9.5 10.5 14 16"
        stroke="#F8FAF6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M33 46c9-2 18-10 21-24-10 1-18 7-21 16-1 3 0 6 0 8Z"
        fill="#064E2B"
      />
      <path
        d="M49 27c-4.5 5-9.5 10.5-14 16"
        stroke="#F8FAF6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 48c-6.5-8.5-7.5-21.5 1.5-34 8 11.5 7 24.5-1.5 34Z"
        fill="#15803D"
      />
      <path
        d="M33 21c-.5 8-.8 16.5-1 24.5"
        stroke="#F8FAF6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
