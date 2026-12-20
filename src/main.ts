import './styles/main.css';

type Lang = 'en' | 'es';
type DestKey = 'islands' | 'lagoon' | 'highway' | 'rivers';
type ScreenKey = 'sea' | 'bus' | 'detail';

interface DestinationData {
  img: string;
  enLoc: string;
  esLoc: string;
  enTitle: string;
  esTitle: string;
  enDesc: string;
  esDesc: string;
  routes: { en: string; es: string; ok: boolean }[];
}

const HERO_META: Record<number, { en: string; es: string; img: string }> = {
  0: {
    en: 'Little Corn Island Crossing • Caribbean Sea',
    es: 'Cruce a Little Corn Island • Mar Caribe',
    img: './images/panga-little-corn.jpg',
  },
  1: {
    en: 'Bluefields ↔ Big Corn Island • Ocean Ferry',
    es: 'Bluefields ↔ Big Corn Island • Ferry Marítimo',
    img: './images/ferry-corn-island.jpg',
  },
  2: {
    en: 'Bluefields Municipal Pier • Dawn Departures',
    es: 'Muelle Municipal de Bluefields • Salidas al Amanecer',
    img: './images/pier-bluefields-lagoon.jpg',
  },
};

const DESTINATIONS: Record<DestKey, DestinationData> = {
  islands: {
    img: './images/panga-little-corn.jpg',
    enLoc: 'Archipelago Crossings',
    esLoc: 'Cruces al Archipiélago',
    enTitle: 'Out to Big Corn & Little Corn Island',
    esTitle: 'Hacia Big Corn y Little Corn Island',
    enDesc:
      'Leave the mainland pier behind for turquoise reef waters, coconut-lined beaches, and unhurried island life. Compare ocean ferry and inter-island panga links clearly before you board.',
    esDesc:
      'Deja el muelle continental rumbo a arrecifes turquesa, playas de cocoteros y vida isleña sin prisas. Compara el ferry marítimo y pangas entre islas antes de embarcar.',
    routes: [
      { en: 'Bluefields ↔ Big Corn Island', es: 'Bluefields ↔ Big Corn Island', ok: true },
      { en: 'Big Corn ↔ Little Corn Island', es: 'Big Corn ↔ Little Corn Island', ok: true },
    ],
  },
  lagoon: {
    img: './images/pier-bluefields-lagoon.jpg',
    enLoc: 'Heart of the South Caribbean',
    esLoc: 'Corazón del Caribe Sur',
    enTitle: 'Bluefields, Pearl Lagoon & El Bluff',
    esTitle: 'Bluefields, Laguna de Perlas y El Bluff',
    enDesc:
      'Wooden stilt homes along calm morning water, vibrant markets at the pier, and pangas skimming across Pearl Lagoon toward Kukra Hill and surrounding coastal communities.',
    esDesc:
      'Casas sobre pilotes en aguas tranquilas al amanecer, muelles llenos de vida y pangas cruzando Laguna de Perlas hacia Kukra Hill y comunidades costeras.',
    routes: [
      { en: 'Bluefields ↔ Pearl Lagoon', es: 'Bluefields ↔ Laguna de Perlas', ok: true },
      { en: 'Bluefields ↔ El Bluff Peninsula', es: 'Bluefields ↔ Península de El Bluff', ok: true },
      { en: 'Bluefields ↔ Kukra Hill', es: 'Bluefields ↔ Kukra Hill', ok: true },
    ],
  },
  highway: {
    img: './images/bus-yutong-highway.jpg',
    enLoc: 'Pacific to Caribbean Link',
    esLoc: 'Conexión Pacífico – Caribe',
    enTitle: 'Overland Coaches & Río Escondido Passages',
    esTitle: 'Buses por Carretera y Travesías por el Río Escondido',
    enDesc:
      'Whether riding direct overland buses from Managua into Bluefields or stepping onto a river panga in El Rama, multi-leg trip routes unite land and water seamlessly.',
    esDesc:
      'Ya sea viajando directo por carretera desde Managua hasta Bluefields o abordando panga en El Rama, el planificador multi-tramo conecta tierra y agua.',
    routes: [
      { en: 'Bluefields ↔ Managua (Direct Highway)', es: 'Bluefields ↔ Managua (Carretera Directa)', ok: true },
      { en: 'Bluefields ↔ El Rama (Río Escondido)', es: 'Bluefields ↔ El Rama (Río Escondido)', ok: true },
      { en: 'Bluefields ↔ Nueva Guinea', es: 'Bluefields ↔ Nueva Guinea', ok: true },
    ],
  },
  rivers: {
    img: './images/river-escondido-panga.jpg',
    enLoc: 'Northern Coastal Corridors',
    esLoc: 'Corredores Costeros del Norte',
    enTitle: 'Desembocadura de Río Grande & La Cruz',
    esTitle: 'Desembocadura de Río Grande y La Cruz',
    enDesc:
      'Individual outbound and return corridors connecting Bluefields, Karawala, La Esperanza, La Cruz de Río Grande, and San Pedro del Norte—labeled transparently while live schedules are verified.',
    esDesc:
      'Rutas separadas de ida y vuelta entre Bluefields, Karawala, La Esperanza, La Cruz de Río Grande y San Pedro del Norte—marcadas con transparencia mientras se confirman horarios.',
    routes: [
      {
        en: 'Bluefields ↔ Karawala ↔ La Esperanza (DRG)',
        es: 'Bluefields ↔ Karawala ↔ La Esperanza (DRG)',
        ok: false,
      },
      {
        en: 'Bluefields ↔ La Cruz ↔ San Pedro del Norte',
        es: 'Bluefields ↔ La Cruz ↔ San Pedro del Norte',
        ok: false,
      },
    ],
  },
};

