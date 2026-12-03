import test from 'node:test';
import assert from 'node:assert/strict';

import {orient2d, orient2dfast, incircle, incirclefast} from '../index.js';

// A sits 1.7763568394002505e-15 above the diagonal y = x; B and C lie exactly
// on it. The exact determinant is genuinely nonzero, but rounding in the
// floating-point determinant cancels it to +0. The sign of the exact value is
// therefore carried by the point order, not by the fast value.
const A = [1.2500000000000018, 1.25];
const B = [22, 22];
const C = [19.4, 19.4];

const D = [3, 8];
const E = [11, 2];
const F = [9, 14];
const G = [6, 7];

test('orient2d keeps the sign that orient2dfast rounds away', () => {
    const forward = orient2d(...A, ...B, ...C);
    const reverse = orient2d(...B, ...A, ...C);

    assert.strictEqual(forward, -4.618527782440654e-15);
    assert.strictEqual(reverse, 4.618527782440654e-15);
    assert.strictEqual(forward, -reverse);
    assert.strictEqual(forward + reverse, 0);

    // Same coordinates, same sign, only the permutation differs.
    assert.strictEqual(A[0] - A[1], 1.7763568394002505e-15);
    assert.strictEqual(B[0] - B[1], 0);
    assert.strictEqual(C[0] - C[1], 0);

    assert.strictEqual(orient2dfast(...A, ...B, ...C), 0);
    assert.strictEqual(orient2dfast(...B, ...A, ...C), 0);
});

test('the non-degenerate group agrees in both paths', () => {
    const det = orient2d(...D, ...E, ...F);
    assert.strictEqual(det, -84);
    assert.strictEqual(orient2dfast(...D, ...E, ...F), -84);

    const circle = incircle(...D, ...E, ...F, ...G);
    assert.strictEqual(circle, 2280);
    assert.strictEqual(incirclefast(...D, ...E, ...F, ...G), 2280);

    assert.strictEqual(circle / -det, 27.142857142857142);
    assert.ok(Math.sign(circle) !== Math.sign(det));
});
