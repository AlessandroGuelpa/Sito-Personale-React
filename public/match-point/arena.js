import { clamp, ease, mix, contacts, position, R } from "./flight.js";
import { surface, gradient, spot, line } from "./paint.js";

// Percorso Canvas 2D per dispositivi senza WebGL 2.
function backdrop(photo) {
  return surface(1400, 490, (g, w, h) => {
    if (!photo) {
      g.fillStyle = "#101b29";
      g.fillRect(0, 0, w, h);
      return;
    }
    g.filter = "blur(3px)";
    g.drawImage(photo, 0, 0, photo.width, photo.height * 0.826, 0, 0, w, h);
    g.filter = "none";
    g.fillStyle = "#00070e55";
    g.fillRect(0, 0, w, h);
  });
}

function stripe(g, cam, x1, z1, x2, z2, size) {
  const dx = z1 === z2 ? 0 : size / 2,
    dz = x1 === x2 ? 0 : size / 2;
  const points = [
    [x1 - dx, z1 - dz],
    [x2 - dx, z2 - dz],
    [x2 + dx, z2 + dz],
    [x1 + dx, z1 + dz],
  ];
  const near = 0.015;
  g.beginPath();
  for (let i = 0; i < 4; i++) {
    const [x, z] = points[i],
      [u, v] = points[(i + 1) % 4];
    const a = cam.project(x, 0, z),
      b = cam.project(u, 0, v);
    if (a.distance >= near) g.lineTo(a.x, a.y);
    if (a.distance >= near !== b.distance >= near) {
      const t = (near - a.distance) / (b.distance - a.distance);
      const q = cam.project(mix(x, u, t), 0, mix(z, v, t));
      g.lineTo(q.x, q.y);
    }
  }
  g.closePath();
  g.fill();
}

function net(g, cam, w, h) {
  const { project } = cam;
  if (Math.abs(cam.eye.z) < 0.02) return;
  const top = (x) => 0.914 + 0.156 * (x / 6.4) ** 2;
  const grid = "#080d10bd";
  const tape = "#e7e4d8";
  const path = (level, color, thickness) => {
    const point = (x) => project(x, top(x) * level, 0);
    let a = point(-6.4);
    for (let i = 1; i <= 80; i++) {
      const b = point(-6.4 + i * 0.16);
      if (
        a.distance > 0 &&
        b.distance > 0 &&
        Math.max(a.y, b.y) > -h &&
        Math.min(a.y, b.y) < 2 * h &&
        Math.max(a.x, b.x) > -w &&
        Math.min(a.x, b.x) < 2 * w
      ) {
        line(g, a, b, color, Math.max(0.45, (a.k + b.k) * 0.5 * thickness));
      }
      a = b;
    }
  };
  g.lineCap = "round";
  for (let i = -150; i <= 150; i++) {
    const x = (6.4 * i) / 150,
      a = project(x, 0, 0),
      b = project(x, top(x), 0);
    if (a.distance <= 0 || b.distance <= 0 || a.x < -w || a.x > 2 * w) continue;
    line(g, a, b, grid, Math.max(0.6, b.k * 0.0028));
  }
  for (let i = 1; i < 22; i++) path(i / 22, grid, 0.0025);
  path(0.98, tape, 0.053);
  for (const x of [-6.4, 0, 6.4]) {
    const a = project(x, 0, 0),
      b = project(x, top(x), 0);
    if (a.distance > 0 && b.distance > 0) line(g, a, b, x ? "#13212a" : tape, b.k * (x ? 0.075 : 0.048));
  }
  g.lineCap = "butt";
}

function shadows(g, c) {
  const { x, y, z } = c.ball,
    s = c.project(x, 0, z);
  if (s.distance < 0.01) return;
  const elevation = y - R;
  const sx = s.k * R;
  const contact = 1 - ease(0, 0.15, elevation);
  if (contact > 0) {
    g.globalAlpha = contact;
    spot(g, s.x, s.y, sx * 1.12, sx * 0.22, [
      [0, "#1b0803fc"],
      [0.48, "#260900b5"],
      [1, "#35100000"],
    ]);
    g.globalAlpha = 1;
  }
  for (const direction of [-1, 1]) {
    const b = c.project(x + direction * y * 0.54, 0, z + y * 0.3);
    if (b.distance < 0.01) continue;
    const spread = b.k * (R * 1.4 + elevation * 0.26);
    g.globalAlpha = (0.54 - direction * 0.17) / (1 + elevation * 5);
    spot(g, b.x, b.y, spread, spread * Math.min(0.95, c.eye.y / b.distance), [
      [0, "#280c02"],
      [0.43, "#1c0903b9"],
      [1, "#1b080400"],
    ]);
  }
  g.globalAlpha = 1;
  for (const t of contacts) {
    if (c.t < t || c.t > t + 0.24) continue;
    const hit = position(t),
      b = c.project(hit.x, 0, hit.z);
    if (b.distance > 0.01)
      spot(g, b.x, b.y, b.k * 0.07, b.k * 0.014, [
        [0, "#70200adc"],
        [0.52, "#81351589"],
        [1, "#96371800"],
      ]);
  }
}