const PHONE_SCREENS: Record<ScreenKey, { img: string; enCap: string; esCap: string }> = {
  sea: {
    img: './images/app-screen-sea.png',
    enCap: 'By Sea Corridors • Real screen captured on OnePlus 15',
    esCap: 'Por Mar • Captura real del app en OnePlus 15',
  },
  bus: {
    img: './images/app-screen-buses.png',
    enCap: 'Overland Buses • Real screen captured on OnePlus 15',
    esCap: 'Buses Terrestres • Captura real del app en OnePlus 15',
  },
  detail: {
    img: './images/app-screen-detail.png',
    enCap: 'Vessel Schedule & USD/NIO Fares • Real screen captured on OnePlus 15',
    esCap: 'Horarios y Tarifas USD/NIO • Captura real en OnePlus 15',
  },
};

const TEXT: Record<Lang, Record<string, string>> = {
  en: {
    brandRegion: 'South Caribbean, Nicaragua',
    navJourneys: 'Destinations',
    navGallery: 'The Coast',
    navApp: 'Travel Companion',
    navPartners: 'Partner Inquiries',
    navPrivacy: 'Privacy & Support',
    heroKicker: 'Costa Caribe Sur • Sea, Lagoon & Coast',
    heroTitle: 'Cross the lagoon. Chase turquoise horizons.',
    heroDesc:
      'From early-morning wooden piers in Bluefields to palm-fringed coral reefs on Little Corn Island—discover real sea pangas, ocean ferries, river boats, and coastal buses in one effortless offline travel companion.',
    ctaExplore: 'Explore the Journeys',
    ctaApp: 'Meet Nicaribbean Link',
    capEyebrow: 'Now Viewing',
    jEyebrow: 'Where the Coast Calls You',
    jTitle: 'Four unforgettable ways through Nicaragua’s Caribbean',
    jLead:
      'Choose a corner of the South Caribbean to explore verified sea crossings, overland buses, and regional routes—always marked honestly so you travel prepared.',
    d1: 'Corn Islands',
    d2: 'Bluefields & Pearl Lagoon',
    d3: 'Managua ↔ Coast Link',
    d4: 'DRG & La Cruz Rivers',
    mEyebrow: 'Authentic Visual Journey',
    mTitle: 'Every departure tells a story of water, sky, and community',
    m1k: 'Dawn Departure',
    m1t: 'Bluefields Municipal Pier — Gateway to the Archipelago',
    m2k: 'Emerald Waterways',
    m2t: 'Following the Río Escondido from El Rama to the Bay',
    m3k: 'Open Sea Crossing',
    m3t: 'Sailing toward Big Corn Island',
    m4k: 'Across the Cordillera',
    m4t: 'Direct Highway Coaches from Managua',
    m5k: 'Local Rhythm',
    m5t: 'Nueva Guinea, Kukra Hill & Lagoon Terminals',
    simSea: 'By Sea',
    simBus: 'Buses',
    simDetail: 'Vessel Details',
    appEyebrow: 'Designed for Real Coast Travel',
    appTitle: 'Confidence in your pocket, long after cell bars disappear.',
    appLead:
      'Coast travel shouldn’t depend on guesswork or weak mobile signal. Nicaribbean Link keeps confirmed operators, pier notes, dual-currency fares, and connecting itineraries ready on your phone whenever you need them.',
    b1t: 'Always Ready Without Signal',
    b1p: 'Automatically saves updated routes, fares, and favorites locally so you can check departures out on the lagoon or open sea.',
    b2t: 'Both Currencies, Zero Surprises',
    b2p: 'Switch seamlessly between English & Spanish with clear USD and Córdobas (NIO) pricing and direct phone/WhatsApp contacts.',
    b3t: 'No Accounts. No Tracking.',
    b3p: 'Open the app and start planning immediately—no sign-ups, no GPS tracking, no camera or contacts permissions.',
    playBadge: 'Android Release Preparing for Google Play • com.nicacaribbean.guide',
    hospKick: 'Hotels & Island Cuisine • Coming Soon',
    hospTitle: 'Curating authentic places to stay and savor the Caribbean.',
    hospBody:
      'Hotels and local restaurants inside Nicaribbean Link are currently in curated onboarding—every property is personally verified before going live. Own a hotel, lodge, or kitchen on the coast? Let’s talk.',
    hospBtn: 'Partner Inquiry on WhatsApp',
    privEyebrow: 'Privacy Policy & Google Play Compliance',
    privTitle: 'Traveler Privacy & Official Support',
    privIntroPrefix: 'Nicaribbean Link',
    privIntroSuffix:
      'is an offline-first public travel guide built without user accounts, ad trackers, or background data harvesting.',
    priv1:
      'Local-Only Saves: Favorites, language, and theme preferences remain strictly on your device (IndexedDB / localStorage).',
    priv2:
      'Minimal Permissions: Android requests only INTERNET access for HTTPS directory updates—zero GPS, camera, microphone, or contacts access.',
    priv3:
      'Voluntary Contact: Operator phone/WhatsApp buttons and business inquiries open only when tapped by you.',
    privFullLink: 'Open Full Dedicated Privacy Policy Page →',
    supHead: 'Official Support & Play Store Info',
    supEmailLbl: 'Support Email:',
    supWaLbl: 'Business Verification WhatsApp:',
    supScopeLbl: 'Region:',
    footDesc:
      'Your offline-first guide to sea crossings, lagoon corridors, and overland buses across Nicaragua’s South Caribbean Coast.',
    footCol1: 'Explore',
    footCol2: 'Play & Trust',
    footData: 'Data Safety Summary',
    footFullPriv: 'Full Privacy Policy (HTTPS)',
    footRight: 'Official Nicaribbean Link Website',
  },
  es: {
    brandRegion: 'Caribe Sur, Nicaragua',
    navJourneys: 'Destinos',
    navGallery: 'La Costa',
    navApp: 'La App de Viaje',
    navPartners: 'Aliados',
    navPrivacy: 'Privacidad y Soporte',
    heroKicker: 'Costa Caribe Sur • Mar, Laguna y Carretera',
    heroTitle: 'Cruza la laguna. Persigue horizontes turquesas.',
    heroDesc:
      'Desde los muelles de madera al amanecer en Bluefields hasta los arrecifes de cocoteros en Little Corn Island—descubre pangas, ferries, lanchas fluviales y buses en una sola guía diseñada para funcionar sin señal.',
    ctaExplore: 'Explorar los Destinos',
    ctaApp: 'Conocer Nicaribbean Link',
    capEyebrow: 'Viendo Ahora',
    jEyebrow: 'Donde la Costa te Llama',
    jTitle: 'Cuatro rutas inolvidables por el Caribe de Nicaragua',
    jLead:
      'Elige una zona del Caribe Sur para conocer cruces marítimos verificados, buses terrestres y rutas regionales—siempre con información honesta para viajar preparado.',
    d1: 'Corn Islands',
    d2: 'Bluefields y Laguna de Perlas',
    d3: 'Conexión Managua ↔ Costa',
    d4: 'Ríos DRG y La Cruz',
    mEyebrow: 'Recorrido Visual Auténtico',
    mTitle: 'Cada salida cuenta una historia de agua, cielo y comunidad',
    m1k: 'Salida al Amanecer',
    m1t: 'Muelle Municipal de Bluefields — Puerta al Archipiélago',
    m2k: 'Aguas Esmeralda',
    m2t: 'Siguiendo el Río Escondido de El Rama hacia la Bahía',
    m3k: 'Travesía en Mar Abierto',
    m3t: 'Navegando rumbo a Big Corn Island',
    m4k: 'Cruzando el País',
    m4t: 'Buses Directos por Carretera desde Managua',
    m5k: 'Ritmo Local',
    m5t: 'Terminales de Nueva Guinea, Kukra Hill y la Laguna',
    simSea: 'Por Mar',
    simBus: 'Buses',
    simDetail: 'Detalles de Embarcación',
    appEyebrow: 'Pensada para Viajar de Verdad',
    appTitle: 'Seguridad en tu bolsillo, incluso cuando desaparece la señal.',
    appLead:
      'Viajar por la costa no debería depender de suposiciones ni de cobertura móvil. Nicaribbean Link mantiene operadores confirmados, muelles, tarifas en ambas monedas e itinerarios listos en tu teléfono.',
    b1t: 'Siempre Lista Sin Internet',
    b1p: 'Guarda automáticamente horarios actualizados y favoritos en tu dispositivo para consultarlos en la laguna o en altamar.',
    b2t: 'Ambas Monedas, Cero Sorpresas',
    b2p: 'Cambia entre inglés y español con precios claros en USD y Córdobas (NIO) y contacto directo por llamada o WhatsApp.',
    b3t: 'Sin Cuentas. Sin Rastreo.',
    b3p: 'Abre la app y planifica al instante—sin registros obligatorios, sin GPS, sin cámara ni permisos invasivos.',
    playBadge: 'Versión Android en preparación para Google Play • com.nicacaribbean.guide',
    hospKick: 'Hoteles y Gastronomía Isleña • Próximamente',
    hospTitle: 'Seleccionando espacios auténticos para hospedarte y saborear el Caribe.',
    hospBody:
      'Los alojamientos y restaurantes en Nicaribbean Link están en etapa de incorporación manual—cada lugar se verifica antes de publicarse. ¿Tienes un hotel o comedor en la costa? Conversemos.',
    hospBtn: 'Registrar Negocio por WhatsApp',
    privEyebrow: 'Política de Privacidad y Cumplimiento Google Play',
    privTitle: 'Privacidad del Viajero y Soporte Oficial',
    privIntroPrefix: 'Nicaribbean Link',
    privIntroSuffix:
      'es una guía pública offline-first sin cuentas de usuario, sin rastreadores ni recolección oculta de datos.',
    priv1:
      'Guardado Local: Favoritos, idioma y tema visual permanecen únicamente en tu dispositivo (IndexedDB / localStorage).',
    priv2:
      'Permisos Mínimos: Android solicita únicamente permiso INTERNET para actualizar el catálogo por HTTPS—cero acceso a GPS, cámara, micrófono o contactos.',
    priv3:
      'Contacto Voluntario: Los botones de llamada/WhatsApp y formularios de negocio se abren únicamente cuando tú los presionas.',
    privFullLink: 'Abrir página completa de Política de Privacidad →',
    supHead: 'Soporte Oficial e Información Google Play',
    supEmailLbl: 'Correo de Soporte:',
    supWaLbl: 'WhatsApp Verificación de Negocios:',
    supScopeLbl: 'Región:',
    footDesc:
      'Tu guía offline-first para cruces marítimos, rutas lagunares y buses por toda la Costa Caribe Sur de Nicaragua.',
    footCol1: 'Explorar',
    footCol2: 'Google Play y Confianza',
    footData: 'Resumen de Seguridad de Datos',
    footFullPriv: 'Política de Privacidad Completa',
    footRight: 'Sitio Oficial de Nicaribbean Link',
  },
};

