import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Globe, Mail, Menu, Phone, X } from "lucide-react";

export const PHONE = "416-625-3481";
export const PHONE_HREF = "tel:+14166253481";
export const EMAIL = "support@bizvault.ca";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/for-franchisors", label: "For Franchisors" },
  { to: "/find-a-business", label: "Find a Business" },
  { to: "/about-us", label: "About Us" },
  { to: "/contact-us", label: "Contact Us" },
] as const;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`font-serif text-2xl font-bold tracking-tight ${light ? "text-navy-muted" : "text-navy"}`}
    >
      BIZ V<span className="relative">A<span className="absolute -bottom-0.5 left-1/2 h-0.5 w-3 -translate-x-1/2 bg-gold" /></span>ULT
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto hidden max-w-7xl justify-end gap-6 px-6 pt-2 text-xs text-muted-foreground md:flex">
        <a href={PHONE_HREF} className="inline-flex items-center gap-1.5 hover:text-foreground">
          <Phone className="size-3 text-gold" /> {PHONE}
        </a>
        <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
          <Mail className="size-3 text-gold" /> {EMAIL}
        </a>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" aria-label="Biz Vault home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-9 text-sm lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground transition-colors hover:text-gold"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact-us"
          className="hidden bg-navy px-5 py-2.5 text-xs font-semibold tracking-wider text-navy-foreground uppercase transition-opacity hover:opacity-90 lg:inline-block"
        >
          Contact Us
        </Link>
        <button
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-sm">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-6 font-serif text-xl">Biz Vault Inc.</p>
          <p className="mt-3 max-w-xs text-sm text-gold">
            Your Partner in Franchise Development, Business Ownership &amp; Strategic Growth.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.15em] text-navy-muted uppercase">
            <span className="size-1.5 rounded-full bg-gold" /> Across Canada
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-gold uppercase">Navigation</p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-gold uppercase">Direct Enquiries</p>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-xs text-navy-muted uppercase">Phone</dt>
              <dd className="mt-1 flex items-center gap-2"><Phone className="size-3.5 text-gold" /><a href={PHONE_HREF}>{PHONE}</a></dd>
            </div>
            <div>
              <dt className="text-xs text-navy-muted uppercase">Email</dt>
              <dd className="mt-1 flex items-center gap-2"><Mail className="size-3.5 text-gold" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
            </div>
            <div>
              <dt className="text-xs text-navy-muted uppercase">Website</dt>
              <dd className="mt-1 flex items-center gap-2"><Globe className="size-3.5 text-gold" />www.bizvault.ca</dd>
            </div>
          </dl>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-gold uppercase">Governance</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>Privacy Policy</li>
            <li>Disclaimer</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 border-t border-navy-foreground/10 px-6 py-6 text-xs text-navy-muted sm:flex-row">
        <p>© 2026 Biz Vault Inc. All rights reserved.</p>
        <p>Privacy Policy &nbsp;|&nbsp; Disclaimer</p>
      </div>
    </footer>
  );
}

export function FramedImage({ src, alt, priority = false, className = "" }: { src: string; alt: string; priority?: boolean; className?: string }) {
  return (
    <div className={`relative pr-3 pb-3 ${className}`}>
      <div className="absolute inset-0 top-3 left-3 border border-gold" aria-hidden />
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="relative aspect-[4/3] w-full object-cover"
      />
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "" : ""}`}>{children}</p>;
}

export function PrimaryButton({ to, hash, children }: { to: "/contact-us" | "/for-franchisors" | "/find-a-business"; hash?: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-xs font-semibold tracking-wider text-navy-foreground uppercase transition-opacity hover:opacity-90"
    >
      {children}
    </Link>
  );
}

export function OutlineButton({ to, children }: { to: "/contact-us" | "/for-franchisors" | "/find-a-business"; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 border border-gold px-5 py-3 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:bg-gold-soft"
    >
      {children}
    </Link>
  );
}

export function CtaBand({ title, text, to, hash, label }: { title: string; text: string; to: "/contact-us"; hash: string; label: string }) {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
        <div>
          <h2 className="text-4xl md:text-5xl">{title}</h2>
          <p className="mt-3 text-navy-muted">{text}</p>
        </div>
        <Link
          to={to}
          hash={hash}
          className="bg-gold px-6 py-3.5 text-xs font-semibold tracking-wider text-navy uppercase transition-opacity hover:opacity-90"
        >
          {label}
        </Link>
      </div>
    </section>
  );
}

export function NumberedList({ items }: { items: { title: string; text?: string }[] }) {
  return (
    <div className="grid gap-px border-t border-border md:grid-cols-2">
      {items.map((it, i) => (
        <div key={it.title} className="border-b border-border py-8 md:pr-10">
          <span className="font-serif text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-2xl font-semibold">{it.title}</h3>
          {it.text && <p className="mt-2 text-muted-foreground">{it.text}</p>}
        </div>
      ))}
    </div>
  );
}

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
