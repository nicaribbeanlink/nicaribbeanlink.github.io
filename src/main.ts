import "./styles/main.css";
import "./styles/voyage.css";
import { startVoyage } from "./voyage";

type Lang = "en" | "es";
type DestKey = "islands" | "lagoon" | "highway" | "rivers";
type ScreenKey = "sea" | "bus" | "detail";

interface DestinationData {
  img: string;
  enLoc: string;
  esLoc: string;
  enTitle: string;
  esTitle: string;
  enDesc: string;
  esDesc: string;
}

const HERO_META: Record<number, { en: string; es: string; img: string }> = {
  0: {
    en: "Little Corn Island Crossing • Caribbean Sea",
    es: "Cruce a Little Corn Island • Mar Caribe",
    img: "./images/panga-little-corn.webp",
  },
  1: {
    en: "Bluefields ↔ Big Corn Island • Ocean Ferry",
    es: "Bluefields ↔ Big Corn Island • Ferry Marítimo",
    img: "./images/ferry-corn-island.webp",
  },
  2: {
    en: "Bluefields Municipal Pier • Dawn Departures",
    es: "Muelle Municipal de Bluefields • Salidas al Amanecer",
    img: "./images/pier-bluefields-lagoon.webp",
  },
};

const DESTINATIONS: Record<DestKey, DestinationData> = {
  islands: {
    img: "./images/panga-little-corn.webp",
    enLoc: "Archipelago Crossings",
    esLoc: "Cruces al Archipiélago",
    enTitle: "Out to Big Corn & Little Corn Island",
    esTitle: "Hacia Big Corn y Little Corn Island",
    enDesc:
      "Leave the mainland pier behind for turquoise reef waters, coconut-lined beaches, and unhurried island life. Compare ocean ferry and inter-island panga links clearly before you board.",
    esDesc:
      "Deja el muelle continental rumbo a arrecifes turquesa, playas de cocoteros y vida isleña sin prisas. Compara el ferry marítimo y pangas entre islas antes de embarcar.",
  },
  lagoon: {
    img: "./images/pier-bluefields-lagoon.webp",
    enLoc: "Heart of the South Caribbean",
    esLoc: "Corazón del Caribe Sur",
    enTitle: "Bluefields, Pearl Lagoon & El Bluff",
    esTitle: "Bluefields, Laguna de Perlas y El Bluff",
    enDesc:
      "Wooden stilt homes along calm morning water, vibrant markets at the pier, and pangas skimming across Pearl Lagoon toward Kukra Hill and surrounding coastal communities.",
    esDesc:
      "Casas sobre pilotes en aguas tranquilas al amanecer, muelles llenos de vida y pangas cruzando Laguna de Perlas hacia Kukra Hill y comunidades costeras.",
  },
  highway: {
    img: "./images/bus-yutong-highway.webp",
    enLoc: "Pacific to Caribbean Link",
    esLoc: "Conexión Pacífico – Caribe",
    enTitle: "Overland Coaches & Río Escondido Passages",
    esTitle: "Buses por Carretera y Travesías por el Río Escondido",
    enDesc:
      "Whether riding direct overland buses from Managua into Bluefields or stepping onto a river panga in El Rama, multi-leg trip routes unite land and water seamlessly.",
    esDesc:
      "Ya sea viajando directo por carretera desde Managua hasta Bluefields o abordando panga en El Rama, el planificador multi-tramo conecta tierra y agua.",
  },
  rivers: {
    img: "./images/river-escondido-panga.webp",
    enLoc: "Northern Coastal Corridors",
    esLoc: "Corredores Costeros del Norte",
    enTitle: "Desembocadura de Río Grande & La Cruz",
    esTitle: "Desembocadura de Río Grande y La Cruz",
    enDesc:
      "Individual outbound and return corridors connecting Bluefields, Karawala, La Esperanza, La Cruz de Río Grande, and San Pedro del Norte—labeled transparently while live schedules are verified.",
    esDesc:
      "Rutas separadas de ida y vuelta entre Bluefields, Karawala, La Esperanza, La Cruz de Río Grande y San Pedro del Norte—marcadas con transparencia mientras se confirman horarios.",
  },
};

