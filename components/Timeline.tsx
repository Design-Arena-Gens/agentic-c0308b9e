'use client';

import { Step } from '@/lib/data';
import { motion } from 'framer-motion';

type TimelineProps = {
  steps: Step[];
};

export function Timeline({ steps }: TimelineProps) {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="absolute inset-y-0 right-8 hidden w-px bg-gradient-to-b from-primary/60 via-white/20 to-secondary/60 sm:block" />
      <div className="space-y-10">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-lg sm:pl-20"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="absolute -right-2 -top-2 hidden h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-white shadow-glow sm:flex">
              {index + 1}
            </div>
            <div className="flex flex-col gap-3 text-right">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <span>{step.time}</span>
                <span className="rounded-full bg-white/5 px-3 py-1 font-bold uppercase tracking-[0.3em] text-primary">
                  Stage {index + 1}
                </span>
              </div>
              <h3 className="text-2xl font-display font-semibold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
