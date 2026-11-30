import type { Appearance } from "@/lib/theme";

type Particle = (x: number, y: number, options?: Record<string, number>) => void;

export type SakugaFx = {
  calm: boolean;
  setSurface: (surface: HTMLDialogElement | null) => boolean;
} & Record<"ring" | "ticks" | "kira" | "lines" | "puff" | "shards" | "splash" | "slash" | "donut" | "burst" | "wob", Particle>;

declare global {
  interface Window {
    SakugaFX?: SakugaFx;
  }
}

const recipes: Record<Appearance, (fx: SakugaFx, x: number, y: number) => void> = {
  classic(fx, x, y) {
    fx.ring(x, y, { rx: 16, ry: 10, w: 2, life: .28 });
    fx.ticks(x, y - 5, { n: 3, r: 5, len: 7, life: .22 });
  },
  anime(fx, x, y) {
    fx.kira(x - 10, y + 3, { r: 7, life: .34 });
    fx.kira(x + 13, y - 9, { r: 5, life: .28 });
    fx.lines(x, y, { n: 3, dir: 0, len: 12, spread: 6, life: .18 });
  },
  science(fx, x, y) {
    fx.ring(x, y, { rx: 22, ry: 7, w: 2, life: .34 });
    fx.donut(x + 7, y - 7, { r: 7, vx: 25, vy: -40, life: .42 });
    fx.donut(x - 8, y, { r: 5, vx: -20, vy: -23, life: .33 });
  },
  leaf(fx, x, y) {
    fx.puff(x - 6, y + 2, { n: 2, size: 5, vx: -22, vy: -10, life: .32 });
    fx.shards(x, y, { n: 5, speed: 60, grav: 35, size: 3, dir: -1, arc: 1.5, life: .45 });
  },
  sail(fx, x, y) {
    fx.splash(x, y + 2, { w: 22, h: 13, life: .36 });
    fx.ring(x + 3, y + 5, { rx: 24, ry: 5, life: .34, w: 1.5 });
  },
  sand(fx, x, y) {
    fx.puff(x, y + 4, { n: 3, size: 4, vx: 46, vy: -7, spread: 1.3, life: .37 });
    fx.lines(x - 12, y + 5, { dir: -.2, n: 4, len: 17, spread: 8, life: .28 });
  },
  night(fx, x, y) {
    fx.slash(x + 8, y - 4, { len: 23, thick: 2.5, ang: -.65, life: .34 });
    fx.kira(x, y, { r: 8, life: .43 });
    fx.kira(x + 14, y - 11, { r: 5, life: .34 });
  },
  "demon-tide"(fx, x, y) {
    fx.slash(x, y, { len: 40, thick: 5, ang: -.37, life: .43 });
    fx.splash(x + 9, y + 3, { w: 22, h: 10, life: .34 });
    fx.ring(x - 4, y + 4, { rx: 25, ry: 8, w: 1.6, life: .42 });
  },
  "demon-flame"(fx, x, y) {
    fx.slash(x + 1, y - 5, { len: 35, thick: 7, ang: -1.19, life: .35 });
    fx.shards(x + 4, y - 2, { n: 6, size: 3, speed: 85, dir: -1.65, arc: 1.1, grav: 28, life: .48 });
    fx.puff(x - 7, y + 6, { n: 2, size: 4, vy: -19, life: .31 });
  },
  "jujutsu-veil"(fx, x, y) {
    fx.ring(x, y, { rx: 21, ry: 17, w: 2, life: .42 });
    fx.ring(x, y, { rx: 14, ry: 6, w: 1, life: .34 });
    fx.burst(x, y, { r: 9, spikes: 6, life: .26 });
  },
  "jujutsu-spark"(fx, x, y) {
    fx.slash(x - 6, y + 3, { len: 22, ang: -.75, thick: 2.9, life: .23 });
    fx.slash(x + 6, y - 4, { len: 25, ang: .28, thick: 2.6, life: .26 });
    fx.ticks(x, y, { n: 4, dir: 0, r: 9, len: 10, fan: 1.3, life: .23 });
  },
  bocchi(fx, x, y) {
    fx.kira(x - 5, y, { r: 4, life: .22 });
    fx.lines(x + 3, y - 5, { n: 2, dir: -.6, len: 8, spread: 4, life: .2 });
  },
  deku(fx, x, y) {
    fx.ticks(x, y, { n: 3, r: 7, len: 7, dir: -.9, life: .23 });
    fx.kira(x + 8, y - 5, { r: 4, life: .21 });
  },
  haikyu(fx, x, y) {
    fx.ring(x, y - 2, { rx: 12, ry: 5, w: 1.5, life: .24 });
    fx.lines(x - 5, y + 3, { n: 2, dir: -.35, len: 8, spread: 3, life: .18 });
  },
  frieren(fx, x, y) {
    fx.kira(x - 5, y + 2, { r: 4, life: .28 });
    fx.kira(x + 8, y - 6, { r: 3, life: .22 });
    fx.ring(x, y, { rx: 10, ry: 5, w: 1, life: .23 });
  },
  solo(fx, x, y) {
    fx.slash(x, y, { len: 19, thick: 2, ang: -.48, life: .21 });
    fx.ticks(x + 5, y - 4, { n: 2, r: 3, len: 5, life: .19, dir: -.65 });
  },
  "blue-lock"(fx, x, y) {
    fx.lines(x - 7, y + 2, { n: 2, dir: -.47, len: 15, spread: 3, life: .24 });
    fx.ticks(x + 5, y - 3, { n: 3, r: 6, len: 4, life: .26 });
  },
  "spy-family"(fx, x, y) {
    fx.burst(x + 1, y - 3, { r: 7, spikes: 5, life: .26 });
    fx.kira(x + 9, y + 2, { r: 3, life: .21 });
  },
  dandadan(fx, x, y) {
    fx.ring(x - 4, y, { rx: 7, ry: 5, w: 1, life: .22 });
    fx.ring(x + 4, y - 2, { rx: 14, ry: 8, w: 1, life: .3 });
    fx.lines(x + 2, y, { n: 2, dir: -.2, len: 7, spread: 3, life: .19 });
  },
  apothecary(fx, x, y) {
    fx.shards(x - 3, y, { n: 3, speed: 35, grav: 18, size: 2, dir: -1.2, arc: 1.1, life: .31 });
    fx.donut(x + 7, y - 4, { r: 4, vx: 8, vy: -18, life: .27 });
  },
  chainsaw(fx, x, y) {
    fx.lines(x - 4, y + 2, { n: 3, dir: -.45, len: 7, spread: 3, life: .18 });
    fx.shards(x + 5, y - 3, { n: 3, dir: -1.2, arc: .7, size: 2, speed: 38, grav: 22, life: .25 });
  },
  gachiakuta(fx, x, y) {
    fx.puff(x - 6, y + 3, { n: 2, size: 3, vx: -14, vy: -13, life: .22 });
    fx.slash(x + 2, y, { len: 13, thick: 2.4, ang: -.33, life: .19 });
  },
  kaiju(fx, x, y) {
    fx.ticks(x, y, { n: 4, r: 11, len: 4, life: .21 });
    fx.ring(x, y, { rx: 9, ry: 9, w: 1.2, life: .28 });
  },
  "witch-hat"(fx, x, y) {
    fx.ring(x, y + 1, { rx: 12, ry: 7, w: 1, life: .32 });
    fx.kira(x - 7, y - 8, { r: 4, life: .3 });
    fx.donut(x + 8, y - 1, { r: 3, vx: 8, vy: -14, life: .23 });
  },
  sakamoto(fx, x, y) {
    fx.lines(x, y - 2, { n: 2, dir: .36, len: 10, spread: 4, life: .2 });
    fx.ticks(x + 6, y + 3, { n: 2, dir: 1, r: 5, len: 4, life: .19 });
  },
  "shadow-realm"(fx, x, y) {
    fx.kira(x + 1, y - 9, { r: 4, life: .23 });
    fx.slash(x - 6, y + 2, { len: 12, thick: 1.5, ang: -.85, life: .21 });
    fx.slash(x + 6, y + 1, { len: 11, thick: 1.5, ang: .62, life: .23 });
  },
  "ai-chatgpt"(fx, x, y) {
    fx.ring(x - 3, y - 2, { rx: 8, ry: 5, w: 1, life: .22 });
    fx.ring(x + 4, y + 2, { rx: 10, ry: 6, w: 1, life: .27 });
  },
  "ai-claude"(fx, x, y) {
    fx.ticks(x - 4, y + 2, { n: 3, dir: -.35, r: 5, len: 3, life: .21 });
    fx.shards(x + 5, y - 2, { n: 3, speed: 25, dir: -1.6, arc: .55, size: 2, life: .26 });
  },
  "ai-deepseek"(fx, x, y) {
    fx.ring(x - 3, y, { rx: 8, ry: 5, w: 1, life: .22 });
    fx.ring(x + 5, y, { rx: 15, ry: 8, w: 1.2, life: .31 });
  },
  "ai-gemini"(fx, x, y) {
    fx.kira(x, y - 3, { r: 7, life: .28 });
    fx.kira(x + 10, y + 4, { r: 2.5, life: .2 });
  },
  "ai-grok"(fx, x, y) {
    fx.slash(x, y + 1, { len: 20, thick: 1.7, ang: -.7, life: .23 });
    fx.ring(x + 3, y, { rx: 7, ry: 5, w: 1, life: .2 });
  },
};

export function playThemeEffect(appearance: Appearance, action: HTMLElement, x: number, y: number) {
  const fx = window.SakugaFX;
  if (!fx || fx.calm) return false;
  if (!fx.setSurface(action.closest<HTMLDialogElement>("dialog[open]"))) return false;
  const pageX = x + window.scrollX;
  const pageY = y + window.scrollY;
  recipes[appearance](fx, pageX, pageY);
  if (action.dataset.studyAction === "locale") {
    fx.kira(pageX + (action.lang === "vi" ? 14 : -14), pageY - 7, { r: 4, life: .24 });
  }
  return true;
}
