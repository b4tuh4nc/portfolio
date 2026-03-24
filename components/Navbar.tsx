import Link from "next/link";

type Props = {
  brandName: string;
};

const links = [
  { href: "#hero", label: "HOME" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#exp", label: "EXP" },
  { href: "#contact", label: "CONTACT" },
];

export function Navbar({ brandName }: Props) {
  return (
    <nav className="fixed top-0 z-50 w-full glass-nav shadow-nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <Link
          href="#hero"
          className="font-headline text-xl font-black uppercase tracking-[-0.04em] text-primary"
        >
          {brandName}
        </Link>
        <div className="hidden items-center gap-8 font-headline text-sm font-bold uppercase tracking-tighter md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-b-2 border-transparent pb-1 text-on-background/60 transition-colors hover:text-on-background"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4 text-primary">
          <span className="material-symbols-outlined text-2xl" aria-hidden>
            language
          </span>
        </div>
      </div>
    </nav>
  );
}
