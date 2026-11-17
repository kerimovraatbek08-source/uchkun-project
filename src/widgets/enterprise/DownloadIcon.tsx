type IconProps = { className?: string };

export function DownloadIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" fill="none" className={className}>
      <path d="M14 3.5v14m0 0 5.25-5.25M14 17.5l-5.25-5.25M5.25 22.75h17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
