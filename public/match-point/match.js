import { createScene } from "./scene.js";

const canvas = document.getElementById("scene");
const sections = Array.from(document.querySelectorAll("section"));
const steps = Array.from(document.querySelectorAll("nav button"));
const play = document.getElementById("play");
const caption = play.querySelector(".label");
const next = document.getElementById("next");
const bar = document.getElementById("progress");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const last = steps.length - 1;
const clamp = (x, max = 1) => Math.min(max, Math.max(0, x));

document.getElementById("reserve").addEventListener("click", () => {
  document.getElementById("message").textContent = "Bozza · Il modulo di iscrizione sarà disponibile qui.";
});

const scene = await createScene(canvas);
document.body.classList.add("ready");
document.querySelector("footer").hidden = false;

let limit,
  target,
  progress,
  previous,
  frame,
  playing = false,
  current = -1;
const fromScroll = () => last * clamp(scrollY / limit);
const request = () => {
  if (!frame) frame = requestAnimationFrame(animate);
};

function render() {
  const active = Math.round(progress);
  const reduced = motion.matches;
  if (active !== current) {
    steps.forEach((step, i) => {
      if (i === active) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
      sections[i].classList.toggle("active", active === i);
      sections[i].inert = active !== i;
    });
    current = active;
  }
  sections.forEach((section, i) => {
    const delta = i - progress;
    const span = i === 0 ? 0.225 : i === 1 && delta > 0 ? 0.37 : i === 3 && delta > 0 ? 0.352 : 0.5;
    const alpha = clamp((span - Math.abs(delta)) * (i === 0 ? 7.5 : 5.2));
    section.style.opacity = reduced ? Number(active === i) : alpha * alpha * (3 - 2 * alpha);
    section.style.transform = reduced ? "" : "translate3d(0," + delta * 21 + "svh,0)";
  });
  const ended = progress >= last - 0.001;
  const label = playing ? "Pausa" : ended ? "Rivedi" : "Riproduci";
  if (label !== caption.textContent) {
    caption.textContent = label;
    play.setAttribute("aria-label", label + " · animazione");
    play.className = playing ? "running" : ended ? "ended" : "";
  }
  next.disabled = playing || active === last || (innerWidth <= innerHeight && progress > 0.13);
  bar.style.transform = "scaleX(" + progress / last + ")";
  scene.draw(reduced ? active : progress, !reduced && (playing || progress !== target));
}

// Un solo orologio per scena, testi e punteggio. Nessun frame se la pagina è ferma.
function animate(now) {
  frame = 0;
  const dt = Math.min(100, now - previous || 16);
  previous = now;
  if (playing) {
    target = progress = Math.min(last, progress + dt / 3900);
    scrollTo(0, (limit * progress) / last);
    if (progress === last) playing = false;
  } else {
    progress += (target - progress) * (1 - Math.exp(-dt / 76));
    if (motion.matches || Math.abs(target - progress) < 0.00018) progress = target;
  }
  scene.updateQuality(dt);
  render();
  if (playing || progress !== target) request();
}

function resize() {
  limit = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  progress = target = fromScroll();
  scene.resize();
  request();
}

function pause() {
  if (!playing) return;
  playing = false;
  target = fromScroll();
  request();
}

function jump(index) {
  pause();
  scrollTo({ top: (limit * index) / last, behavior: motion.matches ? "instant" : "smooth" });
}

play.addEventListener("click", () => {
  if (playing) return pause();
  if (progress > last - 0.001) progress = 0;
  previous = performance.now();
  playing = true;
  request();
});
steps.forEach((button, i) => button.addEventListener("click", () => jump(i)));
next.addEventListener("click", () => jump(current + 1));
addEventListener(
  "scroll",
  () => {
    if (playing && Math.abs(scrollY - (limit * progress) / last) < 2) return;
    playing = false;
    target = fromScroll();
    request();
  },
  { passive: true },
);
for (const event of ["wheel", "touchstart", "pointerdown"]) {
  addEventListener(
    event,
    (e) => {
      if (!play.contains(e.target)) pause();
    },
    { passive: true },
  );
}
addEventListener("keydown", (e) => {
  if (
    ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Escape"].includes(e.key) &&
    e.target !== play
  )
    pause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
motion.addEventListener("change", () => {
  pause();
  resize();
});
addEventListener("resize", resize);
addEventListener("pageshow", resize);
resize();
