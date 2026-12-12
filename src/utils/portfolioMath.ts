export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MagnetTransform {
  active: boolean;
  x: number;
  y: number;
}

export interface ContactFormInput {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

/**
 * Calculates horizontal scroll offset for marquee rows based on page scroll position.
 */
export function computeMarqueeOffset(
  scrollY: number,
  sectionTop: number,
  windowHeight: number,
  speed = 0.3
): number {
  return (scrollY - sectionTop + windowHeight) * speed;
}

/**
 * Computes directional translateX value for a marquee row.
 */
export function computeMarqueeRowTransform(
  offset: number,
  direction: 'left' | 'right',
  baseShift = 200
): number {
  return direction === 'right' ? offset - baseShift : -(offset - baseShift);
}

/**
 * Computes mouse-following magnetic offset relative to element center.
 */
export function computeMagnetTransform(
  cursorX: number,
  cursorY: number,
  rect: RectBounds,
  padding: number,
  strength: number
): MagnetTransform {
  const safeStrength = strength === 0 ? 1 : strength;
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const distX = Math.abs(cursorX - centerX);
  const distY = Math.abs(cursorY - centerY);

  const isWithinBounds =
    distX < rect.width / 2 + padding && distY < rect.height / 2 + padding;

  if (!isWithinBounds) {
    return { active: false, x: 0, y: 0 };
  }

  return {
    active: true,
    x: (cursorX - centerX) / safeStrength,
    y: (cursorY - centerY) / safeStrength,
  };
}

/**
 * Computes target resting scale for sticky-stacking project cards.
 */
export function computeProjectCardTargetScale(
  index: number,
  totalCards: number,
  step = 0.03
): number {
  if (totalCards <= 0) return 1;
  return 1 - (totalCards - 1 - index) * step;
}

/**
 * Computes normalized [start, end] scroll progress range for a character index.
 */
export function computeCharacterOpacityRange(
  charIndex: number,
  totalChars: number
): [number, number] {
  if (totalChars <= 0) return [0, 1];
  const start = charIndex / totalChars;
  const end = Math.min(1, (charIndex + 1) / totalChars);
  return [start, end];
}

/**
 * Validates contact inquiry fields before submission.
 */
export function validateContactForm(input: ContactFormInput): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const email = input.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share a few details (at least 10 characters).';
  }

  return errors;
}