const PHONE_SCREENS: Record<
  ScreenKey,
  { img: string; enCap: string; esCap: string }
> = {
  sea: {
    img: "./images/app-screen-sea.webp",
    enCap: "By Sea Corridors • Real screen captured on OnePlus 15",
    esCap: "Por Mar • Captura real del app en OnePlus 15",
  },
  bus: {
    img: "./images/app-screen-buses.webp",
    enCap: "Overland Buses • Real screen captured on OnePlus 15",
    esCap: "Buses Terrestres • Captura real del app en OnePlus 15",
  },
  detail: {
    img: "./images/app-screen-detail.webp",
    enCap:
      "Vessel Schedule & USD/NIO Fares • Real screen captured on OnePlus 15",
    esCap: "Horarios y Tarifas USD/NIO • Captura real en OnePlus 15",
  },
};

const TEXT: Record<Lang, Record<string, string>> = {
  en: {
    navJourneys: "Destinations",
    navGallery: "The Coast",
    navApp: "Travel Companion",
    navPartners: "Partner Inquiries",
    navPrivacy: "Privacy & Support",
    d1: "Corn Islands",
    d2: "Bluefields & Pearl Lagoon",
    d3: "Managua ↔ Coast Link",
    d4: "DRG & La Cruz Rivers",
    m1t: "Bluefields Municipal Pier — Gateway to the Archipelago",
    m2t: "Following the Río Escondido from El Rama to the Bay",
    m3t: "Sailing toward Big Corn Island",
    m4t: "Direct Highway Coaches from Managua",
    m5t: "Nueva Guinea, Kukra Hill & Lagoon Terminals",
    simSea: "By Sea",
    simBus: "Buses",
    simDetail: "Vessel Details",
    b1t: "Always Ready Without Signal",
    b1p: "Automatically saves updated routes, fares, and favorites locally so you can check departures out on the lagoon or open sea.",
    b2t: "Both Currencies, Zero Surprises",
    b2p: "Switch seamlessly between English & Spanish with clear USD and Córdobas (NIO) pricing and direct phone/WhatsApp contacts.",
    b3t: "No Accounts. No Tracking.",
    b3p: "Open the app and start planning immediately—no sign-ups, no GPS tracking, no camera or contacts permissions.",
    hospBody:
      "Hotels and local restaurants inside Nicaribbean Link are currently in curated onboarding—every property is personally verified before going live. Own a hotel, lodge, or kitchen on the coast? Let’s talk.",
    hospBtn: "Partner Inquiry on WhatsApp",
    priv1:
      "Local-Only Saves: Favorites, language, and theme preferences remain strictly on your device (IndexedDB / localStorage).",
    priv2:
      "Minimal Permissions: Android requests only INTERNET access for HTTPS directory updates—zero GPS, camera, microphone, or contacts access.",
    priv3:
      "Voluntary Contact: Operator phone/WhatsApp buttons and business inquiries open only when tapped by you.",
    privFullLink: "Open Full Dedicated Privacy Policy Page →",
    footDesc:
      "Your offline-first guide to sea crossings, lagoon corridors, and overland buses across Nicaragua’s South Caribbean Coast.",
    footData: "Data Safety Summary",
  },
  es: {
    navJourneys: "Destinos",
    navGallery: "La Costa",
    navApp: "La App de Viaje",
    navPartners: "Aliados",
    navPrivacy: "Privacidad y Soporte",
    d1: "Corn Islands",
    d2: "Bluefields y Laguna de Perlas",
    d3: "Conexión Managua ↔ Costa",
    d4: "Ríos DRG y La Cruz",
    m1t: "Muelle Municipal de Bluefields — Puerta al Archipiélago",
    m2t: "Siguiendo el Río Escondido de El Rama hacia la Bahía",
    m3t: "Navegando rumbo a Big Corn Island",
    m4t: "Buses Directos por Carretera desde Managua",
    m5t: "Terminales de Nueva Guinea, Kukra Hill y la Laguna",
    simSea: "Por Mar",
    simBus: "Buses",
    simDetail: "Detalles de Embarcación",
    b1t: "Siempre Lista Sin Internet",
    b1p: "Guarda automáticamente horarios actualizados y favoritos en tu dispositivo para consultarlos en la laguna o en altamar.",
    b2t: "Ambas Monedas, Cero Sorpresas",
    b2p: "Cambia entre inglés y español con precios claros en USD y Córdobas (NIO) y contacto directo por llamada o WhatsApp.",
    b3t: "Sin Cuentas. Sin Rastreo.",
    b3p: "Abre la app y planifica al instante—sin registros obligatorios, sin GPS, sin cámara ni permisos invasivos.",
    hospBody:
      "Los alojamientos y restaurantes en Nicaribbean Link están en etapa de incorporación manual—cada lugar se verifica antes de publicarse. ¿Tienes un hotel o comedor en la costa? Conversemos.",
    hospBtn: "Registrar Negocio por WhatsApp",
    priv1:
      "Guardado Local: Favoritos, idioma y tema visual permanecen únicamente en tu dispositivo (IndexedDB / localStorage).",
    priv2:
      "Permisos Mínimos: Android solicita únicamente permiso INTERNET para actualizar el catálogo por HTTPS—cero acceso a GPS, cámara, micrófono o contactos.",
    priv3:
      "Contacto Voluntario: Los botones de llamada/WhatsApp y formularios de negocio se abren únicamente cuando tú los presionas.",
    privFullLink: "Abrir página completa de Política de Privacidad →",
    footDesc:
      "Tu guía offline-first para cruces marítimos, rutas lagunares y buses por toda la Costa Caribe Sur de Nicaragua.",
    footData: "Resumen de Seguridad de Datos",
  },
};

