import { R, contacts, position, startZ, ease } from "./flight.js";
import { vertex, common, ground, felt, composite } from "./optics.js";
import { frame } from "./frame.js";

function compile(gl, type, source) {
  const part = gl.createShader(type);
  gl.shaderSource(part, source);
  gl.compileShader(part);
  if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(part));
  return part;
}

function texture(gl, unit, image, mirror) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, mirror ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
}

const prints = contacts.map(position);
export function createRenderer(layer, court, materials) {
  const gl = layer.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false });
  if (!gl) return null;
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, common + ground + felt + frame + composite));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const u = {};
  for (const name of [
    "size",
    "camera",
    "eye",
    "ball",
    "shot",
    "spin",
    "focus",
    "stands",
    "dirt",
    "wool",
    "head",
    "grip",
    "print1",
    "print2",
  ]) {
    u[name] = gl.getUniformLocation(program, name);
  }
  texture(gl, 0, court, false);
  gl.uniform1i(u.stands, 0);
  texture(gl, 1, materials[0], true);
  gl.uniform1i(u.dirt, 1);
  texture(gl, 2, materials[1], true);
  gl.uniform1i(u.wool, 2);
  return function render(c, w, h, width, height) {
    if (layer.width !== width || layer.height !== height) {
      layer.width = width;
      layer.height = height;
      gl.viewport(0, 0, width, height);
    }
    const { p, t, a, el, eye, ball } = c;
    const ca = Math.cos(a),
      sa = Math.sin(a),
      ce = Math.cos(el),
      se = Math.sin(el);
    gl.uniformMatrix3fv(u.camera, false, [ca, 0, -sa, -sa * se, ce, -ca * se, sa * ce, se, ca * ce]);
    gl.uniform2f(u.size, width, height);
    gl.uniform3f(u.eye, eye.x, eye.y, eye.z);
    gl.uniform3f(u.ball, ball.x, ball.y, ball.z);
    gl.uniform4f(u.focus, c.x / w, c.y / h, c.r / h, c.d);
    gl.uniform4f(u.shot, a, el, p, t);
    const spin =
      t < 0 ? t * -6 : t * 37 - Math.max(0, t - contacts[0]) * 5 - Math.max(0, t - contacts[1]) * 6;
    const squash = Math.max(...contacts.map((time) => 1 - ease(0, 0.006, Math.abs(t - time))));
    gl.uniform3f(u.spin, spin, Math.exp(-((t / 0.0023) ** 2)), squash);
    const swing = 15 * t,
      side = Math.sin(swing);
    gl.uniform4f(u.head, -1.05 * side, 1.28 + 8.45 * t, startZ - R + 0.79 * side, -1.33 * swing);
    gl.uniform2f(u.grip, -0.64 + swing * 0.75, Math.exp(-((t / 0.0026) ** 2)));
    prints.forEach(({ x, z }, i) =>
      gl.uniform4f(i ? u.print2 : u.print1, x, z, ease(0, 0.004, t - contacts[i]), 0),
    );
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
