import Image from 'next/image';
import ShowcaseTabs from '@/components/ShowcaseTabs';

export default function ShowcaseSection() {
  return (
    <section className="py-24">
      <div className="section-container">
        <div className="gradient-border">
          <div className="grid gap-10 rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-6 text-right">
              <span className="badge">پیش‌نمایش زنده</span>
              <h2 className="text-3xl font-display text-white md:text-4xl">
                هر صفحه وب، یک اسکرین native
              </h2>
              <p className="text-lg text-slate-300">
                ناوبری bottom bar، gestureهای اسکرین، و مدیریت state داخلی به طور خودکار اضافه می‌شوند. با چند کلیک می‌توانید رفتار هر صفحه را به عنوان خانه، فید، حساب کاربری یا پرداخت تعریف کنید.
              </p>
              <ShowcaseTabs />
            </div>
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 -translate-y-6 scale-[1.2] rounded-full bg-primary/10 blur-3xl" aria-hidden />
              <Image
                src="/mockup-dashboard.png"
                alt="پیش‌نمایش اپلیکیشن"
                width={680}
                height={520}
                className="relative rounded-[2rem] border border-white/10 shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
