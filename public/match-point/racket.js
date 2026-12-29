import { R, startZ, ease } from "./flight.js";
import { TAU, gradient, line, spot } from "./paint.js";

// Angolo e traslazione del piatto seguono lo stesso arco anche dopo l'impatto.
// La mano è fuori campo, oltre il manico.
export function racket(g, c) {
  const { t, project } = c;
  if (t > 0.036) return;
  const swing = 15 * t;
  const wrist = -0.64 + swing * 0.75;
  const side = Math.sin(-1.33 * swing),
    front = Math.cos(-1.33 * swing);
  const x = -1.05 * Math.sin(swing),
    y = 1.28 + 8.45 * t;
  const z = startZ - R + 0.79 * Math.sin(swing);
  const compression = Math.exp(-((t / 0.0026) ** 2));
  function point(u, v, depth = 0) {
    const right = Math.cos(wrist) * u + Math.sin(wrist) * v;
    const up = Math.cos(wrist) * v - Math.sin(wrist) * u;
    return project(x + front * right + side * depth, y + up, z - side * right + front * depth);
  }
  const center = point(0, 0),
    scale = center.k;
  const rx = 0.131,
    ry = 0.169;
  const color = (a, b, colors) => gradient(g.createLinearGradient(a.x, a.y, b.x, b.y), colors);
  const rod = (a, b, width, paint) => line(g, a, b, paint, width * 0.5 * (a.k + b.k));
  const graphite = [
    [0, "#10141c"],
    [0.23, "#798293"],
    [0.33, "#13202d"],
    [0.56, "#02090f"],
    [0.85, "#161d28"],
    [1, "#899baf"],
  ];
  const upper = point(0, ry),
    lower = point(0, -ry);
  g.save();
  g.globalAlpha = 1 - ease(0.012, 0.036, t);
  g.lineJoin = "round";
  g.lineCap = "round";
  // Corde longitudinali e trasversali. La tensione le riporta in asse dopo il contatto.
  const strings = (count, half, length, vertical) => {
    for (let i = 1; i <= count; i++) {
      const u = ((2 * i) / (count + 1) - 1) * half;
      const extent = Math.sqrt(1 - (u / half) ** 2) * length;
      const pos = (v) => {
        const bend = 0.009 * compression * (1 - (u / half) ** 2 - (v / length) ** 2);
        return vertical ? point(u, v, -bend) : point(v, u, -bend);
      };
      const a = pos(-extent),
        b = pos(extent);
      const paint = color(a, b, [
        [0, "#7f8a94"],
        [0.25, "#fffdf2"],
        [0.6, "#bbbcb0"],
        [1, "#7b8490"],
      ]);
      g.beginPath();
      g.moveTo(a.x, a.y);
      for (let j = 1; j <= 12; j++) {
        const q = pos(extent * (j / 6 - 1));
        g.lineTo(q.x, q.y);
      }
      g.strokeStyle = "#182130ad";
      g.lineWidth = scale * 0.00162;
      g.stroke();
      g.strokeStyle = paint;
      g.lineWidth = Math.max(0.45, scale * 0.00111);
      g.stroke();
    }
  };
  strings(16, rx, ry, true);
  strings(19, ry, rx, false);
  if (Math.abs(t) < 0.017) {
    g.globalAlpha = 0.68 * (1 - ease(0.002, 0.017, Math.abs(t)));
    spot(g, center.x, center.y, scale * 0.057, scale * 0.054, [
      [0, "#050801cf"],
      [1, "#080d0400"],
    ]);
    g.globalAlpha = 1;
  }
  const joint = point(0, -0.303);
  for (const s of [-1, 1]) {
    const a = point(s * 0.085, -0.125);
    rod(a, joint, 0.018, "#080f14");
    rod(a, joint, 0.013, color(a, joint, graphite));
    rod(point(s * 0.09, -0.125), point(s * 0.005, -0.298), 0.002, "#b3dc29");
  }
  const top = point(0, -0.28),
    handle = point(0, -0.344),
    end = point(0, -0.514);
  rod(top, handle, 0.023, "#141d24");
  rod(handle, end, 0.034, "#e8e4d7");
  for (let i = 0; i < 14; i++) {
    const y = -0.345 - i * 0.012;
    rod(point(-0.016, y), point(0.016, y - 0.008), 0.0014, "#929084");
  }
  const oval = (inset, depth, width, paint, start = 0, end = TAU) => {
    g.beginPath();
    const segments = Math.ceil((end - start) * 30);
    for (let i = 0; i <= segments; i++) {
      const a = start + ((end - start) * i) / segments;
      const q = point((rx + inset) * Math.cos(a), (ry + inset) * Math.sin(a), depth);
      g.lineTo(q.x, q.y);
    }
    g.strokeStyle = paint;
    g.lineWidth = width * scale;
    g.stroke();
  };
  // Profilo in carbonio, vernice e passacorde.
  oval(0.006, -0.009, 0.016, "#05090e");
  oval(0.006, -0.005, 0.014, color(upper, lower, graphite));
  oval(0.006, 0.004, 0.015, "#070b10");
  oval(0.006, 0.009, 0.014, color(point(-0.15, 0.095), point(0.1, -0.15), graphite));
  oval(
    0.012,
    0.009,
    0.0014,
    color(upper, lower, [
      [0, "#f1ffff"],
      [0.54, "#9db6c1"],
      [1, "#202332"],
    ]),
  );
  oval(0.0004, 0.009, 0.0023, "#d4f339");
  oval(0.006, 0.01, 0.0065, "#dbfa32", 1.33, 2.1);
  oval(0.006, 0.01, 0.0065, "#b3dc29", 3.9, 4.35);
  for (let i = 0; i < 70; i++) {
    const a = (TAU * i) / 70;
    const q = point((rx + 0.003) * Math.cos(a), (ry + 0.003) * Math.sin(a), 0.002);
    g.fillStyle = "#101319";
    g.beginPath();
    g.arc(q.x, q.y, 0.00148 * q.k, 0, TAU);
    g.fill();
  }
  g.restore();
}
