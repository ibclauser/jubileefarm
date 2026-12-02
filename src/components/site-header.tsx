import Link from "next/link";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#about", label: "About" },
  { href: "#growing", label: "Growing" },
  { href: "#visit", label: "Visit" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
        <Link
          href="/"
          className="font-heading text-lg font-semibold tracking-tight text-skywash"
        >
          Jubilee Farm
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-skywash/80 transition-colors hover:text-skywash"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Button
          render={<a href="#visit" />}
          nativeButton={false}
          variant="outline"
          size="sm"
          className="border-skywash/30 bg-transparent text-skywash hover:bg-skywash/10 hover:text-skywash"
        >
          Get in touch
        </Button>
      </div>
    </header>
  );
}