const params = new URLSearchParams(window.location.search);
let currentLang: Lang = params.get("lang") === "es" ? "es" : "en";
let currentSlide = 0;
let currentDest: DestKey = "islands";
let currentSim: ScreenKey = "sea";
const playURL: string = ""; // Set only after public release.
const $ = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const all = (selector: string) =>
  document.querySelectorAll<HTMLElement>(selector);
const t = (en: string, es: string) => (currentLang === "en" ? en : es);
const tr = (key: string) => TEXT[currentLang][key];
const modal = $("dialog") as HTMLDialogElement;
const keys = Object.keys(DESTINATIONS) as DestKey[];
const groups: Record<DestKey, string[]> = {
  islands: ["bf-ci", "bc-lc"],
  lagoon: ["bf-pl", "bf-eb", "bf-kh", "bus-pl-kh"],
  highway: ["bus-bf-mg", "bus-er-mg", "bus-bf-ng", "bf-er"],
  rivers: ["region-drg", "region-lcrg"],
};
type Row = Record<string, unknown> & { id: string; legs?: Row[] };
type Catalog = { dataVersion: string; corridors: Row[]; operators: Row[]; multiLegRoutes: Row[] };
let catalog: Catalog | undefined;
let failed = false;
let filter = "all";
const safe = (v: unknown) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const field = (r: Row, k: string) =>
  safe(r[k + "_" + currentLang] || r[k + "_en"]);
const price = (usd: unknown, nio: unknown) =>
  [
    Number(usd) > 0 ? "US$" + Number(usd).toFixed(2) : "",
    Number(nio) > 0 ? "C$" + safe(nio) : "",
  ]
    .filter(Boolean)
    .join(" / ");
