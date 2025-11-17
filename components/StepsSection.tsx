import { steps } from '@/lib/data';
import { Timeline } from '@/components/Timeline';

export default function StepsSection() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="section-container">
        <h2 className="section-title">سه قدم تا داشتن اپلیکیشن کامل</h2>
        <p className="section-subtitle">
          بدون نیاز به تیم موبایل، وب‌سایت فعلی خود را در چند دقیقه به اپ موبایل و PWA با تجربه کاربری native تبدیل کنید.
        </p>
        <div className="mt-16">
          <Timeline steps={steps} />
        </div>
      </div>
    </section>
  );
}