const params = new URLSearchParams(window.location.search);
let currentLang: Lang = params.get('lang') === 'es' ? 'es' : 'en';
let currentSlide = 0;
let currentDest: DestKey = 'islands';
let currentSim: ScreenKey = 'sea';

function renderJourney(): void {
  const stage = document.getElementById('journeyStage');
  if (!stage) return;
  const d = DESTINATIONS[currentDest];
  const title = currentLang === 'en' ? d.enTitle : d.esTitle;
  const loc = currentLang === 'en' ? d.enLoc : d.esLoc;
  const desc = currentLang === 'en' ? d.enDesc : d.esDesc;
  const okLbl = currentLang === 'en' ? 'Confirmed' : 'Confirmada';
  const pendLbl = currentLang === 'en' ? 'Pending Confirmation' : 'Por Confirmar';

  stage.innerHTML = `
    <div class="journey-photo-wrap">
      <img src="${d.img}" alt="${title}" loading="lazy" />
      <div class="journey-photo-badge">
        <span>${loc}</span>
        <small>USD / NIO</small>
      </div>
    </div>
    <div class="journey-copy">
      <div class="eyebrow" style="margin-bottom:0.4rem;">${loc}</div>
      <h3 class="serif">${title}</h3>
      <p>${desc}</p>
      <div class="corridor-pills">
        ${d.routes
          .map(
            (r) => `
          <div class="corridor-row">
            <strong>${currentLang === 'en' ? r.en : r.es}</strong>
            <span class="c-badge ${r.ok ? 'c-ok' : 'c-pending'}">${r.ok ? okLbl : pendLbl}</span>
          </div>
        `
          )
          .join('')}
      </div>
      <a href="#app" class="btn btn-dark">${currentLang === 'en' ? 'See This Inside the App' : 'Ver en la Aplicación'}</a>
    </div>
  `;
}

