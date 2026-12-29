import { R, contacts, ease } from "./flight.js";
import { TAU, random, surface, gradient, spot } from "./paint.js";

const S = 384;
const rotate = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

// Curva chiusa sulla superficie sferica dei due pannelli di feltro.
const seam = Array.from({ length: 481 }, (_, i) => {
  const t = (TAU * i) / 480;
  let x = 0.79 * Math.cos(t) + 0.21 * Math.cos(3 * t);
  let y = 0.79 * Math.sin(t) - 0.21 * Math.sin(3 * t);
  let z = 2 * Math.sqrt(0.79 * 0.21) * Math.sin(2 * t);
  [x, z] = rotate(x, z, 0.85);
  [y, z] = rotate(y, z, -0.48);
  [x, y] = rotate(x, y, 0.44);
  [y, z] = rotate(y, z, 1.86);
  return [x, y, z];
});

function stitch(g, spin, c) {
  g.beginPath();
  let active = false;
  for (let [x, y, z] of seam) {
    [y, z] = rotate(y, z, spin);
    [x, z] = rotate(x, z, c.a + 0.13);
    [y, z] = rotate(y, z, c.el);
    if (z < R / c.d - 0.02) {
      active = false;
      continue;
    }
    const ratio = R / c.d;
    const k = (S * Math.sqrt(1 - ratio * ratio)) / (1 - z * ratio);
    if (active) g.lineTo(x * k, -y * k);
    else g.moveTo(x * k, -y * k);
    active = true;
  }
  g.lineCap = "round";
  g.lineJoin = "round";
  for (const [width, color] of [
    [0.142, "#84902d55"],
    [0.114, "#8c8f36"],
    [0.095, "#ccc9a4"],
    [0.076, "#fffdf1"],
  ]) {
    g.lineWidth = S * width;
    g.strokeStyle = color;
    g.stroke();
  }
}

function fuzz() {
  const rand = random(83);
  return surface(S * 2, S * 2, (g, w, h) => {
    const data = g.createImageData(w, h);
    for (let i = 0; i < data.data.length; i += 4) {
      const n = 30 + rand() * 190;
      data.data[i] = data.data[i + 1] = data.data[i + 2] = n;
      data.data[i + 3] = 170;
    }
    g.putImageData(data, 0, 0);
    for (let i = 0; i < 75000; i++) {
      const x = rand() * w,
        y = rand() * h;
      const a = rand() * TAU + Math.sin(y * 0.08);
      const len = 2 + rand() ** 3 * 12;
      g.strokeStyle = i % 2 ? "#38401169" : "#fcffdc9e";
      g.lineWidth = 0.4 + rand() * 1.45;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
      g.stroke();
    }
  });
}

function rim() {
  const rand = random(361);
  return surface(2 * S + 48, 2 * S + 48, (g) => {
    g.translate(S + 24, S + 24);
    for (let i = 0; i < 9700; i++) {
      const a = rand() * TAU,
        len = 1 + rand() ** 3 * 11;
      g.save();
      g.rotate(a);
      g.strokeStyle = Math.sin(a) < 0.1 ? (i % 2 ? "#feffb5af" : "#e4f33caa") : "#a8b61b8f";
      g.lineWidth = 0.35 + rand() * 1.1;
      g.beginPath();
      g.moveTo(S - 5, 0);
      g.quadraticCurveTo(S + len * 0.6, rand() * 8 - 4, S + len, rand() * 14 - 7);
      g.stroke();
      g.restore();
    }
  });
}

export function makeBall() {
  const texture = fuzz(),
    halo = rim();
  return function draw(g, c) {
    const { x, y, r, t } = c;
    const spin =
      t < 0 ? t * -6 : t * 37 - Math.max(0, t - contacts[0]) * 5 - Math.max(0, t - contacts[1]) * 6;
    const impact = Math.exp(-((t / 0.0023) ** 2));
    const squash = Math.max(...contacts.map((time) => 1 - ease(0, 0.006, Math.abs(t - time))));
    g.save();
    g.translate(x, y + squash * r * 0.135);
    g.scale((r / S) * (1 + 0.07 * impact + 0.082 * squash), (r / S) * (1 + 0.055 * impact - 0.135 * squash));
    g.drawImage(halo, -S - 24, -S - 24);
    g.beginPath();
    g.arc(0, 0, S, 0, TAU);
    g.clip();
    g.fillStyle = gradient(g.createRadialGradient(-S * 0.39, -S * 0.61, 0, -S * 0.3, -S * 0.46, S * 1.52), [
      [0, "#f4ff72"],
      [0.26, "#dff73a"],
      [0.54, "#c6da1a"],
      [0.71, "#a4b608"],
      [0.87, "#86900b"],
      [1, "#575207"],
    ]);
    g.fillRect(-S, -S, 2 * S, 2 * S);
    stitch(g, spin, c);
    // Le fibre seguono la rotazione, le luci restano orientate verso i riflettori.
    g.save();
    g.rotate(Math.sin(spin) * 0.47 + c.a * 0.26);
    g.globalCompositeOperation = "hard-light";
    g.globalAlpha = 0.34;
    g.drawImage(texture, -S, -S, 2 * S, 2 * S);
    g.globalAlpha = 0.19;
    g.drawImage(texture, -S * 2 + Math.sin(spin) * S * 0.78, -S * 2 + Math.cos(spin) * S * 0.8, S * 4, S * 4);
    g.restore();
    g.fillStyle = gradient(
      g.createRadialGradient(-S * 0.41, -S * 0.72, S * 0.17, -S * 0.44, -S * 0.69, S * 1.68),
      [
        [0, "#ffffed18"],
        [0.4, "#5f732000"],
        [0.61, "#25330048"],
        [0.78, "#1b2601ad"],
        [0.92, "#271805a8"],
        [1, "#de7c343f"],
      ],
    );
    g.fillRect(-S, -S, 2 * S, 2 * S);
    spot(g, S * 0.99, -S * 0.29, S * 0.31, S * 0.94, [
      [0, "#fbffbba0"],
      [1, "#eaff7c00"],
    ]);
    g.fillStyle = gradient(g.createRadialGradient(0, 0, 0.81 * S, 0, 0, S), [
      [0, "#ffffbf00"],
      [0.63, "#feffae20"],
      [0.91, "#ffffb960"],
      [1, "#faffc29a"],
    ]);
    g.fillRect(-S, -S, 2 * S, 2 * S);
    g.restore();
  };
}
