// Small generic line icons for buttons. Decorative: the button text carries the meaning.
const P = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;
export const MailIcon = () => <svg {...P}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>;
export const CopyIcon = () => <svg {...P}><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" /><path d="M15.5 8.5V6.5A2 2 0 0 0 13.5 4.5h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" /></svg>;
export const CheckIcon = () => <svg {...P}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
export const ProfileIcon = () => <svg {...P}><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><circle cx="12" cy="10" r="3" /><path d="M7 17.5c1-2.4 2.8-3.5 5-3.5s4 1.1 5 3.5" /></svg>;
export const CodeIcon = () => <svg {...P}><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" /></svg>;
export const ArrowIcon = () => <svg {...P} className="arr"><path d="M8 16 16 8M9.5 8H16v6.5" /></svg>;
