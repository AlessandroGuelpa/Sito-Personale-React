// Posizioni in metri, tempi in secondi. Il campo è sul piano XZ, la rete a z = 0.
export const R = 0.0335,
  startZ = -7.08;
export const clamp = (x) => Math.max(0, Math.min(1, x));
export const mix = (a, b, t) => a + (b - a) * t;
export function ease(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

// Interpolazione cubica monotona. Serve al rallentatore e alla camera,
// mai alle posizioni fisiche della palla.
function track(keys) {
  const slope = (i) => (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
  const m = keys.map((_, i) => {
    if (!i || i === keys.length - 1) return 0;
    const a = slope(i - 1),
      b = slope(i);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return (p) => {
    let i = 0;
    while (i < keys.length - 2 && keys[i + 1][0] < p) i++;
    const [x, a] = keys[i],
      [z, b] = keys[i + 1];
    const t = clamp((p - x) / (z - x));
    return mix(a, b, t * t * (3 - 2 * t)) + (z - x) * t * (1 - t) * (m[i] * (1 - t) - m[i + 1] * t);
  };
}

const g = 9.81,
  launch = 1.28,
  travel = 0.82;
const vy = 0.5 * g * travel - (launch - R) / travel;
const up = (g * travel - vy) * 0.58;
const second = travel + (2 * up) / g;
export const contacts = [travel, second];
const clock = track([
  [0, -0.0129],
  [0.31, -0.003],
  [0.4, 0],
  [0.51, 0.004],
  [0.72, 0.019],
  [1, 0.069],
  [2, 0.412],
  [2.4, 0.774],
  [2.57, travel],
  [2.75, 0.86],
  [3.21, 1.14],
  [3.66, second - 0.067],
  [3.87, second],
  [4, second + 0.027],
]);

const forward = (t) => t * (16.17 - 2.34 * t);
const after = (t) => t * (11.4 - 1.28 * t);
export function position(t) {
  if (t < 0) return { x: -0.65 * t, y: launch - t * (2 + 0.5 * g * t), z: startZ - 6.7 * t };
  const b = Math.max(0, t - travel);
  const c = Math.max(0, t - second);
  const z = forward(Math.min(t, travel)) + after(b - c) + 8.3 * c;
  const y =
    t < travel
      ? launch + t * (vy - 0.5 * g * t)
      : R + (c ? c * (up * 0.54 - 0.5 * g * c) : b * (up - 0.5 * g * b));
  return { x: -z * 0.195, y, z: z + startZ };
}

// La camera si sposta dal piatto corde alla rete e scende sul secondo rimbalzo.
const angle = track([
  [0, -0.13],
  [0.45, 0.05],
  [1, 1.04],
  [1.8, 2.38],
  [2.22, 2.64],
  [3, 2.03],
  [4, 0.28],
]);
const tilt = track([
  [0, 0.136],
  [0.6, 0.13],
  [1, 0.18],
  [1.8, 0.29],
  [2.24, 0.19],
  [2.57, 0.14],
  [3.2, 0.26],
  [3.72, 0.23],
  [4, 0.19],
]);
const lens = track([
  [0, 0.357],
  [0.42, 0.394],
  [1, 0.436],
  [1.85, 0.13],
  [2.24, 0.149],
  [2.57, 0.184],
  [3.16, 0.22],
  [3.66, 0.15],
  [4, 0.252],
]);
const horizontal = track([
  [0, 0.5],
  [0.44, 0.525],
  [1, 0.723],
  [1.92, 0.277],
  [2.22, 0.235],
  [2.65, 0.592],
  [3.12, 0.756],
  [3.44, 0.69],
  [4, 0.5],
]);
const height = track([
  [0, 0.692],
  [0.43, 0.57],
  [1, 0.49],
  [1.64, 0.372],
  [2, 0.415],
  [2.24, 0.52],
  [2.57, 0.734],
  [2.72, 0.567],
  [3.17, 0.392],
  [3.41, 0.431],
  [3.87, 0.735],
  [4, 0.646],
]);
const mobile = track([
  [0, 0.598],
  [0.48, 0.472],
  [1, 0.331],
  [1.7, 0.26],
  [2, 0.315],
  [2.57, 0.496],
  [2.77, 0.379],
  [3.15, 0.282],
  [3.87, 0.697],
  [4, 0.654],
]);

export function shot(p, width, h) {
  const t = clock(p);
  const ball = position(t);
  const portrait = width <= h;
  // Al cambio di direzione la camera smorza il colpo, la palla inverte subito la velocità.
  const gap = Math.min(Math.abs(p - 2.57), Math.abs(p - 3.87));
  const recoil = gap * (1 - ease(0, 0.135, gap)) * (portrait ? 0.45 : 0.78);
  const a = angle(p),
    el = tilt(p) - recoil * 0.62;
  const x = width * (portrait ? 0.5 : horizontal(p));
  const y = h * ((portrait ? mobile(p) : height(p)) - recoil);
  const r = Math.min(h, width * 1.43) * lens(p) * 0.5;
  const focal = h * 1.36,
    d = (focal * R) / r;
  const ca = Math.cos(a),
    sa = Math.sin(a),
    ce = Math.cos(el),
    se = Math.sin(el);
  // Proiezione prospettica decentrata, condivisa da campo, corde e particelle.
  function project(X, Y, Z) {
    const u = X - ball.x,
      v = Y - ball.y,
      w = Z - ball.z;
    const depth = u * sa + w * ca;
    const distance = d - depth * ce - v * se;
    const k = focal / Math.max(distance, 0.008);
    return { x: x + k * (u * ca - w * sa), y: y - k * (v * ce - depth * se), k, distance };
  }
  return {
    p,
    t,
    ball,
    a,
    el,
    x,
    y,
    r,
    focal,
    d,
    project,
    portrait,
    horizon: y - focal * Math.tan(el),
    eye: { x: ball.x + d * ce * sa, y: ball.y + d * se, z: ball.z + d * ce * ca },
  };
}
