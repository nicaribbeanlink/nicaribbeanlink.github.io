// One camera path for the full document. Distance is measured in chapters.
type Context = CanvasRenderingContext2D;
export type Art = {
  coast: HTMLImageElement;
  river: HTMLImageElement;
  dusk: HTMLImageElement;
  boat: HTMLImageElement;
};
const { sin, cos, min, max } = Math;
export const clamp = (n: number) => min(1, max(0, n));

const smooth = (x: number) => {
  const v = clamp(x);
  return v * v * (3 - 2 * v);
};
const fade = (p: number, a: number, b: number) => smooth((p - a) / (b - a));
export function pose(w: number, h: number, mobile: boolean, p: number) {
  const depart = fade(p, 0, 1);
  const sun = fade(p, 4.15, 5.83);
  const river = fade(p, 2.1, 3.38);
  const swell = 8.3 * p;
  // A very wide phone viewport needs extra clearance below the river banks.
  const panoramic = fade(w / h, 3, 6);
  const calm = 1 - 0.42 * river - 0.32 * sun;
  const portrait = mobile && h >= w;
  const size =
    (portrait ? min(w * 0.57, h * 0.36) : min(w * 0.306, h * 0.61)) *
    (0.96 - 0.11 * depart - 0.22 * sun);
  const x = portrait
    ? w * (0.375 + 0.051 * p + 0.015 * sun)
    : w * (0.693 + 0.024 * p + 0.012 * sun);
  const waterline = portrait
    ? h * (0.403 - 0.011 * depart + 0.012 * cos(2.1 * p) * calm - 0.016 * sun)
    : h *
    (0.693 -
      0.08 * depart +
      0.037 * cos(2.1 * p) * calm +
      0.045 * panoramic * sun -
      0.115 * sun);
  const heave = size * 0.006 * calm * (sin(swell) + 0.42 * sin(swell * 1.79));
  return {
    size,
    x,
    y: waterline + heave,
    angle: 0.018 * cos(p * 2.8) + 0.009 * calm * sin(swell * 1.15),
    river,
    sun,
    depart,
  };
}
// Stable, seeded foam distribution keeps frames coherent in either direction.
let seed = 472;
function noise() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const foam = Array.from({ length: 940 }, () => [
  noise(),
  noise() - 0.5,
  noise(),
  noise(),
]);
const glints = Array.from({ length: 155 }, () => [noise(), noise(), noise()]);
function landscape(
  c: Context,
  img: HTMLImageElement,
  w: number,
  h: number,
  u: number,
  t: number,
  opacity: number,
  mobile: boolean,
  horizon: number,
  quiet: number,
) {
  if (!opacity || !img.naturalWidth) return;
  // Map each photograph's waterline to a common camera height. Pan continuously
  // in one direction. Variable crop preserves the original aspect ratio.
  const wide = fade(w / h, 2.3, 5);
  // Each source now has enough sky to place its horizon at the same height.
  const aim = 0.2 + 0.055 * wide;
  const approach = quiet === 0 ? fade(u, 0.49, 1.17) : 0;
  const scale =
    max(
      w / img.naturalWidth,
      (h * aim) / (img.naturalHeight * horizon),
      h / img.naturalHeight,
      (h * (1 - aim)) / (img.naturalHeight * (1 - horizon)),
    ) *
    (1.085 + 0.088 * fade(u, 0, 1.6) + 0.148 * approach);
  const sw = img.naturalWidth * scale,
    sh = img.naturalHeight * scale;
  const pan = mobile && h >= w
    ? 0.64 - 0.15 * fade(u, 0, 1.6) + 0.21 * fade(u, 1.75, 2.76)
    : (0.31 + 0.49 * fade(u, 0, 2.76)) * (1 - 0.86 * approach);
  const x = -(sw - w) * pan;
  const y = -min(sh - h, max(0, sh * horizon - h * aim));
  c.globalAlpha = opacity;
  // Align strips to device pixels to avoid seams at fractional display scales.
  const density = c.canvas.height / h;
  const split = Math.min(
    h,
    Math.round(
      Math.min(0.66 * h, Math.max(0.36 * h, y + 0.412 * sh)) * density,
    ) / density,
  );
  c.drawImage(
    img,
    0,
    0,
    img.naturalWidth,
    (split - y) / scale,
    x,
    y,
    sw,
    split - y,
  );
  // The foreground current travels faster than the horizon. Leave the banks untouched.
  const start = split;
  const step = Math.max(1, Math.round((mobile ? 5 : 7) * density)) / density;
  for (let line = start; line < h; line += step) {
    const depth = (line - start) / (h - start);
    const drift =
      (1 - 0.52 * quiet) *
      depth *
      (sin(9 * depth + t * 0.71 + u * 12) * 1.65 +
        sin(line * 0.156 + t * 1.33) +
        sin(u * 3) *
          min(33, w * 0.032, Math.max(0, Math.min(-x, sw - w + x) - 4)));
    const lift =
      (1 - 0.46 * quiet) *
      depth *
      (0.98 * sin(53 * depth + t + u * 16) + 0.6 * cos(line * 0.19 - t * 0.8));
    const top = Math.round(line * density) / density;
    const from = (top - y + lift) / scale;
    const sample = Math.max(
      0,
      Math.min(from, img.naturalHeight - step / scale),
    );
    c.drawImage(
      img,
      0,
      sample,
      img.naturalWidth,
      step / scale,
      x + drift,
      top,
      sw,
      step,
    );
  }
  c.globalAlpha = 1;
}
function wake(
  c: Context,
  phase: number,
  power: number,
  mobile: boolean,
  surge: number,
) {
  c.save();
  // Vary the plume relative to the propeller, never the centre of the boat.
  c.translate(-0.423, 0.05);
  c.scale(0.84 + 0.38 * surge, 0.76 + 0.26 * power);
  c.translate(0.423, -0.05);
  const mist = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  mist.addColorStop(0, "rgba(214,255,251,.62)");
  mist.addColorStop(1, "rgba(164,247,246,0)");
  c.fillStyle = mist;
  const count = mobile ? 10 : 15;
  for (let j = 0; j < count; j++) {
    const f = j / count;
    const r = 0.1 + 0.11 * f;
    c.save();
    c.translate(-0.435 - f * 1.05, 0.05 + 0.14 * f + 0.005 * sin(j + phase));
    c.scale(r, r * (0.37 + 0.27 * f));
    c.globalAlpha = (1 - f) * power;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  c.fillStyle = "#f2ffff";
  for (let i = 0; i < foam.length; i += mobile ? 2 : 1) {
    const [a, b, d, e] = foam[i];
    const f = (a + phase * 0.24) % 1;
    const r = 0.002 + 0.009 * d;
    const side = e < 0.5 ? -1 : 1;
    const spread = (e < 0.76 ? side * 0.079 : 0) + b * 0.103;
    const x = -0.41 - f * 1.32;
    const y =
      0.051 +
      f * 0.168 +
      spread * (0.19 + f * 1.52) +
      0.009 * sin(f * 42 + phase + b * 4);
    c.globalAlpha = (1 - f) ** 1.45 * (0.26 + d * 0.7) * power;
    c.fillRect(x, y, r * 2.4, r * 0.68);
  }
  c.restore();
}
// A single reusable transparent buffer lets the banks enter from the edges
// before the channel closes at the centre. The foreground water changes later.
const buffers = new WeakMap<Context, Context>();
function layerFor(c: Context) {
  let layer = buffers.get(c);
  if (!layer && c.canvas.ownerDocument) {
    layer =
      c.canvas.ownerDocument.createElement("canvas").getContext("2d") ??
      undefined;
    if (layer) buffers.set(c, layer);
  }
  if (
    layer &&
    (layer.canvas.width !== c.canvas.width ||
      layer.canvas.height !== c.canvas.height)
  ) {
    layer.canvas.width = c.canvas.width;
    layer.canvas.height = c.canvas.height;
  }
  return layer;
}
function transition(
  c: Context,
  img: HTMLImageElement,
  w: number,
  h: number,
  u: number,
  t: number,
  amount: number,
  mobile: boolean,
  horizon: number,
  quiet: number,
  opening: boolean,
) {
  if (amount <= 0) return;
  const layer = amount < 1 ? layerFor(c) : undefined;
  if (!layer) {
    landscape(c, img, w, h, u, t, amount, mobile, horizon, quiet);
    return;
  }
  layer.setTransform(c.canvas.width / w, 0, 0, c.canvas.height / h, 0, 0);
  layer.clearRect(0, 0, w, h);
  landscape(layer, img, w, h, u, t, 1, mobile, horizon, quiet);
  layer.save();
  layer.globalCompositeOperation = "destination-in";
  const mask = layer.createLinearGradient(0, 0, w, 0);
  // Approach through the opening in the trees, then open outward on arrival.
  const centre = mobile ? 0.53 : 0.69;
  for (let i = 0; i <= 64; i++) {
    const x = i / 64;
    const edge = Math.abs(x - centre) / (x < centre ? centre : 1 - centre);
    // Keep the banks opaque except along a soft moving boundary. Ease
    // the central channel separately to avoid a second ghost shoreline.
    const bank = opening ? edge : 1 - edge;
    const span = 0.27 + 0.09 * (1 - edge);
    const delay = bank * (1 - span);
    mask.addColorStop(x, `rgba(0,0,0,${fade(amount, delay, delay + span)})`);
  }
  layer.fillStyle = mask;
  layer.fillRect(0, 0, w, h);
  const water = layer.createLinearGradient(0, h * 0.29, 0, h * 0.64);
  water.addColorStop(0, "rgba(0,0,0,1)");
  water.addColorStop(
    1,
    `rgba(0,0,0,${0.16 + 0.84 * fade(amount, 0.08, 0.94)})`,
  );
  layer.fillStyle = water;
  layer.fillRect(0, 0, w, h);
  layer.restore();
  c.drawImage(layer.canvas, 0, 0, w, h);
}

export function drawSea(
  c: Context,
  art: Art,
  w: number,
  h: number,
  mobile: boolean,
  p: number,
  speed = 0,
) {
  const { size, x, y, angle, river, sun } = pose(w, h, mobile, p);
  const t = 3.7 * p;
  const u = p * 0.46;
  // Do not re-paint hidden scenery after a dissolve.
  const arrival = art.dusk.naturalWidth ? sun : 0;
  const channel = art.river.naturalWidth ? river : 0;
  if (channel < 1 && arrival < 1)
    landscape(c, art.coast, w, h, u, t, 1, mobile, 0.186, 0);
  if (arrival < 1)
    transition(c, art.river, w, h, u, t, channel, mobile, 0.257, 1, false);
  transition(c, art.dusk, w, h, u, t, arrival, mobile, 0.277, 0.73, true);
  const blue = fade(p, 0.65, 1.95) * (1 - fade(p, 2.38, 3.18));
  if (blue > 0) {
    const depth = c.createLinearGradient(0, h * 0.29, 0, h);
    depth.addColorStop(0, "rgba(0,73,139,0)");
    depth.addColorStop(1, "rgba(0,54,128,.52)");
    c.globalAlpha = blue;
    c.fillStyle = depth;
    c.fillRect(0, 0, w, h);
  }
  if (arrival > 0) {
    const warmth = c.createLinearGradient(0, h * 0.12, 0, h);
    warmth.addColorStop(0, "rgba(255,163,80,.14)");
    warmth.addColorStop(1, "rgba(255,170,73,0)");
    c.globalAlpha = arrival;
    c.fillStyle = warmth;
    c.fillRect(0, 0, w, h);
  }
  c.fillStyle = "#fff9dc";
  for (const [a, b, d] of glints) {
    const flicker = max(
      0,
      cos(t * (0.65 + 1.3 * d) + a * 131 + b * 42 + u * 11),
    );
    c.globalAlpha = flicker ** 9 * (0.48 - 0.21 * channel + 0.16 * arrival);
    c.fillRect(
      a * w - 12 * sin(u * 2 + b) + 1.5 * cos(t + a * 8),
      h * (0.44 + 0.56 * b),
      1 + d * 5,
      0.55 + b,
    );
  }
  c.globalAlpha = 1;
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size, size);
  const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 0.54);
  shadow.addColorStop(0, "rgba(0,31,37,.82)");
  shadow.addColorStop(0.73, "rgba(0,44,51,.48)");
  shadow.addColorStop(1, "rgba(0,40,47,0)");
  c.save();
  c.translate(-0.027, 0.015);
  c.rotate(-0.129);
  c.scale(1, 0.245);
  c.fillStyle = shadow;
  c.fillRect(-0.55, -0.55, 1.1, 1.1);
  c.restore();
  // Broken reflection compressed below the waterline.
  c.save();
  c.rotate(-0.12);
  c.scale(1, -0.35);
  c.globalAlpha = 0.16;
  c.drawImage(art.boat, -0.5, -0.36, 1, 0.417);
  c.restore();
  const surge = clamp(Math.abs(speed)) * (1 - 0.32 * river) * (1 - 0.62 * sun);
  const power = (0.65 + 0.35 * surge) * (1 - 0.21 * river - 0.42 * sun);
  const phase = 5.1 * p;
  wake(c, phase, power, mobile, surge);
  c.globalAlpha = 1;
  // Keep the travel path reversible. A small trim under acceleration pivots at the stern.
  c.save();
  c.translate(-0.42, 0.05);
  c.rotate(-0.006 * surge);
  c.translate(0.42, -0.05);
  c.drawImage(art.boat, -0.5, -0.34, 1, 0.417);
  c.restore();
  // Spray at bow and wetted hull, thinning as the taxi reaches the jetty.
  c.fillStyle = "#f4ffff";
  for (let i = 0; i < 340; i += mobile ? 2 : 1) {
    const [a, b, d] = foam[i],
      f = (a + 0.32 * phase) % 1;
    const edge = 0.38 - 0.82 * f;
    const surface = 0.041 - 0.07 * (1 - f) - 0.041 * (1 - f) ** 5;
    const crest = (0.011 + 0.023 * (1 - f) ** 3) * (0.74 + surge * 0.64);
    c.globalAlpha = (0.25 + 0.68 * d) * power;
    c.fillRect(
      edge,
      surface + b * crest * 1.8 + 0.004 * sin(phase * 3 + f * 37),
      0.004 + 0.013 * d,
      0.002 + 0.005 * d,
    );
  }
  c.restore();
}
