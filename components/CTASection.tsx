import { ArrowLeft, Download, Smartphone } from 'lucide-react';

export default function CTASection() {
  return (
    <section id="cta" className="py-24">
      <div className="section-container">
        <div className="gradient-border" data-glow="true">
          <div className="grid gap-10 rounded-[1.5rem] border border-primary/40 bg-primary/10 p-10 text-right md:grid-cols-[1.3fr_1fr]">
            <div className="space-y-6">
              <span className="badge bg-white/10 text-white">پروسه تبدیل</span>
              <h2 className="text-3xl font-display text-white md:text-4xl">نسخه اپلیکیشن سایت خود را همین امروز بسازید</h2>
              <p className="text-lg text-slate-200">
                کافی است آدرس سایت را وارد کنید، بقیه مراحل را Appify انجام می‌دهد. خروجی PWA و اپ موبایل را دانلود کنید و روی صفحه اصلی کاربران خود بدرخشید.
              </p>
              <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
                <a
                  href="https://appify.example.com/signup"
                  className="cta-button bg-white text-slate-900 shadow-xl hover:bg-slate-100"
                >
                  <Smartphone className="h-5 w-5" />
                  <span>ثبت‌نام و شروع تبدیل</span>
                </a>
                <a
                  href="/guide.pdf"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-white"
                >
                  <Download className="h-5 w-5" />
                  دانلود راهنمای راه‌اندازی
                </a>
              </div>
            </div>
            <div className="relative flex flex-col justify-between rounded-2xl border border-white/20 bg-slate-900/80 p-6">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Install Tips</p>
                <h3 className="text-xl font-display text-white">چطور اپ را نصب کنیم؟</h3>
                <ol className="space-y-2 text-sm text-slate-300">
                  <li>۱. از مرورگر کروم وارد آدرس سایت شوید.</li>
                  <li>۲. روی آیکن نصب در نوار آدرس بزنید.</li>
                  <li>۳. در صفحه باز شده روی Add to Home Screen کلیک کنید.</li>
                  <li>۴. نسخه اپ روی صفحه اصلی موبایل شما قرار می‌گیرد.</li>
                </ol>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  نسخه دسکتاپ و موبایل
                </span>
                <span>در ۷ دقیقه آماده دانلود</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
