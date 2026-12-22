// The early access link. Every "Get early access" button uses this.
// TODO: replace this placeholder with the real signup link.
const SIGNUP_URL = "https://example.com/REPLACE-WITH-SIGNUP-LINK";

document.querySelectorAll("[data-signup]").forEach((link) => {
  link.href = SIGNUP_URL;
});

document.getElementById("year").textContent = new Date().getFullYear();

// Hero: every few seconds, cut to a different phone.
const CUT_EVERY_MS = 3200;
const CUT_ORDER = [0, 2, 1, 3];

const stage = document.getElementById("stage");
const feeds = [".phone", ".wires path", ".screen .view"].map((selector) => [
  ...stage.querySelectorAll(selector),
]);
const pauseButton = stage.querySelector(".pause");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let step = 0;
let paused = false;
let timer;

function cut() {
  step = (step + 1) % CUT_ORDER.length;
  feeds.forEach((group) =>
    group.forEach((el, i) => el.classList.toggle("is-active", i === CUT_ORDER[step]))
  );
}

function update() {
  clearInterval(timer);
  pauseButton.hidden = reducedMotion.matches;
  pauseButton.setAttribute("aria-label", paused ? "Play animations" : "Pause animations");
  document.documentElement.classList.toggle("is-paused", paused);
  if (!paused && !reducedMotion.matches && !document.hidden) {
    timer = setInterval(cut, CUT_EVERY_MS);
  }
}

pauseButton.addEventListener("click", () => {
  paused = !paused;
  update();
});
reducedMotion.addEventListener("change", update);
document.addEventListener("visibilitychange", update);
update();
