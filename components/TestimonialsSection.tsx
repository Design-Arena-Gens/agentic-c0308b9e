import { testimonials } from '@/lib/data';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24">
      <div className="section-container text-right">
        <h2 className="section-title">کسانی که با Appify جلو افتاده‌اند</h2>
        <p className="section-subtitle">
          تیم‌های محصول در صنایع مختلف با Appify نسخه موبایل خود را بدون تیم جداگانه منتشر کرده‌اند.
        </p>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="flex h-full flex-col rounded-3xl border border-white/10 bg-slate-900/60 p-8">
              <p className="text-lg leading-relaxed text-slate-200">“{testimonial.quote}”</p>
              <div className="mt-8 border-t border-white/10 pt-6 text-sm text-slate-400">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
