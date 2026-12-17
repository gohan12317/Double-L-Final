import Link from "next/link";

const socials = [
  {
    label: "Facebook",
    href: "https://facebook.com/doublelbuilders",
    hover: "hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.4 3 11 4.4 11 6.6v1.9H9v2.8h2V21h3.5v-9.7h2.3l.4-2.8h-2.7Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/doublelbuilders",
    hover: "hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current">
        <rect x="4" y="4" width="16" height="16" rx="4" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.5" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-4 py-8 md:py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr] md:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-black text-white">
              DL
            </div>
            <div>
              <p className="text-sm font-black tracking-[0.2em]">DOUBLE L</p>
              <p className="text-[9px] uppercase tracking-[0.32em] text-stone-400">Builders Inc.</p>
            </div>
          </div>

          <p className="max-w-sm text-sm leading-6 text-stone-300">
            Building quality homes, commercial spaces, and lasting value across Cebu with integrity,
            craftsmanship, and trusted expertise.
          </p>

          <div className="mt-5 flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-stone-300 transition ${social.hover}`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-stone-300">
            Company
          </p>
          <ul className="space-y-3 text-sm text-stone-300">
            <li>
              <Link href="/" className="transition hover:text-white">Home</Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-white">About</Link>
            </li>
            <li>
              <Link href="/projects" className="transition hover:text-white">Projects</Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-white">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-stone-300">
            Services
          </p>
          <ul className="space-y-3 text-sm text-stone-300">
            <li>Construction</li>
            <li>Property Sales</li>
            <li>Real Estate</li>
            <li>Property Management</li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-stone-300">
            Contact
          </p>
          <ul className="space-y-3 text-sm text-stone-300">
            <li>Cebu, Philippines</li>
            <li>hello@doublelbuilders.com</li>
            <li>+63 918 488 8881</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-3 px-4 py-5 text-xs uppercase tracking-[0.2em] text-stone-400 md:flex-row md:px-8">
          <p>© 2026 Double L Builders Inc.</p>
          <p>Built to last.</p>
        </div>
      </div>
    </footer>
  );
}