function renderPhoneScreen(): void {
  const s = PHONE_SCREENS[currentSim] ?? PHONE_SCREENS.sea;
  const img = document.getElementById('phoneScreenImg') as HTMLImageElement | null;
  if (img && img.getAttribute('src') !== s.img) {
    img.style.opacity = '0.45';
    window.setTimeout(() => {
      img.src = s.img;
      img.style.opacity = '1';
    }, 120);
  }
  const cap = document.getElementById('phoneScreenCaption');
  if (cap) {
    cap.textContent = currentLang === 'en' ? s.enCap : s.esCap;
  }
}

function updateSlide(idx: number): void {
  currentSlide = idx;
  document.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === idx));
  document.querySelectorAll('.slide-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  const place = document.getElementById('heroPlace');
  if (place) {
    place.textContent = HERO_META[idx][currentLang];
  }
  const thumb = document.getElementById('heroThumb') as HTMLImageElement | null;
  if (thumb) {
    thumb.src = HERO_META[idx].img;
  }
}

function setLanguage(lang: Lang): void {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  const dict = TEXT[lang];
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  const place = document.getElementById('heroPlace');
  if (place) {
    place.textContent = HERO_META[currentSlide][lang];
  }
  renderJourney();
  renderPhoneScreen();
}

window.addEventListener('scroll', () => {
  const header = document.getElementById('siteHeader');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 56);
  }
});

