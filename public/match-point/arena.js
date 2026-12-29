import { clamp, ease, mix, contacts, position, R } from "./flight.js";
import { TAU, random, surface, gradient, spot, line } from "./paint.js";

// Panorama dei posti a sedere. La parallasse segue l'azimut della camera.
function stands() {
  const rand = random(734);
  return surface(2304, 810, (g, w, h) => {
    g.fillStyle = gradient(g.createLinearGradient(0, 0, 0, h), [
      [0, "#050b12"],
      [0.68, "#101b25"],
      [1, "#172126"],
    ]);
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) {
      const x = ((i + 0.4) * w) / 6;
      spot(g, x, 500, 300, 240, [
        [0, "#50718935"],
        [1, "#13233700"],
      ]);
    }
    for (let band = 0; band < 3; band++) {
      const top = 508 + band * 96;
      g.fillStyle = "#080d13";
      g.fillRect(0, top, w, 98);
      for (let i = 0; i < 9; i++) {
        const y = top + 14 + i * 8;
        g.fillStyle = "#18252c";
        g.fillRect(0, y, w, 1);
        for (let x = 0; x < w; x += 7) {
          if ((x + band * 70) % 161 < 13) continue;
          g.fillStyle = ["#354752", "#253440", "#59443b", "#44505a", "#10171d", "#8c938f", "#9d7e5d"][
            Math.floor(rand() ** 2.3 * 7)
          ];
          g.fillRect(x, y + rand() * 3, 5, rand() * 6 + 2);
        }
      }
      g.fillStyle = "#697f8844";
      g.fillRect(0, top + 3, w, 2);
      for (let i = 0; i < 48; i++) {
        g.fillStyle = rand() < 0.6 ? "#d2eaff" : "#ffdbaa";
        g.globalAlpha = rand() * 0.74;
        g.fillRect(i * 48 + 1, top, 35, 2);
      }
      g.globalAlpha = 1;
    }
    for (let i = 0; i < 1050; i++) {
      const x = rand() * w,
        y = 503 + rand() * 286,
        r = 1 + rand() ** 4 * 4.5;
      g.fillStyle = rand() < 0.43 ? "#ffcc94" : "#daeefe";
      g.globalAlpha = 0.045 + rand() ** 4 * 0.8;
      g.beginPath();
      g.arc(x, y, r, 0, TAU);
      g.fill();
    }
    g.globalAlpha = 1;
    g.fillStyle = "#0e1b21";
    g.fillRect(0, 760, w, 52);
    g.fillStyle = "#778998";
    g.fillRect(0, 760, w, 1);
    g.font = "bold 18px Arial, sans-serif";
    g.fillStyle = "#94a4ac";
    for (let i = 0; i < 8; i++) g.fillText("G E S C A", i * 288 + 100, 790);
  });
}

function lights() {
  const rand = random(643);
  return surface(800, 680, (g) => {
    g.translate(400, 310);
    spot(g, 0, 0, 395, 310, [
      [0, "#e5f7ffde"],
      [0.28, "#97cbff4d"],
      [0.6, "#619bc623"],
      [1, "#387eab00"],
    ]);
    g.rotate(0.2);
    for (let row = 0; row < 3; row++) {
      for (let col = -6; col <= 6; col++) {
        const x = col * 17,
          y = (row - 1) * 17;
        g.globalAlpha = 0.59 + rand() * 0.4;
        spot(g, x, y, 14, 14, [
          [0, "#ffffff"],
          [0.35, "#f6ffff"],
          [0.61, "#e0f9ff8a"],
          [1, "#accfff00"],
        ]);
      }
    }
    g.globalAlpha = 1;
    spot(g, 4, 0, 180, 52, [
      [0, "#f4fcffda"],
      [1, "#dffaff00"],
    ]);
    spot(g, 0, 3, 396, 4, [
      [0, "#f8ffffc4"],
      [1, "#f8ffff00"],
    ]);
  });
}

// Grana fine, righe lasciate dalla spazzola e terra smossa.
function clay() {
  const rand = random(57);
  return surface(1024, 512, (g, w, h) => {
    const data = g.createImageData(w, h);
    for (let i = 0; i < data.data.length; i += 4) {
      const n = Math.round(120 + (rand() + rand() - 1) * 108);
      data.data[i] = data.data[i + 1] = data.data[i + 2] = n;
      data.data[i + 3] = 255;
    }
    g.putImageData(data, 0, 0);
    for (let i = 0; i < 1200; i++) {
      const x = rand() * w,
        y = rand() * h;
      g.fillStyle = rand() < 0.5 ? "#13131326" : "#ffffff20";
      g.fillRect(x, y, rand() * 55, rand() * 1.6);
    }
    for (let i = 0; i < 13000; i++) {
      const x = rand() * w,
        y = rand() * h,
        r = rand() ** 3 * 2.6;
      g.fillStyle = "#0006";
      g.fillRect(x, y, r * 2, r);
      g.fillStyle = "#fffc";
      g.fillRect(x, y, r, r * 0.55);
    }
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

export function makeArena() {
  const seats = stands(),
    lamp = lights(),
    dirt = clay();
  // La sfocatura viene applicata solo al fondale. Campo e pallina hanno fuochi diversi.
  const blur = surface(seats.width, seats.height, (g) => {
    g.filter = "blur(3px)";
    for (const i of [-1, 0, 1]) g.drawImage(seats, i * seats.width, 0);
  });
  const scene = surface(1, 1);
  const bg = scene.getContext("2d");
  const pattern = bg.createPattern(dirt, "repeat");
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
    const skyHeight = Math.max(0.94 * h, base + 0.02 * h);
    const tile = (skyHeight * blur.width) / blur.height;
    const shift = (c.x + focal * a) % tile;
    bg.fillStyle = "#081017";
    bg.fillRect(0, 0, w, h);
    for (let i = shift - tile; i < w; i += tile)
      bg.drawImage(blur, i, base - skyHeight, tile + 1, skyHeight + 1);
    const spread = Math.min(0.414 * w, 0.93 * h),
      size = Math.min(w * 0.68, h * 0.88);
    const period = spread * 2;
    const parallax = (a + 0.13) * focal * 0.68;
    const y = base - skyHeight * (c.portrait ? 0.188 : 0.4);
    for (let i = -Math.ceil((parallax + w) / period); i < 1 + Math.ceil(w / period); i++) {
      const x = w / 2 + (2 * i + 1) * spread + parallax;
      if (x < -size || x > w + size) continue;
      bg.save();
      bg.translate(x, y);
      bg.scale(i % 2 === 0 ? -1 : 1, 1);
      bg.drawImage(lamp, -size * 0.5, -size * 0.39, size, size * 0.85);
      bg.restore();
    }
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
    const scale = 0.94 + 0.38 * clamp(0.14 / eye.y);
    bg.save();
    pattern.setTransform(
      new DOMMatrix([scale, 0, 0, scale * 0.62, c.x - eye.x * 64 - a * focal, base - eye.z * 112]),
    );
    bg.fillStyle = pattern;
    bg.globalCompositeOperation = "overlay";
    bg.globalAlpha = 0.39 + 0.12 * clamp(0.14 / eye.y);
    bg.fillRect(0, base, w, floor + 1);
    bg.restore();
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
