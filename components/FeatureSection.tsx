'use client';

import { features } from '@/lib/data';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function FeatureSection() {
  return (
    <section id="features" className="py-24">
      <div className="section-container">
        <h2 className="section-title">امکاناتی که اپلیکیشن شما را حرفه‌ای می‌کند</h2>
        <p className="section-subtitle">
          Appify تنها یک وب‌ویو نیست. موتور رندر اختصاصی ما UI سایت شما را به کامپوننت‌های native تبدیل می‌کند تا کاربر احساس کند در یک اپ واقعی است.
        </p>
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={cn(
                'relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-glow',
                index % 2 === 0 ? 'bg-gradient-to-br from-white/5 via-slate-900/60 to-slate-950/70' : '',
              )}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-display font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