// The weekly feed has a single language field. Preserve all times and place names.
function departure(value:string) {
  if(currentLang==="en") return safe(value);
  return safe(value)
    .replace("No departure / Sin salida","Sin salida")
    .replace("No departure (Ticket sales open at EPN)","Sin salida (venta de boletos en EPN)")
    .replace("cargo/passenger leg (select weeks)","tramo de carga y pasajeros (algunas semanas)")
    .replace("Port loading in Bluefields","Carga en el puerto de Bluefields")
    .replace("rotating schedule","horario rotativo")
    .replace("Port maintenance / cargo","Mantenimiento del puerto / carga")
    .replace("Return to Bluefields","Regreso a Bluefields")
    .replace("Morning departure (Confirm cargo schedule)","Salida por la mañana (confirmar horario de carga)")
    .replace("Continuous","Servicio continuo");
}
function operator(o: Row) {
  const phone = String(o.phone || "").replace(/[^0-9]/g, "");
  const tips = o["tips_" + currentLang];
  const days = t("Mon Tue Wed Thu Fri Sat Sun", "Lun Mar Mié Jue Vie Sáb Dom").split(" ");
  const week = o.weeklySchedule as Record<string,string> | undefined;
  const calendar = ["mon","tue","wed","thu","fri","sat","sun"].map((day,i) =>
    week?.[day] ? `<dt>${days[i]}</dt><dd>${departure(week[day])}</dd>` : "").join("");
  return `<article>
    <h4>${safe(o.name)}</h4>
    <small>${field(o,"vesselType")} · ${safe(o.town)}</small>
    <div class="cost">${price(o.priceUsd,o.priceNio) || t("To be confirmed","Por confirmar")}</div>
    ${field(o,"priceNote")}
    <dl><dt>${t("Schedule","Horario")}</dt><dd>${field(o,"hours")}</dd>
    <dt>${t("Duration","Duración")}</dt><dd>${safe(o.duration)}</dd>
    <dt>${t("Departure","Salida")}</dt><dd>${field(o,"pier")}</dd></dl>
    ${phone ? `<div class="contacts"><a href="tel:+${phone}">${safe(o.phone)}</a><a href="https://wa.me/${phone}">WhatsApp ↗</a></div>` : ""}
    <button class="more" data-week="${safe(o.id)}" aria-expanded="false">${t("Weekly schedule & travel tips","Horario semanal y consejos")}</button>
    <div hidden><p>${field(o,"details")}</p><dl>${calendar}</dl>
    ${Array.isArray(tips) ? `<ul>${tips.map(tip=>`<li>${safe(tip)}</li>`).join("")}</ul>` : ""}
    <small>${safe(o.verifiedSource)} · ${safe(o.updatedDate)}</small></div>
  </article>`;
}
function route(r: Row, children: Row[] = []): string {
  const pending = r.routeStatus === "to_be_confirmed";
  const cost = price(r.startingUsd, r.startingNio);
  const meta = pending ? t("To be confirmed","Por confirmar") : cost ? t("From ","Desde ") + cost : "";
  const ops = catalog!.operators.filter(o=>o.routeId===r.id);
  const places = Array.isArray(r.communityLocations) ? r.communityLocations : [];
  return `<details data-route="${safe(r.id)}"><summary><span>${field(r,"title")}</span><span class="fare">${meta}</span></summary>
    <div class="info"><strong>${field(r,"subType")}${pending ? "" : " · " + safe(r.duration)}</strong>
    ${children.length ? `<p>${t("Choose a direction","Elige el sentido del viaje")}</p>${children.map(item=>route(item)).join("")}` : ""}
    <p>${field(r,"pier")}</p><p>${field(r,"advisory")}</p>${field(r,"emptyConfirmation")}
    ${places.map(place=>`<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}">${safe(place.name)} ↗</a> · ${field(place,"role")}</p>`).join("")}
    ${field(r,"historicalNote") ? `<p>${field(r,"historicalNote")}</p>` : ""}
    ${ops.map(operator).join("")}</div></details>`;
}
function plan(r: Row) {
  return `<details data-route="${safe(r.id)}"><summary><span>${field(r,"title")}</span><span class="fare">${safe(r.estTotalUsd)} · ${safe(r.estTotalNio)}</span></summary>
    <div class="info"><strong>${field(r,"badge")} · ${safe(r.totalDuration)}</strong><p>${field(r,"subtitle")}</p>
    ${r.legs?.map(l=>`<article><h4>${field(l,"title")}</h4>${safe(l.duration)} · ${t("Estimated","Estimado")} ${price(l.estUsd,l.estNio)}<p>${field(l,"note")}</p></article>`).join("") || ""}</div></details>`;
}
function results(mode: string) {
  if (!catalog)
    return failed
      ? `<button class="pill" data-retry>${t("Reload routes", "Recargar rutas")}</button>`
      : t("Loading…", "Cargando…");
  const rows = catalog.corridors.filter((r) => {
    const river =
      r.id === "bf-er" || !!r.parentRegionId || r.id.startsWith("region-");
    if (keys.includes(mode as DestKey))
      return groups[mode as DestKey].includes(String(r.parentRegionId || r.id));
    return (
      mode === "all" ||
      (mode === "river"
        ? river
        : mode === "sea"
          ? r.mode === "sea" && !river
          : r.mode === mode)
    );
  });
  return (
    (mode === "plans"
      ? catalog.multiLegRoutes.map(plan)
      : rows.filter(r=>!r.parentRegionId || !rows.some(p=>p.id===r.parentRegionId)).map(r=>route(r,rows.filter(c=>c.parentRegionId===r.id)))
    ).join("") || t("No routes listed.", "No hay rutas publicadas.")
  );
}
function renderRoutes() {
  const labels: Record<string, string> = {
    all: t("All routes", "Todas"),
    sea: t("Sea & lagoon", "Mar y laguna"),
    river: t("Rivers", "Ríos"),
    bus: t("Buses", "Buses"),
    plans: t("Connections", "Conexiones"),
  };
  $("#filters").innerHTML = Object.entries(labels)
    .map(
      ([k, v]) =>
        `<button data-mode="${k}" aria-pressed="${filter === k}">${v}</button>`,
    )
    .join("");
  const chapters = [
    ["sea",t("Caribbean Sea · Sea & lagoon","Mar Caribe · Mar y laguna"),t("Out to","Rumbo a"),t("the islands","las islas"),"ferry-corn-island","islands"],
    ["river",t("River adventures","Aventuras fluviales"),t("Along the","Por el"),"Río Escondido","","rivers"],
    ["bus",t("Land connections","Conexiones terrestres"),t("From coast","De la costa"),t("to capital","a la capital"),"bus-yutong-highway","highway"],
  ];
  $("#list").innerHTML = !catalog || filter==="plans" ? results(filter) :
    chapters.map(([id,label,title,accent,img,dest],i)=>filter==="all" || filter===id ?
      `<div class="leg" id="leg-${id}">
        <div class="chapter"><div class="label">0${i+1} / ${label}</div>
        <h3>${title} <em>${accent}</em></h3>
        ${img ? "" : `<button class="pill" data-dest="highway">${t("El Rama & Bluefields","El Rama y Bluefields")} ↗</button>`}</div>
        ${img ? `<button class="landscape" data-dest="${dest}" aria-label="${tr(id==="sea"?"d1":"d3")}"><img loading="lazy" src="./images/${img}.webp" alt=""><span>↗</span></button>` : ""}
        <div class="rows">${results(id)}</div></div>` : "").join("");
  $("#routes").dataset.filter = filter;
  if (modal.open) detail(currentDest);
}
async function load() {
  failed = false;
  renderRoutes();
  try {
    const res = await fetch("./data/published-catalog.json", {
      cache: "no-cache",
    });
    if (!res.ok) throw Error();
    const c = await res.json();
    if (![c.corridors, c.operators, c.multiLegRoutes].every(Array.isArray))
      throw Error();
    catalog = c;
  } catch {
    failed = true;
  }
  renderRoutes();
}
function detail(key: DestKey) {
  currentDest = key;
  const d = DESTINATIONS[key];
  $("#detail").innerHTML =
    `<img src="${d.img}" alt=""><div class="inside"><h2 id="detailTitle">${t(d.enTitle, d.esTitle)}</h2><p>${t(d.enDesc, d.esDesc)}</p><h3>${t("Routes & fares","Rutas y tarifas")}</h3><p class="hint">${t("Select a route to see details. Confirm fares before travelling.","Selecciona una ruta para ver los detalles. Confirma la tarifa antes de viajar.")}</p>${results(key)}<a class="pill" href="#app">${tr("navApp")} →</a></div>`;
  if (!modal.open) {
    modal.showModal();
    modal.scrollTop = 0;
  }
}
function slide(idx: number) {
  currentSlide = (idx + 3) % 3;
  all("#slides img").forEach((el, i) =>
    el.classList.toggle("active", i === currentSlide),
  );
  $("#location").textContent =
    HERO_META[currentSlide][currentLang].split(" • ")[0];
  $("#num").textContent = "0" + (currentSlide + 1);
}
function phone(key: ScreenKey) {
  currentSim = key;
  const s = PHONE_SCREENS[key];
  const img = $("#screen") as HTMLImageElement;
  img.src = s.img;
  img.alt = t(s.enCap, s.esCap);

  $("#caption").textContent = img.alt;
  $("#switch").innerHTML = ["sea", "bus", "detail"]
    .map(
      (id, i) =>
        `<button data-screen="${id}" aria-pressed="${id === key}">${tr(["simSea", "simBus", "simDetail"][i])}</button>`,
    )
    .join("");
}
function render() {
  document.documentElement.lang = currentLang;
  all("[data-pair]").forEach(
    (el) =>
      (el.textContent =
        el.dataset.pair!.split("|")[currentLang === "en" ? 0 : 1]),
  );
  all("[data-i18n]").forEach((el) => (el.textContent = tr(el.dataset.i18n!)));
  $(".tools .pill").setAttribute("aria-label", t("Get the app", "Ver app"));
  $("#language span").textContent = t("ES", "EN");
  $("#language").setAttribute("aria-label", t("Español", "English"));
  $("#prev").setAttribute("aria-label", t("Previous photo", "Foto anterior"));
  $("#next").setAttribute("aria-label", t("Next photo", "Foto siguiente"));
  $("#close").setAttribute("aria-label", t("Close", "Cerrar"));
  $("#slides").innerHTML = Object.values(HERO_META)
    .map(
      (s, i) =>
        `<img loading="lazy" src="${s.img}" srcset="${s.img.replace(".webp", "-sm.webp")} 840w, ${s.img} 1920w" fetchpriority="low" alt="">`,
    )
    .join("");
  slide(currentSlide);
  const notes = [
    t("Ferries and island pangas", "Ferries y pangas entre islas"),
    t("Markets, piers and lagoon crossings", "Mercados, muelles y cruces"),
    t("Highway coaches and river transfers", "Buses y conexiones fluviales"),
    t("Karawala to La Esperanza", "Karawala a La Esperanza"),
  ];
  $("#cards").innerHTML = keys
    .map(
      (k, i) =>
        `<button data-dest="${k}"><img loading="lazy" src="${DESTINATIONS[k].img.replace(".webp", "-sm.webp")}" alt=""><span>${tr("d" + (i + 1))}<small>${notes[i]}</small></span><b>↗</b></button>`,
    )
    .join("");
  $("#gallery").innerHTML = [
    "pier-bluefields-lagoon",
    "river-escondido-panga",
    "ferry-corn-island",
    "bus-yutong-highway",
    "bus-regional-terminal",
  ]
    .map(
      (name, i) =>
        `<figure><button data-dest="${["lagoon","highway","islands","highway","lagoon"][i]}"><img loading="lazy" src="./images/${name}-sm.webp" alt="${tr("m" + (i + 1) + "t")}"><span>${tr("m" + (i + 1) + "t")} ↗</span></button></figure>`,
    )
    .join("");
  $("#benefits").innerHTML = [1, 2, 3]
    .map((i) => `<h3>${tr("b" + i + "t")}</h3><p>${tr("b" + i + "p")}</p>`)
    .join("");
  $("#play").innerHTML = playURL
    ? `<a class="pill" href="${safe(playURL)}">${t("Download on Google Play", "Descargar en Google Play")} ↗</a>`
    : t("Coming to Google Play", "Próximamente en Google Play");
  phone(currentSim);
  renderRoutes();
}
function openWeeks() {
  return Array.from(all('#list [data-week][aria-expanded="true"]'), b=>b.dataset.week);
}
function setWeek(button:HTMLElement, open:boolean) {
  (button.nextElementSibling as HTMLElement).hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}
function restoreWeeks(ids:unknown) {
  if(Array.isArray(ids)) all("#list [data-week]").forEach(b=>setWeek(b,ids.includes(b.dataset.week)));
}
function menu(open: boolean) {
  $("#menu").setAttribute("aria-expanded", String(open));
  $("header").classList.toggle("open", open);
}
document.addEventListener("click", (event) => {
  const el = (event.target as Element).closest<HTMLElement>("a,button");
  if (!el?.closest("nav") && el?.id !== "menu") menu(false);
  if (!el) return;
  const { dest, mode, screen, retry } = el.dataset;
  if (el.id === "menu") {
    const opening = el.getAttribute("aria-expanded") !== "true";
    menu(opening);
    if (opening) $("#nav a").focus({ preventScroll: true });
  }
  if (el.id === "language") {
    preserveJourney();
    const weeks = openWeeks();
    const opened = Array.from(
      document.querySelectorAll<HTMLDetailsElement>("#list details"),
    ).map((row) => row.open);
    currentLang = t("es", "en") as Lang;
    const url = new URL(location.href);
    url.searchParams.set("lang", currentLang);
    if (location.protocol !== "file:") history.replaceState(null, "", url);
    render();
    restoreWeeks(weeks);
    document
      .querySelectorAll<HTMLDetailsElement>("#list details")
      .forEach((row, i) => (row.open = !!opened[i]));
  }
  if (el.id === "prev") slide(currentSlide - 1);
  if (el.id === "next") slide(currentSlide + 1);
  if (el.id === "close" || el.matches('a[href="#app"]')) modal.close();
  if (el instanceof HTMLAnchorElement) {
    menu(false);
    if (el.hash.startsWith("#leg-") && filter !== "all") {
      filter = "all";
      renderRoutes();
    }
    if (el.hash.startsWith("#leg-") && !catalog) {
      event.preventDefault();
      location.hash = el.hash;
      $("#routes").scrollIntoView();
    }
  }
  if (el.matches(".more")) {
    setWeek(el,el.getAttribute("aria-expanded")!=="true");
    scheduleSave();
  }
  if (dest) detail(dest as DestKey);
  if (mode && filter !== mode) {
    filter = mode;
    renderRoutes();
    if (el.tagName === "BUTTON")
      $("#filters [aria-pressed=true]").focus({ preventScroll: true });
  }
  if (screen) {
    phone(screen as ScreenKey);
    $("#switch [aria-pressed=true]").focus({ preventScroll: true });
  }
  if (retry !== undefined) load();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("header").classList.contains("open")) {
    menu(false);
    $("#menu").focus();
  }
});

render();
const { preserveJourney, refreshJourney } = startVoyage();
function resolveAnchor() {
  const hash = location.hash;
  if (hash.startsWith("#leg-") && filter !== "all") {
    filter = "all";
    renderRoutes();
  }
  if (hash)
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
}
window.addEventListener("hashchange", () => {
  if (location.hash.startsWith("#leg-") && filter !== "all") resolveAnchor();
});
// One tab-local fallback for reloads. History entries stay independent on Back/Forward.
const initialHash = location.hash;
const storageKey = "nica:journey:2";
const navigation = performance.getEntriesByType?.("navigation")[0] as
  PerformanceNavigationTiming | undefined;
const reloading = navigation?.type === "reload";
const revisiting = navigation?.type === "back_forward";
const urlKey = () => location.pathname + location.hash;
function readEntry() {
  if (!reloading && !revisiting) return;
  if (reloading) {
    try {
      const item = sessionStorage.getItem(storageKey);
      if (item) return JSON.parse(item);
    } catch { /* Storage can be disabled, especially in file previews. */ }
  }
  return history.state?.nicaPosition;
}
const entry = readEntry();
const candidate = entry?.path === urlKey() &&
  (entry.lang === currentLang || location.protocol === "file:") &&
  (entry.lang === "en" || entry.lang === "es") &&
  Number.isFinite(entry.y) && entry.y >= 0 &&
  Number.isFinite(entry.max) && entry.max >= entry.y &&
  ["all", "sea", "river", "bus", "plans"].includes(entry.filter) &&
  Array.isArray(entry.opened) && entry.opened.every((id: unknown) => typeof id === "string");

const root = document.documentElement;
const limit = () => Math.max(0, root.scrollHeight - innerHeight);
let ready = false;
let interacted = false;
let timer: number | undefined;
const input = new AbortController();
const nativeMode = history.scrollRestoration;
if (candidate && nativeMode) history.scrollRestoration = "manual";
function release() {
  if (candidate && nativeMode) history.scrollRestoration = nativeMode;
  input.abort();
}
for (const name of ["pointerdown", "wheel", "touchstart", "keydown"]) {
  window.addEventListener(name, () => {
    interacted = true;
    release();
  }, { passive: true, signal: input.signal });
}

function savePosition(leaving = false) {
  if (!ready || !catalog) return;
  const max = limit();
  const state = {
    path: urlKey(), lang: currentLang, version: catalog.dataVersion,
    y: Math.min(max, Math.max(0, scrollY)), max, filter,
    weeks: openWeeks(),
    opened: Array.from(all("#list details[open]"), el => el.dataset.route),
  };
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(state));
  } catch { /* History also works without session storage. */ }
  if (leaving || location.protocol === "file:") {
    try {
      history.replaceState({ ...history.state, nicaPosition: state }, "");
    } catch { /* Leave native navigation available. */ }
  }
}
function scheduleSave() {
  if (!ready || timer !== undefined) return;
  timer = window.setTimeout(() => {
    timer = undefined;
    savePosition();
  }, 120);
}
window.addEventListener("scroll", scheduleSave, { passive: true });
window.addEventListener("resize", scheduleSave);
window.addEventListener("hashchange", scheduleSave);
$("#list").addEventListener("toggle", scheduleSave, true);
$("#filters").addEventListener("click", scheduleSave);
$("#language").addEventListener("click", scheduleSave);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) savePosition(true);
});
window.addEventListener("pagehide", () => {
  clearTimeout(timer);
  timer = undefined;
  savePosition(true);
});

root.classList.add("catalog-loading");
const untouched = () => !interacted && initialHash === location.hash;
load().then(async () => {
  const resume = candidate && untouched() && catalog &&
    typeof catalog.dataVersion === "string" && entry.version === catalog.dataVersion;
  if (resume) {
    filter = entry.filter;
    if (location.protocol === "file:" && currentLang !== entry.lang) {
      currentLang = entry.lang;
      render();
    } else renderRoutes();
    restoreWeeks(entry.weeks);
    const ids = new Set(entry.opened);
    for (const row of document.querySelectorAll<HTMLDetailsElement>("#list details")) {
      row.open = ids.has(row.dataset.route);
    }
  }
  // Wait for final layout, not for lazy pictures outside the viewport.
  if (document.readyState !== "complete")
    await new Promise<void>(done => window.addEventListener("load", () => done(), {once:true}));
  await document.fonts?.ready;
  const restore = () => {
    if (untouched() && resume) {
      const max = limit();
      const target = entry.max && Math.abs(max - entry.max) > 1
        ? max * entry.y / entry.max : Math.min(max, entry.y);
      if (Math.abs(scrollY - target) > 0.25)
        window.scrollTo({ top: target, behavior: "instant" });
    } else if (untouched() && initialHash) resolveAnchor();
    else if (!interacted && location.hash.startsWith("#leg-") && initialHash !== location.hash)
      resolveAnchor();
    root.classList.remove("catalog-loading");
    release();
    ready = true;
    refreshJourney();
    scheduleSave();
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(restore);
  else restore();
});
