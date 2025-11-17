import { pricingPlans } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="section-container text-right">
        <h2 className="section-title">پلن مناسب تیم شما</h2>
        <p className="section-subtitle">هر پلن با نصب نامحدود PWA و اپ موبایل ارائه می‌شود.</p>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.title}
              className={cn(
                'flex h-full flex-col rounded-3xl border border-white/10 bg-slate-900/60 p-8 text-right shadow-lg transition hover:-translate-y-1 hover:shadow-glow',
                plan.popular ? 'border-primary/60 bg-primary/10 shadow-glow' : '',
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-display font-semibold text-white">{plan.title}</h3>
                {plan.popular ? (
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">پرفروش</span>
                ) : null}
              </div>
              <p className="mt-4 text-3xl font-bold text-white">{plan.price}</p>
              <p className="mt-3 text-sm text-slate-300">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {plan.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className="mt-8 inline-flex items-center justify-center rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
