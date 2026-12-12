import {
  ABOUT_DECORATIVE_IMAGES,
  ABOUT_PARAGRAPH,
} from '../../data/portfolioData';
import { AnimatedText } from '../AnimatedText';
import { ContactButton } from '../ContactButton';
import { FadeIn } from '../FadeIn';
import { ResilientImage } from '../ResilientImage';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-label="About me"
      className="min-h-screen relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden bg-[#0C0C0C]"
    >
      {/* Top-left decorative 3D moon icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIVE_IMAGES.topLeft}
            alt="Decorative 3D moon sculpture"
            className="w-full h-auto object-contain block"
            transparentFallback
          />
        </FadeIn>
      </div>

      {/* Bottom-left decorative 3D object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] pointer-events-none select-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIVE_IMAGES.bottomLeft}
            alt="Decorative 3D geometric object"
            className="w-full h-auto object-contain block"
            transparentFallback
          />
        </FadeIn>
      </div>

      {/* Top-right decorative 3D lego icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIVE_IMAGES.topRight}
            alt="Decorative 3D block sculpture"
            className="w-full h-auto object-contain block"
            transparentFallback
          />
        </FadeIn>
      </div>

      {/* Bottom-right decorative 3D group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] pointer-events-none select-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIVE_IMAGES.bottomRight}
            alt="Decorative 3D composition"
            className="w-full h-auto object-contain block"
            transparentFallback
          />
        </FadeIn>
      </div>

      {/* Centered Copy + CTA */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_PARAGRAPH}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <ContactButton onClick={onOpenContact} />
      </div>
    </section>
  );
}
