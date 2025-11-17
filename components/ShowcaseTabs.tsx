'use client';

import { useState } from 'react';
import { LineChart, Share2, Pin, LayoutGrid } from 'lucide-react';

const tabs = [
  {
    key: 'analytics',
    icon: LineChart,
    title: 'تحلیل رفتار کاربران',
    description:
      'SDK آنالیتیکس ما رفتار کاربران داخل اپ را بررسی می‌کند و گزارش‌های real-time از مسیرهای محبوب را در اختیار می‌گذارد.',
  },
  {
    key: 'deeplink',
    icon: Share2,
    title: 'دیپ لینکینگ هوشمند',
    description:
      'کاربران از لینک‌های اجتماعی به سریع‌ترین مسیر داخل اپ هدایت می‌شوند و در صورت نصب نبودن به صفحه دانلود منتقل می‌گردند.',
  },
  {
    key: 'install',
    icon: Pin,
    title: 'کمپین نصب آسان',
    description:
      'با بنرهای نصب درون وب‌سایت، کاربران تنها با یک لمس اپ را روی صفحه اصلی خود اضافه می‌کنند.',
  },
  {
    key: 'layout',
    icon: LayoutGrid,
    title: 'چیدمان‌های آماده',
    description:
      'چندین الگوی آماده برای صفحه اصلی، فروشگاه، لاگین و پروفایل به صورت drag & drop در اختیار شماست.',
  },
];

export default function ShowcaseTabs() {
  const [activeKey, setActiveKey] = useState('analytics');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveKey(tab.key)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 transition ${
              activeKey === tab.key
                ? 'border-primary bg-primary/20 text-primary'
                : 'border-white/10 bg-transparent text-slate-300 hover:border-white/30'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.title}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-right">
        {tabs
          .filter((tab) => tab.key === activeKey)
          .map((tab) => (
            <div key={tab.key} className="space-y-4">
              <h3 className="text-2xl font-display text-white">{tab.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{tab.description}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
