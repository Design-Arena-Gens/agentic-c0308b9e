import { ArrowDownRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-32 pt-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [background-size:24px_24px] opacity-30" />
      <div className="section-container relative flex flex-col items-center text-center">
        <span className="badge">Appify</span>
        <h1 className="mt-6 text-4xl font-display font-semibold leading-tight text-white md:text-6xl">
          وب‌سایت خود را در چند دقیقه
          <span className="block bg-gradient-to-l from-primary to-secondary bg-clip-text text-transparent">
            به اپلیکیشن نصب‌پذیر تبدیل کنید
          </span>
        </h1>
        <p className="section-subtitle mt-6 text-slate-300">
          بدون نیاز به کدنویسی دوباره، نسخه موبایل و دسکتاپ وب‌سایت‌تان را به یک اپلیکیشن بومی و PWA تبدیل کنید. تجربه‌ای که با سرعت بالا، کش آفلاین و پوش‌نوتیفیکیشن کاربران را عاشق محصول‌تان می‌کند.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 md:flex-row">
          <a href="#cta" className="cta-button">
            <span>تبدیل سایت به اپ</span>
            <ArrowDownRight className="h-5 w-5" />
          </a>
          <a
            href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/40"
          >
            <Play className="h-4 w-4" />
            مشاهده دموی محصول
          </a>
        </div>
        <div className="mt-16 w-full max-w-4xl rounded-3xl border border-white/10 bg-slate-900/60 p-1 shadow-2xl">
          <div className="rounded-[calc(theme(borderRadius.3xl)-4px)] bg-black p-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col items-start gap-4 text-right">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Progressive App</span>
                <h2 className="text-3xl font-display font-semibold text-white">ظاهر کاملا شبیه اپ بومی</h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Appify ساختار صفحات شما را تشخیص می‌دهد، و مسیرهای وب را به صفحه‌های native تبدیل می‌کند. عملکرد سریع، gestureهای موبایل و پورهالتی نصب آفلاین همه در اختیار شما است.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span>Push Notification</span>
                  <span>Offline-first</span>
                  <span>Deep Linking</span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full max-w-xs rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-glow">
                  <div className="mx-auto h-[520px] w-[250px] rounded-[2rem] border border-white/10 bg-slate-900/80 p-4">
                    <div className="mx-auto h-full w-full rounded-[1.6rem] bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6 text-left" dir="ltr">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>09:41</span>
                        <span>LTE • 100%</span>
                      </div>
                      <div className="mt-8 space-y-6">
                        <div>
                          <p className="text-[0.7rem] uppercase tracking-wider text-primary">Appify PWA</p>
                          <h3 className="mt-1 text-2xl font-display text-white">Install ready</h3>
                          <p className="mt-2 text-xs text-slate-300">
                            Your site is ready to launch as a full mobile experience with offline caching.
                          </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <p className="text-xs text-slate-200">Live Preview</p>
                          <p className="mt-2 text-lg font-semibold text-white">app.appify.dev</p>
                          <button className="mt-4 w-full rounded-full bg-primary px-4 py-2 text-xs font-bold text-white">
                            Install App
                          </button>
                        </div>
                        <div className="space-y-3 text-xs text-slate-400">
                          <div className="flex items-center justify-between">
                            <span>Cold start</span>
                            <span className="text-primary">1.2s</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Bundle size</span>
                            <span className="text-primary">-43%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Time to publish</span>
                            <span className="text-primary">7 min</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
