import Link from 'next/link';

const footerLinks = {
  product: [
    { label: 'ویژگی‌ها', href: '#features' },
    { label: 'قیمت‌گذاری', href: '#pricing' },
    { label: 'مستندات', href: '/docs' },
  ],
  company: [
    { label: 'درباره ما', href: '/about' },
    { label: 'فرصت‌های شغلی', href: '/careers' },
    { label: 'تماس با ما', href: '/contact' },
  ],
  legal: [
    { label: 'قوانین استفاده', href: '/terms' },
    { label: 'حریم خصوصی', href: '/privacy' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-12 text-right">
      <div className="section-container grid gap-10 md:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xl font-display font-semibold text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/20 text-primary">
              App
            </span>
            Appify
          </div>
          <p className="text-sm text-slate-400">
            راهکار یکپارچه برای تبدیل وب‌سایت به اپلیکیشن موبایل و PWA بدون نیاز به کدنویسی دوباره.
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white">محصول</h4>
          <nav className="space-y-2 text-sm text-slate-400">
            {footerLinks.product.map((item) => (
              <Link key={item.label} href={item.href} className="block transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white">شرکت</h4>
          <nav className="space-y-2 text-sm text-slate-400">
            {footerLinks.company.map((item) => (
              <Link key={item.label} href={item.href} className="block transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white">قوانین</h4>
          <nav className="space-y-2 text-sm text-slate-400">
            {footerLinks.legal.map((item) => (
              <Link key={item.label} href={item.href} className="block transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="section-container mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} Appify. تمامی حقوق محفوظ است.</p>
        <div className="flex items-center gap-4">
          <a href="mailto:hello@appify.dev" className="hover:text-white">
            hello@appify.dev
          </a>
          <a href="https://t.me/appify" className="hover:text-white">
            تلگرام پشتیبانی
          </a>
        </div>
      </div>
    </footer>
  );
}
