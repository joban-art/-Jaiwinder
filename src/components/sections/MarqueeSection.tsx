import { useEffect, useRef, useState } from 'react';
import { MARQUEE_ITEMS } from '../../data/portfolioData';
import {
  computeMarqueeOffset,
  computeMarqueeRowTransform,
} from '../../utils/portfolioMath';
import { ResilientImage } from '../ResilientImage';

const ROW_1_ITEMS = MARQUEE_ITEMS.slice(0, 11);
const ROW_2_ITEMS = MARQUEE_ITEMS.slice(11);

const ROW_1_TRIPLED = [...ROW_1_ITEMS, ...ROW_1_ITEMS, ...ROW_1_ITEMS];
const ROW_2_TRIPLED = [...ROW_2_ITEMS, ...ROW_2_ITEMS, ...ROW_2_ITEMS];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      if (!sectionRef.current) return;
      const sectionTop =
        sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const nextOffset = computeMarqueeOffset(
        window.scrollY,
        sectionTop,
        window.innerHeight,
        0.3
      );
      setOffset(nextOffset);
    };

    updateOffset();
    window.addEventListener('scroll', updateOffset, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  const row1TranslateX = computeMarqueeRowTransform(offset, 'right', 200);
  const row2TranslateX = computeMarqueeRowTransform(offset, 'left', 200);

  return (
    <section
      ref={sectionRef}
      aria-label="Motion showcase marquee"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves right on scroll */}
        <div
          data-testid="marquee-row-1"
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${row1TranslateX}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_1_TRIPLED.map((item, idx) => (
            <div
              key={`row1-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141416]"
            >
              <ResilientImage
                src={item.url}
                alt={`${item.title} 3D motion preview`}
                loading="lazy"
                fallbackLabel={item.title}
                fallbackSubLabel={item.discipline}
                fallbackGradient={item.gradient}
                className="w-full h-full object-cover block"
              />
            </div>
          ))}
        </div>

        {/* Row 2: moves left on scroll */}
        <div
          data-testid="marquee-row-2"
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${row2TranslateX}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_2_TRIPLED.map((item, idx) => (
            <div
              key={`row2-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141416]"
            >
              <ResilientImage
                src={item.url}
                alt={`${item.title} 3D motion reel`}
                loading="lazy"
                fallbackLabel={item.title}
                fallbackSubLabel={item.discipline}
                fallbackGradient={item.gradient}
                className="w-full h-full object-cover block"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