export function makeArena(photo, dirt) {
  const bgImage = backdrop(photo);
  const scene = surface(1, 1);
  const bg = scene.getContext("2d");
  const pattern = dirt ? bg.createPattern(dirt, "repeat") : null;
  return function draw(g, c, w, h) {
    const { horizon, eye, focal, p, a } = c;
    // Le riprese macro usano un fondale a risoluzione ridotta per la profondità di campo.
    const detail = 1 + Math.round(ease(1.05, 1.76, p) * 6) / 4;
    const factor = Math.min(1, (392 * detail) / w, (275 * detail) / h);
    if (scene.width !== Math.round(w * factor) || scene.height !== Math.round(h * factor)) {
      scene.width = Math.round(w * factor);
      scene.height = Math.round(h * factor);
    }
    bg.setTransform(scene.width / w, 0, 0, scene.height / h, 0, 0);
    const base = horizon + Math.min(h * 0.18, (focal * eye.y) / 14);
    const skyHeight = h * (c.portrait ? 0.35 : Math.max(0.51, base / h - 0.014));
    const offset = c.x - w * 0.5 + (a + 0.13) * 0.65 * w;
    bg.fillStyle = "#060e18";
    bg.fillRect(0, 0, w, h);
    bg.save();
    bg.translate(offset, base - skyHeight);
    for (let i = -Math.floor(offset / w) - 1; i <= 1 - Math.floor(offset / w); i++) {
      bg.save();
      bg.translate(i * w, 0);
      if (i % 2 !== 0) {
        bg.translate(w, 0);
        bg.scale(-1, 1);
      }
      bg.drawImage(bgImage, 0, 0, w + 1, skyHeight + 1);
      bg.restore();
    }
    bg.restore();
    const floor = Math.max(h * 0.15, h - base);
    bg.save();
    bg.beginPath();
    bg.rect(0, base, w, floor + 1);
    bg.clip();
    bg.fillStyle = gradient(bg.createLinearGradient(0, base, 0, base + floor), [
      [0, "#77331e"],
      [0.15, "#a34a29"],
      [0.52, "#c66334"],
      [1, "#9f411f"],
    ]);
    bg.fillRect(0, base, w, floor + 1);
    spot(bg, w * 0.68, base + 0.24 * floor, w * 0.68, 0.74 * floor, [
      [0, "#ffaf674c"],
      [1, "#f5784400"],
    ]);
    bg.fillStyle = "#f3e7d0de";
    for (const x of [-5.485, -4.115, 4.115, 5.485]) stripe(bg, c, x, -11.885, x, 11.885, 0.05);
    for (const side of [-1, 1]) {
      stripe(bg, c, -5.51, side * 11.885, 5.51, side * 11.885, 0.08);
      stripe(bg, c, -4.14, side * 6.4, 4.14, side * 6.4, 0.05);
      stripe(bg, c, 0, side * 11.885, 0, side * 11.74, 0.05);
    }
    stripe(bg, c, 0, -6.4, 0, 6.4, 0.05);
    if (pattern) {
      const scale = 0.8 + 0.44 * clamp(0.14 / eye.y);
      bg.save();
      pattern.setTransform(
        new DOMMatrix([scale, 0, 0, scale * 0.42, c.x - eye.x * 75 - a * focal, base - eye.z * 114]),
      );
      bg.fillStyle = pattern;
      bg.globalAlpha = 0.48;
      bg.fillRect(0, base, w, floor + 1);
      bg.restore();
    }
    shadows(bg, c);
    bg.restore();
    net(bg, c, w, h);
    g.drawImage(scene, 0, 0, w, h);
    const fade = gradient(g.createLinearGradient(0, 0, 0, h), [
      [0, "#05091155"],
      [0.42, "#030b1139"],
      [0.65, "#10101b22"],
      [1, "#120e0f32"],
    ]);
    g.fillStyle = fade;
    g.fillRect(0, 0, w, h);
    const veil = gradient(
      g.createRadialGradient(c.x, c.y, h * 0.07, c.x, c.y, Math.max(h * 0.85, w * 0.68)),
      [
        [0, "#00000000"],
        [0.66, "#04080c11"],
        [1, "#02070dc1"],
      ],
    );
    g.fillStyle = veil;
    g.fillRect(0, 0, w, h);
  };
}
