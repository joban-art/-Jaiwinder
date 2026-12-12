import { SERVICES } from '../../data/portfolioData';
import { FadeIn } from '../FadeIn';

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-0"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="font-black uppercase text-center leading-none tracking-tight text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={24}>
            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-12 md:gap-16 py-8 sm:py-10 md:py-12 border-t border-[rgba(12,12,12,0.15)] ${
                i === SERVICES.length - 1 ? 'border-b' : ''
              }`}
            >
              <span
                className="font-black leading-none shrink-0 tabular-nums text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-2">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
