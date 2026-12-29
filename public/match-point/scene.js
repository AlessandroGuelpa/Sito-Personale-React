import { shot, position, contacts, ease } from "./flight.js";
import { random, gradient, spot, line } from "./paint.js";
import { racket } from "./racket.js";
import { makeBall } from "./ball.js";
import { makeArena } from "./arena.js";

const rand = random(101);
const bursts = [0, ...contacts].map((time, i) => {
  const hit = position(time);
  const grains = Array.from({ length: i ? 165 : 72 }, () => ({
    vx: rand() * 4 - 2.4,
    vy: i ? rand() ** 2 * 2.35 : rand() * 6 - 3,
    vz: i ? 1 + rand() * 7 : 2 + rand() * 14,
    dx: (rand() - 0.5) * 0.064,
    dy: i ? 0 : (rand() - 0.5) * 0.072,
    size: 0.00028 + rand() ** 3 * 0.0013,
    color: i ? ["#ffb675", "#7d3219", "#ec8851", "#ffce95"][Math.floor(rand() * 4)] : "#ebff88",
  }));
  return { time, hit, grains };
});

function particles(g, c, front) {
  for (const { time, hit, grains } of bursts) {
    const dt = c.t - time;
    const life = time === 0 ? 0.045 : 0.155;
    if (dt < 0 || dt > life) continue;
    const alpha = (1 - ease(life * 0.32, life, dt)) * ease(0, 0.003, dt);
    if (!front && time) {
      const q = c.project(hit.x, 0, hit.z);
      if (q.distance > 0) {
        const r = q.k * (0.04 + dt * 1.65);
        g.globalAlpha = alpha;
        spot(g, q.x, q.y - r * 0.18, r * 1.7, r * 0.62, [
          [0, "#ffab7095"],
          [1, "#d06b3900"],
        ]);
      }
    }
    g.globalAlpha = alpha;
    for (const grain of grains) {
      const { vx, vy, vz, dx, dy, size, color } = grain;
      const at = (v) =>
        c.project(hit.x + dx + vx * v, (time ? 0 : hit.y) + dy + v * (vy - 4.905 * v), hit.z + vz * v);
      if (time && vy - 4.905 * dt < 0) continue;
      const q = at(dt);
      if (q.distance < 0.02 || q.distance < c.d !== front) continue;
      line(g, q, at(dt + 0.00055), color, Math.max(0.5, size * q.k));
    }
    g.globalAlpha = 1;
  }
}

function contrast(g, c, w, h) {
  const { p, portrait } = c;
  const mid = ease(0.45, 0.84, p) * (1 - ease(3.21, 3.55, p));
  const right = ease(1.38, 1.66, p) * (1 - ease(2.35, 2.65, p));
  const fill = (amount, x, y, x2, y2, shade) => {
    if (!amount) return;
    g.globalAlpha = amount;
    g.fillStyle = gradient(g.createLinearGradient(x, y, x2, y2), [
      [0, shade],
      [0.42, "#050910ad"],
      [1, "#05091000"],
    ]);
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 1;
  };
  if (portrait) fill(mid, 0, h, 0, 0.35 * h, "#050910ff");
  else {
    fill(mid * (1 - right), 0, 0, w * 0.68, 0, "#050910ed");
    fill(mid * right, w, 0, w * 0.32, 0, "#050910ed");
  }
  fill(ease(3.42, 3.75, p), 0, 0, 0, h * 0.72, "#050910f5");
  fill((1 - ease(0, 0.52, p)) * 0.28, 0, 0, 0, h * 0.57, "#070911cf");
}

export function createScene(canvas) {
  const g = canvas.getContext("2d", { alpha: false });
  const arena = makeArena(),
    ball = makeBall();
  let w,
    h,
    slowFrames = 0,
    reducedDetail = false;
  return {
    resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
    },
    // Sui dispositivi lenti riduci i pixel solo durante il movimento.
    updateQuality(dt) {
      slowFrames = dt > 32 ? slowFrames + 1 : 0;
      if (slowFrames >= 6) reducedDetail = true;
    },
    draw(p, moving) {
      const pixels = moving && reducedDetail ? 540000 : 2600000;
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(pixels / (w * h)));
      const width = Math.round(w * ratio),
        height = Math.round(h * ratio);
      if (width !== canvas.width || height !== canvas.height) {
        canvas.width = width;
        canvas.height = height;
      }
      g.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
      const c = shot(p, w, h);
      arena(g, c, w, h);
      racket(g, c);
      particles(g, c, false);
      ball(g, c);
      particles(g, c, true);
      contrast(g, c, w, h);
    },
  };
}
