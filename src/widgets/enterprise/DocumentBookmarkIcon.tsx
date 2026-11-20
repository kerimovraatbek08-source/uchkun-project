type IconProps = { className?: string };

export function DocumentBookmarkIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 34 34" fill="none" className={className}>
      <path d="M25.5 9.5v17.25a2 2 0 0 1-2 2H10.75" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.5 5.25h10.7l6.3 6.3v11.7a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2v-16a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M19.2 5.25v6.3h6.3M11 16.25h8.5M11 20.25h8.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
