type IconProps = { className?: string };

export function GlobeIcon({ className }: IconProps) {
  return <svg aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" fill="none" className={className}><circle cx="27" cy="27" r="19.5" stroke="currentColor" strokeWidth="3" /><path d="M7.5 27h39M27 7.5c5.1 5.33 7.65 11.83 7.65 19.5S32.1 41.17 27 46.5C21.9 41.17 19.35 34.67 19.35 27S21.9 12.83 27 7.5Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function HandshakeIcon({ className }: IconProps) {
  return <svg aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" fill="none" className={className}><path d="m8 23.5 8-8 7 4.5 6-4.5 8 8-6.5 6.5m-16-6 10 10.25c1.25 1.25 3.25 1.25 4.5 0 .9-.9 1.13-2.22.68-3.33.94.08 1.9-.24 2.63-.97 1.25-1.25 1.25-3.25 0-4.5l-7.25-7.25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="m14.5 28.5 9 9c1.25 1.25 3.25 1.25 4.5 0 .59-.59.88-1.36.86-2.13M11 32l7.13 7.13c1.25 1.25 3.25 1.25 4.5 0 .48-.48.76-1.08.84-1.7M7.5 35.5l5.5 5.5c1.25 1.25 3.25 1.25 4.5 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function ShieldCheckIcon({ className }: IconProps) {
  return <svg aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" fill="none" className={className}><path d="M27 6.5 43.5 12v11.25c0 10.15-6.4 18.45-16.5 23.75C16.9 41.7 10.5 33.4 10.5 23.25V12L27 6.5Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" /><path d="m19.25 26.5 5 5 10-10" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