document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((b) => {
  b.addEventListener('click', () => {
    if (b.dataset.lang === 'en' || b.dataset.lang === 'es') {
      setLanguage(b.dataset.lang);
    }
  });
});

document.querySelectorAll<HTMLButtonElement>('.slide-dot').forEach((d) => {
  d.addEventListener('click', () => {
    updateSlide(Number(d.dataset.slide || 0));
  });
});

document.querySelectorAll<HTMLButtonElement>('.dest-tab').forEach((t) => {
  t.addEventListener('click', () => {
    const dest = t.dataset.dest as DestKey | undefined;
    if (!dest || !DESTINATIONS[dest]) return;
    currentDest = dest;
    document.querySelectorAll('.dest-tab').forEach((x) => x.classList.toggle('active', x === t));
    renderJourney();
  });
});

document.querySelectorAll<HTMLButtonElement>('.sim-btn').forEach((b) => {
  b.addEventListener('click', () => {
    const sim = b.dataset.sim as ScreenKey | undefined;
    if (!sim || !PHONE_SCREENS[sim]) return;
    currentSim = sim;
    document.querySelectorAll('.sim-btn').forEach((x) => x.classList.toggle('active', x === b));
    renderPhoneScreen();
  });
});

window.setInterval(() => {
  updateSlide((currentSlide + 1) % 3);
}, 5200);

setLanguage(currentLang);
