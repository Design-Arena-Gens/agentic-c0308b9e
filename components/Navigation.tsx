import Link from 'next/link';

const navLinks = [
  { href: '#features', label: 'امکانات' },
  { href: '#how-it-works', label: 'چطور کار می‌کند' },
  { href: '#testimonials', label: 'تجربه مشتریان' },
  { href: '#pricing', label: 'قیمت‌گذاری' },
  { href: '#faq', label: 'پرسش‌های متداول' },
];

export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-slate-900/50 border-b border-white/10">
      <div className="section-container flex items-center justify-between py-4">
        <Link href="#" className="flex items-center gap-3 text-xl font-display font-semibold">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            App
          </span>
          <span>Appify</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 lg:flex">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="rounded-full border border-primary/60 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary/20"
          >
            نصب نسخه PWA
          </a>
          <a
            href="#pricing"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-primary/80 md:inline-flex"
          >
            دریافت دمو
          </a>
        </div>
      </div>
    </header>
  );
}
