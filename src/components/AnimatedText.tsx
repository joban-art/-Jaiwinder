import { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { computeCharacterOpacityRange } from '../utils/portfolioMath';

interface AnimatedCharacterProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function AnimatedCharacter({ char, range, progress }: AnimatedCharacterProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={paragraphRef} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const wordChars = word.split('');
        const wordStart = runningIndex;
        runningIndex += word.length + 1;

        return (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {wordChars.map((char, charIdx) => {
              const globalIdx = wordStart + charIdx;
              const range = computeCharacterOpacityRange(globalIdx, totalChars);
              return (
                <AnimatedCharacter
                  key={globalIdx}
                  char={char}
                  range={range}
                  progress={scrollYProgress}
                />
              );
            })}
            {wordIdx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </p>
  );
}
