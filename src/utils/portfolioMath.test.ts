import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMarqueeOffset,
  computeMarqueeRowTransform,
  computeMagnetTransform,
  computeProjectCardTargetScale,
  computeCharacterOpacityRange,
  validateContactForm,
} from './portfolioMath';

test('computeMarqueeOffset computes exact scroll-driven offset', () => {
  assert.equal(computeMarqueeOffset(500, 900, 900), 150);
  assert.equal(computeMarqueeOffset(1200, 800, 900), 390);
});

test('computeMarqueeRowTransform moves right and left symmetrically', () => {
  assert.equal(computeMarqueeRowTransform(350, 'right'), 150);
  assert.equal(computeMarqueeRowTransform(350, 'left'), -150);
  assert.equal(computeMarqueeRowTransform(100, 'right'), -100);
  assert.equal(computeMarqueeRowTransform(100, 'left'), 100);
});

test('computeMagnetTransform activates inside padding and resets outside', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  // center is (200, 200), half is 100, padding 150 => active within +-250 of center
  const inside = computeMagnetTransform(260, 230, rect, 150, 3);
  assert.equal(inside.active, true);
  assert.equal(inside.x, 20);
  assert.equal(inside.y, 10);

  const outside = computeMagnetTransform(500, 200, rect, 150, 3);
  assert.deepEqual(outside, { active: false, x: 0, y: 0 });
});

test('computeProjectCardTargetScale matches sticky card stacking formula', () => {
  assert.equal(computeProjectCardTargetScale(0, 3), 0.94);
  assert.equal(computeProjectCardTargetScale(1, 3), 0.97);
  assert.equal(computeProjectCardTargetScale(2, 3), 1);
});

test('computeCharacterOpacityRange partitions [0, 1] sequentially', () => {
  assert.deepEqual(computeCharacterOpacityRange(0, 4), [0, 0.25]);
  assert.deepEqual(computeCharacterOpacityRange(3, 4), [0.75, 1]);
});

test('validateContactForm catches invalid inputs and passes valid submission', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'bad-email',
    projectType: '3D Modeling',
    message: 'Hi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@studio.co',
    projectType: '3D Modeling',
    message: 'Looking for a 3D product hero render for our launch.',
  });
  assert.deepEqual(valid, {});
});
