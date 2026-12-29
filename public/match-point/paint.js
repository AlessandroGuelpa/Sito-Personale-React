export const TAU = Math.PI * 2;

export function random(seed) {
  return () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function surface(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw?.(c.getContext("2d"), w, h);
  return c;
}

export function gradient(g, colors) {
  for (const [stop, value] of colors) g.addColorStop(stop, value);
  return g;
}

export function spot(g, x, y, rx, ry, colors) {
  g.save();
  g.translate(x, y);
  g.scale(rx, ry);
  g.fillStyle = gradient(g.createRadialGradient(0, 0, 0, 0, 0, 1), colors);
  g.fillRect(-1, -1, 2, 2);
  g.restore();
}

export function line(g, a, b, color, size) {
  g.strokeStyle = color;
  g.lineWidth = size;
  g.beginPath();
  g.moveTo(a.x, a.y);
  g.lineTo(b.x, b.y);
  g.stroke();
}
