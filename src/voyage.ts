import { clamp, drawSea } from "./sea";

export type Stop = [number, number];

// Monotone cubic interpolation gives the camera one velocity at each boundary.
// No history or elapsed time is used, including when arriving via a deep link.
export function distance(y: number, stops: Stop[]) {
  const n = stops.length;
  if (y <= stops[0][0]) return stops[0][1];
  if (y >= stops[n - 1][0]) return stops[n - 1][1];
  function slope(i: number) {
    return (stops[i + 1][1] - stops[i][1]) / (stops[i + 1][0] - stops[i][0]);
  }
  function tangent(i: number) {
    if (!i || i === n - 1) return 0;
    const a = slope(i - 1),
      b = slope(i);
    return a * b > 0 ? (2 * a * b) / (a + b) : 0;
  }
  const i = stops.findIndex(([top]) => y < top) - 1;
  const [start, a] = stops[i],
    [end, b] = stops[i + 1];
  const length = end - start,
    t = (y - start) / length;
  return (
    a +
    (b - a) * t * t * (3 - 2 * t) +
    length * t * (1 - t) * ((1 - t) * tangent(i) - t * tangent(i + 1))
  );
}

// Keep the chapter coordinates independent of pixel dimensions.
export function progressAt(y: number, stops: Stop[]) {
  const range = Math.max(1, stops[stops.length - 1][0]);
  return distance(clamp(y / range) * range, stops) / 6;
}
export function positionAt(progress: number, stops: Stop[]) {
  let lo = 0,
    hi = stops[stops.length - 1][0];
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2;
    if (progressAt(mid, stops) < progress) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
export function startVoyage() {
  const get = (id: string) => document.getElementById(id)!;
  const film = document.querySelector<HTMLElement>(".film")!;
  const canvas = film.querySelector("canvas")!;
  const ctx = window.CanvasRenderingContext2D
    ? canvas.getContext("2d", { alpha: false })
    : null;
  const coast = film.querySelector<HTMLImageElement>(".water")!;
  const boat = film.querySelector<HTMLImageElement>(".taxi")!;
  const river = new Image(),
    dusk = new Image();
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const narrow = window.matchMedia?.("(max-width: 900px)");
  const dialog = document.querySelector("dialog")!;
  const header = document.querySelector("header")!;
  const links = Array.from(
    header.querySelectorAll<HTMLAnchorElement>("nav a, .tools a"),
  );
  let stops: Stop[] = [],
    positions: [number, string][] = [];
  let width = 0,
    height = 0,
    dirty = true,
    visible = true,
    pending = false,
    previous = -1;
  let lastY = 0,
    lastTime = 0,
    velocity = 0,
    lastPower = 0,
    logical = 0,
    restoring = false;
  let pin: number | undefined;
  // Only restore on explicit language changes and viewport width changes.
  // Native scrolling, anchor jumps and browser history always take precedence.
  let previousWidth = 0,
    initialised = false;
  let active = "",

    bottom = Infinity;
  function request() {
    if (pending || !film.isConnected || !window.document || document.hidden)
      return;
    pending = true;
    if (typeof window.requestAnimationFrame === "function")
      requestAnimationFrame(paint);
    else paint();
  }
  function invalidate() {
    dirty = true;
    request();
  }
  function preserve() {
    if (
      initialised &&
      logical > 0 &&
      logical < 1 &&
      Math.abs(window.scrollY - lastY) < 3
    )
      pin = logical;
    invalidate();
  }
  function measure(y: number) {
    const box = canvas.getBoundingClientRect();
    width = Math.round(box.width);
    height = Math.round(box.height);
    if (
      previousWidth &&
      previousWidth !== width &&
      logical > 0 &&
      logical < 1 &&
      Math.abs(y - lastY) < 3 &&
      !dialog.open
    )
      pin = logical;
    previousWidth = width;
    const read = (id: string) => get(id).getBoundingClientRect().top + y;
    // Share the browser's anchor offset, including the portrait reading area.
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80;
    const anchor = (id: string) => read(id) - pad;
    const routes = anchor("routes"),
      destinations = anchor("journeys"),
      app = anchor("app");
    const mode = get("routes").dataset.filter;
    const grouped = !!get("leg-river") && !!get("leg-bus");
    const end = read("about");
    bottom = document.documentElement.scrollHeight - innerHeight;
    // Filtering a list never changes the anchor at its entrance.
    stops = [
      [0, 0],
      [routes, 2],
    ];
    positions = [
      [0, "voyage"],

      [routes, mode === "river" ? "leg-river" : mode === "bus" || mode === "plans" ? "leg-bus" : "leg-sea"],
    ];
    // A stable checkpoint isolates the filter bar from variable results below.
    const listTop = anchor("list");
    const filterTop = anchor("filters");
    if (filterTop > routes + 20 && listTop > filterTop + 10)
      stops.push([filterTop, 2.06], [listTop, 2.14]);
    if (grouped) {
      stops.push([anchor("leg-river"), 3], [anchor("leg-bus"), 4]);
      positions.push([anchor("leg-river"), "leg-river"], [anchor("leg-bus"), "leg-bus"]);
    } else if (mode === "river" || mode === "bus" || mode === "plans") {
      const span = destinations - listTop;
      if (span > 100)
        stops.push([listTop + 0.55 * span, mode === "river" ? 3.22 : 4.09]);
    }
    stops.push(
      [destinations, 4.83],
      [anchor("experiences"), 5.2],
      [app, 5.55],
      [Math.max(app + 320, end), 6],
    );
    positions.push(
      [destinations, "journeys"],
      [anchor("experiences"), "experiences"],
      [app, "app"],
      [end - 80, "about"],
    );
    for (let i = 1; i < stops.length; i++)
      stops[i][0] = Math.max(stops[i - 1][0] + 1, stops[i][0]);
    if (ctx && width && height) {
      const ratio = Math.min(
        devicePixelRatio || 1,
        narrow?.matches ? 1.5 : 1.75,
        Math.sqrt(1940000 / (width * height)),
      );
      const w = Math.round(width * ratio),
        h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(w / width, 0, 0, h / height, 0, 0);
    }
    dirty = false;
    previous = -1;
  }
  function paint(ms = performance.now()) {
    pending = false;
    if (document.hidden || dialog.open) return;
    let y = Math.max(0, window.scrollY);
    const reflow = dirty;
    if (dirty) measure(y);
    if (pin !== undefined) {
      const dest = positionAt(pin, stops);
      pin = undefined;
      if (
        Math.abs(dest - y) > 1 &&
        Math.abs(y - lastY) < 3 &&
        !restoring &&
        bottom > 0
      ) {
        window.scrollTo({ top: dest, behavior: "instant" });
        y = Math.min(dest, bottom);
      }
    }
    restoring = false;
    let target = "voyage";
    for (const [start, id] of positions) if (y + 3 >= start) target = id;
    if (bottom > 0 && y >= bottom - 2) target = "about";
    header.classList.toggle("solid", y > 40);
    if (active !== target) {
      active = target;
      for (const link of links) {
        const match = link.hash === "#" + target;
        link.classList.toggle("active", match);
        if (match) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
    logical = progressAt(y, stops);
    const still = !!reduced?.matches;
    // The canvas now travels with the cover. Later sections use independent photography.
    initialised = true;
    const frame = still ? 0 : clamp(y / Math.max(height, 1)) * 0.85;
    const elapsed = Math.max(1, ms - lastTime);
    const delta = y - lastY;
    // Only the wake and stern trim depend on speed. They settle within 220 ms.
    if (!visible || still || reflow || !lastTime || Math.abs(delta) > innerHeight * 0.85)
      velocity = 0;
    else if (delta) {
      const instant = clamp(
        (Math.abs(delta) * 1000) /
          (Math.min(80, Math.max(8, elapsed)) *
            Math.max(560, innerHeight * 1.7)),
      );
      velocity = velocity * 0.38 + instant * 0.62;
    } else velocity = Math.max(0, velocity - elapsed / 220);
    lastY = y;
    lastTime = ms;
    if (velocity > 0.001) request();
    else velocity = 0;
    if (previous === frame && Math.abs(velocity - lastPower) < 0.001) return;
    lastPower = velocity;
    if (!visible || !ctx || !width || !height || !boat.naturalWidth || !coast.naturalWidth)
      return;
    try {
      drawSea(
        ctx,
        { coast, boat, river, dusk },
        width,
        height,
        !!narrow?.matches,
        frame,
        velocity,
      );
      film.classList.add("ready");
      previous = frame;
    } catch {
      film.classList.remove("ready");
      previous = frame;
    }
  }
  if (window.ResizeObserver) {
    const resize = new ResizeObserver(invalidate);
    [
      canvas,
      get("voyage"),
      get("about"),
      ...document.querySelectorAll("#voyage section,#list,.leg,footer"),
    ].forEach((el) => resize.observe(el));
  }
  const updates = new MutationObserver(invalidate);
  updates.observe(get("list"), {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["open"],
  });
  updates.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  if (window.IntersectionObserver)
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) invalidate();
    }).observe(film);
  for (const image of [coast, boat])
    image.addEventListener("load", invalidate);
  dialog.addEventListener("close", invalidate);
  document.addEventListener("visibilitychange", invalidate);
  for (const mq of [reduced, narrow])
    mq?.addEventListener?.("change", invalidate);
  const restore = () => {
    restoring = true;
    pin = undefined;
    invalidate();
  };
  window.addEventListener("pageshow", restore);
  window.addEventListener("popstate", restore);
  window.addEventListener("hashchange", restore);
  window.addEventListener("resize", invalidate, { passive: true });
  window.addEventListener("scroll", request, { passive: true });
  canvas.addEventListener("contextlost", () => film.classList.remove("ready"));
  canvas.addEventListener("contextrestored", invalidate);
  request();
  return { preserveJourney: preserve, refreshJourney: restore };
}
