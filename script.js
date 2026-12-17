// ==========================================
// KONFIGURASI UTAMA (ubah sesuai kebutuhan)
// ==========================================
const EVENT_TITLE = "Avengers: Secret Wars";
const TARGET_DATE = new Date("2027-12-17T00:00:00+07:00");
const PROGRESS_START = new Date("2026-12-17T00:00:00+07:00");
const AUTO_CYCLE_MS = 25000;

// Konstanta Spring Physics untuk 3D Cylindrical Odometer (identik di 60/120/144/240Hz)
const SPRING_OMEGA = 10.6;
const SPRING_ZETA = 0.89;
const SPRING_K = SPRING_OMEGA * SPRING_OMEGA;
const SPRING_C = 2 * SPRING_ZETA * SPRING_OMEGA;

const STORAGE_KEYS = {
  theme: "sw_countdown_theme_v2",
  unitMode: "sw_countdown_unit_mode_v2",
  tz: "sw_countdown_tz_v2",
};

const TIMEZONES = [
  { key: "wib", label: "WIB", tz: "Asia/Jakarta" },
  { key: "wita", label: "WITA", tz: "Asia/Makassar" },
  { key: "wit", label: "WIT", tz: "Asia/Jayapura" },
  {
    key: "local",
    label: "LOKAL",
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  },
  { key: "utc", label: "UTC", tz: "UTC" },
];

// ==========================================
// DEFINISI 4 TEMA VISUAL
// ==========================================
const THEMES = {
  incursion: {
    label: "Incursion",
    subtitleText: "THE MULTIVERSE CONVERGES",
    accent: [242, 196, 120],
    deep: [217, 45, 45],
    bright: [255, 244, 214],
    glow: [224, 52, 42],
    sub: ["#c68d3b", "#f6d99c", "#fffaf0"],
    coming: ["#d63628", "#ff7c52", "#ffe8bd"],
    metaColor: "#040102",
    shaderA: [0.22, 0.025, 0.028],
    shaderB: [0.44, 0.095, 0.025],
    shaderC: [0.36, 0.23, 0.072],
    shaderGain: 1.0,
    swirlStrength: 0.35,
    godDoom: 0.0,
  },
  imax: {
    label: "IMAX",
    subtitleText: "EXPERIENCE IT IN IMAX",
    accent: [222, 228, 238],
    deep: [108, 120, 146],
    bright: [255, 255, 255],
    glow: [195, 208, 232],
    sub: ["#8e96a6", "#e4e8f0", "#ffffff"],
    coming: ["#9ca4b4", "#e6ebf4", "#ffffff"],
    metaColor: "#030305",
    shaderA: [0.024, 0.026, 0.036],
    shaderB: [0.042, 0.048, 0.068],
    shaderC: [0.07, 0.076, 0.096],
    shaderGain: 0.58,
    swirlStrength: 0.05,
    godDoom: 0.0,
  },
  timeline: {
    label: "Timeline",
    subtitleText: "FOR ALL TIME · ALWAYS",
    accent: [245, 198, 108],
    deep: [134, 62, 214],
    bright: [255, 242, 218],
    glow: [168, 92, 246],
    sub: ["#c28a3e", "#f6d388", "#fff8ea"],
    coming: ["#8d4ce0", "#f4b95c", "#f3e8ff"],
    metaColor: "#050209",
    shaderA: [0.1, 0.032, 0.19],
    shaderB: [0.24, 0.088, 0.32],
    shaderC: [0.34, 0.22, 0.06],
    shaderGain: 0.94,
    swirlStrength: 0.22,
    godDoom: 0.0,
  },
  doom: {
    label: "God Emperor Doom",
    subtitleText: "ALL HAIL GOD EMPEROR DOOM",
    // Palet komik Secret Wars (2015): platinum-putih, emas berdaulat, & aksen Latverian emerald
    accent: [236, 206, 134],
    deep: [28, 148, 96],
    bright: [255, 253, 245],
    glow: [224, 214, 178],
    sub: ["#b4b2a8", "#f6f0dd", "#ffffff"],
    coming: ["#28b878", "#e8d59a", "#ffffff"],
    metaColor: "#050504",
    shaderA: [0.025, 0.095, 0.065],
    shaderB: [0.18, 0.155, 0.095],
    shaderC: [0.28, 0.26, 0.21],
    shaderGain: 0.98,
    swirlStrength: 0.32,
    godDoom: 1.0,
  },
};

const THEME_KEYS = Object.keys(THEMES);

// ==========================================
// DOM REFERENCES
// ==========================================
const htmlEl = document.documentElement;
const rootStyle = htmlEl.style;
const bodyEl = document.body;
const metaThemeEl = document.querySelector('meta[name="theme-color"]');

const subtitleEl = document.getElementById("subtitle");
const subtitleTextEl = document.getElementById("subtitleText");
const comingTagEl = document.getElementById("comingTag");
const minuteFillEl = document.getElementById("minuteFill");
const energyPulseEl = document.getElementById("energyPulse");

const milestoneBadgeEl = document.getElementById("milestoneBadge");
const milestoneTextEl = document.getElementById("milestoneText");

const countdownEl = document.getElementById("countdown");
const monthsBox = document.getElementById("monthsBox");
const monthsSep = document.getElementById("monthsSep");
const finishedMessageEl = document.getElementById("finishedMessage");
const replayBurstBtn = document.getElementById("replayBurstBtn");

const unitElements = {
  months: document.getElementById("months"),
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

const targetMetaBtn = document.getElementById("targetMetaBtn");
const targetDateTextEl = document.getElementById("targetDateText");
const journeyFillEl = document.getElementById("journeyFill");
const journeyDaysTextEl = document.getElementById("journeyDaysText");
const journeyPctTextEl = document.getElementById("journeyPctText");

const themeButtons = Array.from(document.querySelectorAll("[data-theme-btn]"));
const unitToggleBtn = document.getElementById("unitToggleBtn");
const unitToggleLabel = document.getElementById("unitToggleLabel");
const autoCycleBtn = document.getElementById("autoCycleBtn");
const shareBtn = document.getElementById("shareBtn");
const calBtn = document.getElementById("calBtn");
const calPopover = document.getElementById("calPopover");
const googleCalBtn = document.getElementById("googleCalBtn");
const icsCalBtn = document.getElementById("icsCalBtn");
const cleanBtn = document.getElementById("cleanBtn");
const cleanExitBtn = document.getElementById("cleanExitBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const fsEnterIcon = document.getElementById("fsEnterIcon");
const fsExitIcon = document.getElementById("fsExitIcon");
const shortcutsBtn = document.getElementById("shortcutsBtn");
const shortcutsPopover = document.getElementById("shortcutsPopover");
const toastEl = document.getElementById("toast");

const cursorGlowEl = document.getElementById("cursorGlow");
const shaderCanvas = document.getElementById("shaderCanvas");
const fxCanvas = document.getElementById("fxCanvas");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const BASE_DOC_TITLE = "Avengers: Secret Wars — Countdown";

// ==========================================
// PREFERENSI (URL QUERY > LOCALSTORAGE > DEFAULT)
// ==========================================
function loadPref(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (err) {
    return fallback;
  }
}

function savePref(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (err) {
    // Abaikan bila storage tidak tersedia
  }
}

function readInitialQueryParams() {
  try {
    const q = new URLSearchParams(window.location.search);
    return {
      theme: q.get("theme"),
      unit: q.get("unit"),
      tz: q.get("tz"),
    };
  } catch (err) {
    return { theme: null, unit: null, tz: null };
  }
}

const initParams = readInitialQueryParams();
const candidateTheme = initParams.theme || loadPref(STORAGE_KEYS.theme, "incursion");
let activeTheme = THEMES[candidateTheme] ? candidateTheme : "incursion";

const candidateUnit = initParams.unit || loadPref(STORAGE_KEYS.unitMode, "calendar");
let unitMode = candidateUnit === "totalDays" ? "totalDays" : "calendar";

const candidateTz = initParams.tz || loadPref(STORAGE_KEYS.tz, "wib");
let activeTzIndex = Math.max(
  0,
  TIMEZONES.findIndex((item) => item.key === candidateTz),
);

const curPalette = {
  accent: [...THEMES[activeTheme].accent],
  deep: [...THEMES[activeTheme].deep],
  bright: [...THEMES[activeTheme].bright],
  glow: [...THEMES[activeTheme].glow],
  shaderA: [...THEMES[activeTheme].shaderA],
  shaderB: [...THEMES[activeTheme].shaderB],
  shaderC: [...THEMES[activeTheme].shaderC],
  shaderGain: THEMES[activeTheme].shaderGain,
  swirlStrength: THEMES[activeTheme].swirlStrength,
  godDoom: THEMES[activeTheme].godDoom,
};

const themeWeights = {
  incursion: activeTheme === "incursion" ? 1 : 0,
  imax: activeTheme === "imax" ? 1 : 0,
  timeline: activeTheme === "timeline" ? 1 : 0,
  doom: activeTheme === "doom" ? 1 : 0,
};

let paletteSettled = true;
let toastTimer = null;
let cleanHintTimer = null;
let subtitleSwapTimer = null;
let autoCycleInterval = null;
let isAutoCycling = false;
let wakeLockSentinel = null;
let lowQualityMode = false;
let perfCheckActive = true;
let perfAccum = 0;
let perfFrames = 0;

// ==========================================
// UTILITAS UMUM & KALENDER
// ==========================================
function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpVecInto(target, dest, t) {
  let maxDiff = 0;
  for (let i = 0; i < 3; i++) {
    const d = dest[i] - target[i];
    if (Math.abs(d) > maxDiff) maxDiff = Math.abs(d);
    target[i] += d * t;
  }
  return maxDiff;
}

function pad(v) {
  return String(v).padStart(2, "0");
}

function addMonthsClamped(baseDate, monthsToAdd) {
  const totalMonths = baseDate.getMonth() + monthsToAdd;
  const targetYear = baseDate.getFullYear() + Math.floor(totalMonths / 12);
  const targetMonth = ((totalMonths % 12) + 12) % 12;
  const lastDay = new Date(targetYear, targetMonth + 1, 0).getDate();
  const clampedDay = Math.min(baseDate.getDate(), lastDay);
  return new Date(targetYear, targetMonth, clampedDay, baseDate.getHours(), baseDate.getMinutes(), baseDate.getSeconds(), baseDate.getMilliseconds());
}

function getCalendarDiff(now, target) {
  let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());
  let anchor = addMonthsClamped(now, months);
  if (anchor > target) {
    months -= 1;
    anchor = addMonthsClamped(now, months);
  }
  const rem = Math.max(0, target.getTime() - anchor.getTime());
  return {
    months,
    days: Math.floor(rem / 86400000),
    hours: Math.floor((rem % 86400000) / 3600000),
    minutes: Math.floor((rem % 3600000) / 60000),
    seconds: Math.floor((rem % 60000) / 1000),
  };
}

function getTotalDaysDiff(now, target) {
  const rem = Math.max(0, target.getTime() - now.getTime());
  return {
    months: 0,
    days: Math.floor(rem / 86400000),
    hours: Math.floor((rem % 86400000) / 3600000),
    minutes: Math.floor((rem % 3600000) / 60000),
    seconds: Math.floor((rem % 60000) / 1000),
  };
}

function formatTargetLabel(tzObj = TIMEZONES[activeTzIndex]) {
  try {
    const dFmt = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: tzObj.tz,
    }).format(TARGET_DATE);
    const tFmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: tzObj.tz,
    }).format(TARGET_DATE);
    return `${dFmt} · ${tFmt} ${tzObj.label}`.toUpperCase();
  } catch (err) {
    return "17 DESEMBER 2027 · 00:00 WIB";
  }
}

const idNumberFmt = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 2400);
}

// ==========================================
// SPRING-PHYSICS 3D CYLINDRICAL DIGIT REEL
// ==========================================
class DigitReel {
  constructor(initialChar) {
    this.slot = document.createElement("span");
    this.slot.className = "digit-slot";

    this.outEl = document.createElement("span");
    this.outEl.className = "digit-glyph";
    this.outEl.style.opacity = "0";
    this.outEl.style.visibility = "hidden";

    this.inEl = document.createElement("span");
    this.inEl.className = "digit-glyph";
    this.inEl.textContent = initialChar;

    this.slot.appendChild(this.outEl);
    this.slot.appendChild(this.inEl);

    this.prevChar = initialChar;
    this.currChar = initialChar;
    this.pos = 1;
    this.vel = 0;
    this.delay = 0;
    this.running = false;
  }

  snap(ch) {
    this.prevChar = ch;
    this.currChar = ch;
    this.pos = 1;
    this.vel = 0;
    this.delay = 0;
    this.running = false;

    this.outEl.style.opacity = "0";
    this.outEl.style.visibility = "hidden";
    this.outEl.style.filter = "none";

    this.inEl.textContent = ch;
    this.inEl.style.visibility = "visible";
    this.inEl.style.opacity = "1";
    this.inEl.style.transform = "translate3d(0, 0, 0) rotateX(0deg) scale(1)";
    this.inEl.style.filter = "none";
    this.inEl.style.color = "";
    this.inEl.style.textShadow = "";
  }

  setTarget(nextChar, animate, delaySec = 0) {
    if (!animate || prefersReducedMotion || document.hidden) {
      this.snap(nextChar);
      return;
    }
    if (nextChar === this.currChar) return;

    if (this.running) {
      this.prevChar = this.currChar;
      this.currChar = nextChar;
      this.pos = 0;
      this.vel = Math.min(Math.max(this.vel, 0), 1.4);
      this.delay = 0;
    } else {
      this.prevChar = this.currChar;
      this.currChar = nextChar;
      this.pos = 0;
      this.vel = 0;
      this.delay = delaySec;
      this.running = true;
    }

    this.outEl.textContent = this.prevChar;
    this.inEl.textContent = this.currChar;
    this.outEl.style.visibility = "visible";
    this.inEl.style.visibility = "visible";
  }

  update(dt, accentRGB, brightRGB, glowRGB) {
    if (!this.running) return;

    if (this.delay > 0) {
      this.delay -= dt;
      this.inEl.style.opacity = "0";
      this.outEl.style.opacity = "1";
      this.outEl.style.transform = "translate3d(0, 0, 0) rotateX(0deg) scale(1)";
      this.outEl.style.filter = "none";
      return;
    }

    let rem = Math.min(dt, 0.05);
    const maxStep = 1 / 240;
    while (rem > 0) {
      const step = Math.min(rem, maxStep);
      const force = (1 - this.pos) * SPRING_K;
      const damp = -this.vel * SPRING_C;
      this.vel += (force + damp) * step;
      this.pos += this.vel * step;
      rem -= step;
    }

    if (Math.abs(1 - this.pos) < 0.0014 && Math.abs(this.vel) < 0.008) {
      this.snap(this.currChar);
      return;
    }

    const rawP = this.pos;
    const u = Math.max(0, Math.min(1, rawP));
    const speed = Math.abs(this.vel);
    const blurPx = Math.min(2.1, speed * 0.24);
    const blurStyle = blurPx > 0.14 ? `blur(${blurPx.toFixed(2)}px)` : "none";

    const heat = Math.max(0, Math.sin(u * Math.PI));
    const cr = Math.round(lerp(248, brightRGB[0], heat));
    const cg = Math.round(lerp(244, brightRGB[1], heat));
    const cb = Math.round(lerp(238, brightRGB[2], heat));

    const outY = -rawP * 76;
    const outRot = rawP * 58;
    const outScale = 1 - u * 0.14;
    const outOpacity = Math.pow(1 - u, 1.55);

    this.outEl.style.opacity = outOpacity.toFixed(3);
    this.outEl.style.transform = `translate3d(0, ${outY.toFixed(2)}%, 0) rotateX(${outRot.toFixed(2)}deg) scale(${outScale.toFixed(4)})`;
    this.outEl.style.filter = blurStyle;

    const inY = (1 - rawP) * 76;
    const inRot = -(1 - rawP) * 58;
    const inScale = 0.86 + Math.min(rawP, 1.03) * 0.14;
    const inOpacity = Math.pow(Math.max(0, Math.min(1, rawP)), 0.72);

    this.inEl.style.opacity = inOpacity.toFixed(3);
    this.inEl.style.transform = `translate3d(0, ${inY.toFixed(2)}%, 0) rotateX(${inRot.toFixed(2)}deg) scale(${inScale.toFixed(4)})`;
    this.inEl.style.filter = blurStyle;
    this.inEl.style.color = `rgb(${cr}, ${cg}, ${cb})`;
    this.inEl.style.textShadow =
      `0 0 ${(18 + heat * 15).toFixed(1)}px rgba(${accentRGB[0] | 0}, ${accentRGB[1] | 0}, ${accentRGB[2] | 0}, ${(0.28 + heat * 0.56).toFixed(3)}), ` +
      `0 0 ${(heat * 18).toFixed(1)}px rgba(${glowRGB[0] | 0}, ${glowRGB[1] | 0}, ${glowRGB[2] | 0}, ${(heat * 0.52).toFixed(3)}), ` +
      `0 4px 16px rgba(0, 0, 0, 0.94)`;
  }
}

class DigitGroup {
  constructor(el, baseDelay) {
    this.el = el;
    this.baseDelay = baseDelay;
    this.reels = [];
  }

  setValue(valueStr, animate) {
    const chars = String(valueStr).split("");
    this.el.setAttribute("aria-label", valueStr);

    if (this.reels.length !== chars.length) {
      this.el.innerHTML = "";
      this.reels = chars.map((ch) => {
        const reel = new DigitReel(ch);
        this.el.appendChild(reel.slot);
        return reel;
      });
      return;
    }

    const lastIdx = chars.length - 1;
    chars.forEach((ch, idx) => {
      const internalOffset = (lastIdx - idx) * 0.036;
      this.reels[idx].setTarget(ch, animate, this.baseDelay + internalOffset);
    });
  }

  update(dt, accentRGB, brightRGB, glowRGB) {
    for (let i = 0; i < this.reels.length; i++) {
      this.reels[i].update(dt, accentRGB, brightRGB, glowRGB);
    }
  }
}

const digitGroups = {
  months: new DigitGroup(unitElements.months, 0.2),
  days: new DigitGroup(unitElements.days, 0.15),
  hours: new DigitGroup(unitElements.hours, 0.1),
  minutes: new DigitGroup(unitElements.minutes, 0.05),
  seconds: new DigitGroup(unitElements.seconds, 0),
};

// ==========================================
// WEBGL GLSL SHADER (4 TEMA + GOD EMPEROR RAYS)
// ==========================================
const nebula = {
  gl: null,
  program: null,
  uniforms: {},
  ready: false,
};

const VERT_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC_BODY = `
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_pulse;
  uniform vec3 u_colA;
  uniform vec3 u_colB;
  uniform vec3 u_colC;
  uniform float u_gain;
  uniform float u_swirl;
  uniform float u_godDoom;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float minDim = max(1.0, min(u_resolution.x, u_resolution.y));
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / minDim;
    p -= u_mouse * 0.06;

    float t = u_time * 0.14;
    vec2 center = vec2(0.0, 0.07);
    vec2 rel = p - center;

    float rad = length(rel);
    float ang = t * 0.24 + exp(-rad * 1.4) * u_swirl;
    mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    vec2 sp = rot * rel;

    vec2 q = vec2(
      fbm(sp * 1.12 + vec2(0.0, 0.0) + t * 0.55),
      fbm(sp * 1.12 + vec2(5.2, 1.3) - t * 0.45)
    );
    vec2 r = vec2(
      fbm(sp * 1.08 + 2.2 * q + vec2(1.7, 9.2) + t * 0.36),
      fbm(sp * 1.08 + 2.2 * q + vec2(8.3, 2.8) - t * 0.42)
    );
    float f = fbm(sp * 1.04 + 1.8 * r);

    float dist = length((uv - vec2(0.5, 0.42)) * vec2(1.06, 1.26));
    float focus = exp(-dist * dist * 2.45);

    float ridge = smoothstep(0.30, 0.88, f);
    float glow = pow(max(0.0001, f - 0.34), 2.1);
    float vein = pow(max(0.0001, length(r) - 0.62), 2.3);

    vec3 col = vec3(0.012, 0.009, 0.011);
    col += u_colA * ridge * (0.42 + 0.84 * focus) * u_gain;
    col += u_colB * glow * (0.36 + 0.90 * focus) * u_gain;
    col += u_colC * vein * focus * 0.62 * u_gain;

    // Crepuscular Divine God-Rays khusus tema God Emperor Doom
    if (u_godDoom > 0.005) {
      float theta = atan(rel.y, rel.x);
      float ray1 = pow(max(0.0, sin(theta * 12.0 + t * 0.95) * 0.5 + 0.5), 5.0);
      float ray2 = pow(max(0.0, cos(theta * 6.0 - t * 0.65) * 0.5 + 0.5), 4.0);
      float falloff = exp(-rad * 1.55) * smoothstep(0.03, 0.24, rad);
      float haloRing = exp(-pow(max(0.0, abs(rad - 0.36)) * 6.2, 2.0));

      vec3 divineGold = vec3(0.42, 0.36, 0.22);
      vec3 divineWhite = vec3(0.52, 0.50, 0.42);
      vec3 emeraldRim = vec3(0.06, 0.28, 0.17);

      col += divineGold * (ray1 * 0.36 + ray2 * 0.24) * falloff * u_godDoom;
      col += divineWhite * haloRing * 0.16 * u_godDoom;
      col += emeraldRim * smoothstep(0.32, 0.86, f) * (1.0 - focus * 0.55) * 0.38 * u_godDoom;
    }

    float breath = 1.0 + u_pulse * 0.26 + 0.045 * sin(u_time * 0.8);
    col *= breath;

    float vig = smoothstep(1.26, 0.22, length((uv - 0.5) * vec2(1.15, 1.06)));
    col *= mix(0.24, 1.0, vig);

    vec3 maxCap = mix(vec3(0.29, 0.24, 0.28), vec3(0.36, 0.33, 0.27), u_godDoom);
    col = min(col, maxCap);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function initWebGL() {
  if (!shaderCanvas || prefersReducedMotion) return;
  try {
    const gl = shaderCanvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    const prec = hp && hp.precision > 0 ? "precision highp float;" : "precision mediump float;";
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, `${prec}\n${FRAG_SRC_BODY}`);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const loc = gl.getAttribLocation(program, "a_pos");
    gl.useProgram(program);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    nebula.gl = gl;
    nebula.program = program;
    nebula.uniforms = {
      time: gl.getUniformLocation(program, "u_time"),
      resolution: gl.getUniformLocation(program, "u_resolution"),
      mouse: gl.getUniformLocation(program, "u_mouse"),
      pulse: gl.getUniformLocation(program, "u_pulse"),
      colA: gl.getUniformLocation(program, "u_colA"),
      colB: gl.getUniformLocation(program, "u_colB"),
      colC: gl.getUniformLocation(program, "u_colC"),
      gain: gl.getUniformLocation(program, "u_gain"),
      swirl: gl.getUniformLocation(program, "u_swirl"),
      godDoom: gl.getUniformLocation(program, "u_godDoom"),
    };
    nebula.ready = true;
    resizeShader();
    shaderCanvas.classList.add("is-ready");

    shaderCanvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      nebula.ready = false;
      shaderCanvas.classList.remove("is-ready");
    });
  } catch (err) {
    nebula.ready = false;
  }
}

function resizeShader() {
  if (!nebula.ready || !nebula.gl) return;
  const maxScale = lowQualityMode ? 0.58 : 0.85;
  const scale = Math.min(window.devicePixelRatio || 1, maxScale);
  const w = Math.max(1, Math.round(window.innerWidth * scale));
  const h = Math.max(1, Math.round(window.innerHeight * scale));
  if (shaderCanvas.width !== w || shaderCanvas.height !== h) {
    shaderCanvas.width = w;
    shaderCanvas.height = h;
    nebula.gl.viewport(0, 0, w, h);
  }
}

// ==========================================
// CANVAS 2D ENGINE (4 SIGNATURE EFFECT LAYERS)
// ==========================================
const fx = {
  ctx: fxCanvas ? fxCanvas.getContext("2d") : null,
  width: 0,
  height: 0,
  dpr: 1,
  stars: [],
  embers: [],
  cracks: [],
  hexShards: [],
  ripples: [],
  bursts: [],
  sprites: { gold: null, crimson: null, ice: null, violet: null, emerald: null, ivory: null },
};

const state = {
  rafId: null,
  tickTimeoutId: null,
  lastTime: 0,
  elapsed: 0,
  isFinished: false,
  milestoneBoost: 0,
  lastMilestoneKey: "",
  lastTabKey: "",
  lastValues: { months: null, days: null, hours: null, minutes: null, seconds: null },
  pointerX: 0,
  pointerY: 0,
  pointerRawX: 0,
  pointerRawY: 0,
  pointerActive: false,
  smoothX: 0,
  smoothY: 0,
  glowX: 0,
  glowY: 0,
  pulseEnergy: 0,
};

function createGlowSprite(inner, mid, outer = "rgba(0,0,0,0)") {
  const size = 64;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const c = off.getContext("2d");
  const g = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.24, mid);
  g.addColorStop(0.6, outer);
  g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, size, size);
  return off;
}

// Retakan Multiverse tepi layar (Incursion)
function buildMultiverseCracks() {
  fx.cracks = [];
  const w = fx.width || window.innerWidth;
  const h = fx.height || window.innerHeight;
  const origins = [
    { x: -10, y: h * 0.24, ang: 0.22, len: w * 0.26 },
    { x: -10, y: h * 0.72, ang: -0.26, len: w * 0.22 },
    { x: w + 10, y: h * 0.2, ang: Math.PI - 0.18, len: w * 0.27 },
    { x: w + 10, y: h * 0.76, ang: Math.PI + 0.28, len: w * 0.23 },
  ];

  let seed = 4219;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  function makeBranch(x, y, ang, length, depth) {
    const pts = [{ x, y }];
    const steps = depth === 0 ? 10 : 6;
    let cx = x;
    let cy = y;
    let ca = ang;
    const stepLen = length / steps;

    for (let i = 0; i < steps; i++) {
      ca += (rnd() - 0.5) * 0.42;
      cx += Math.cos(ca) * stepLen;
      cy += Math.sin(ca) * stepLen;
      pts.push({ x: cx, y: cy });

      if (depth < 1 && i > 2 && i < steps - 1 && rnd() < 0.55) {
        makeBranch(cx, cy, ca + (rnd() > 0.5 ? 0.58 : -0.58), length * 0.46, depth + 1);
      }
    }
    fx.cracks.push({ pts, depth, phase: rnd() * Math.PI * 2 });
  }

  origins.forEach((o) => makeBranch(o.x, o.y, o.ang, o.len, 0));
}

// Pecahan Heksagonal Domain Battleworld di pinggir layar (God Emperor Doom)
function buildBattleworldShards() {
  fx.hexShards = [];
  const w = fx.width || window.innerWidth;
  const h = fx.height || window.innerHeight;
  const count = w < 680 ? 8 : 14;
  for (let i = 0; i < count; i++) {
    const isLeft = i % 2 === 0;
    const xSpread = isLeft ? 0.04 + Math.random() * 0.2 : 0.76 + Math.random() * 0.2;
    fx.hexShards.push({
      x: xSpread * w,
      y: (0.1 + Math.random() * 0.8) * h,
      r: (14 + Math.random() * 24) * (w < 680 ? 0.72 : 1),
      rot: Math.random() * Math.PI,
      rotSpd: (Math.random() > 0.5 ? 1 : -1) * (0.04 + Math.random() * 0.07),
      driftAmp: 10 + Math.random() * 14,
      driftFreq: 0.28 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      isEmerald: i % 3 === 0,
      depth: 0.35 + Math.random() * 0.65,
    });
  }
}

function makeStar() {
  return {
    x: Math.random() * (fx.width || window.innerWidth),
    y: Math.random() * (fx.height || window.innerHeight),
    r: 0.4 + Math.random() * 1.15,
    alpha: 0.14 + Math.random() * 0.4,
    twinkleFreq: 0.65 + Math.random() * 1.9,
    phase: Math.random() * Math.PI * 2,
    depth: 0.16 + Math.random() * 0.5,
  };
}

function makeEmber(randomY = true) {
  const w = fx.width || window.innerWidth;
  const h = fx.height || window.innerHeight;
  const depth = 0.35 + Math.random() * 0.9;
  const isBokeh = Math.random() < 0.15;
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : h + 18 + Math.random() * 64,
    size: isBokeh ? (22 + Math.random() * 30) * depth : (4.5 + Math.random() * 12) * depth,
    vy: (isBokeh ? 8 + Math.random() * 13 : 14 + Math.random() * 34) * depth,
    driftAmp: isBokeh ? 18 + Math.random() * 26 : 10 + Math.random() * 22,
    driftFreq: 0.32 + Math.random() * 0.72,
    phase: Math.random() * Math.PI * 2,
    alphaBase: isBokeh ? 0.08 + Math.random() * 0.11 : 0.22 + Math.random() * 0.5,
    twinkleFreq: 1.0 + Math.random() * 2.0,
    depth,
    isBokeh,
    altIdx: iModPick(Math.random()),
    trail: isBokeh ? 0 : 0.11 + Math.random() * 0.14,
  };
}

function iModPick(r) {
  if (r < 0.5) return 0;
  if (r < 0.8) return 1;
  return 2;
}

function spawnShockwave(x, y, power = 1) {
  if (prefersReducedMotion || !fx.ctx || document.hidden) return;
  const maxR = Math.max(fx.width, fx.height) * 0.54 * Math.min(power, 1.5);
  fx.ripples.push({
    x,
    y,
    radius: 10,
    maxRadius: maxR,
    alpha: Math.min(0.44, 0.26 * power),
    lineWidth: 1.25 + power * 0.65,
    rgb: `${Math.round(curPalette.accent[0])}, ${Math.round(curPalette.accent[1])}, ${Math.round(curPalette.accent[2])}`,
  });

  if (activeTheme === "doom" && power >= 0.75) {
    // Gelombang kembar emerald untuk God Emperor Doom
    fx.ripples.push({
      x,
      y,
      radius: 2,
      maxRadius: maxR * 0.82,
      alpha: Math.min(0.32, 0.18 * power),
      lineWidth: 1.0,
      rgb: "46, 206, 134",
    });
  }
}

function pickThemeSprite(altIdx) {
  if (activeTheme === "imax") return fx.sprites.ice;
  if (activeTheme === "doom") {
    if (altIdx === 0) return fx.sprites.ivory;
    if (altIdx === 1) return fx.sprites.gold;
    return fx.sprites.emerald;
  }
  if (activeTheme === "timeline") return altIdx === 0 ? fx.sprites.gold : fx.sprites.violet;
  return altIdx === 0 ? fx.sprites.gold : fx.sprites.crimson;
}

function spawnSparkBurst(x, y, count = 18) {
  if (prefersReducedMotion || !fx.ctx || document.hidden) return;
  const maxB = lowQualityMode ? 70 : 140;
  for (let i = 0; i < count && fx.bursts.length < maxB; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 52 + Math.random() * 235;
    fx.bursts.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 22,
      size: 4 + Math.random() * 10,
      life: 1,
      decay: 0.45 + Math.random() * 0.55,
      sprite: pickThemeSprite(i % 3),
    });
  }
}

function triggerThemeSurge(x = fx.width * 0.5, y = fx.height * 0.44, power = 1.15) {
  state.pulseEnergy = Math.min(1, state.pulseEnergy + 0.68);
  spawnShockwave(x, y, power);
  spawnSparkBurst(x, y, Math.round(28 * power));
}

// 1. Layer Incursion: Retakan dimensi merah-emas
function drawIncursionLayer(ctx, weight, t) {
  if (weight <= 0.01) return;
  const px = state.smoothX * 14;
  const py = state.smoothY * 9;
  const boost = 1 + state.pulseEnergy * 0.45 + state.milestoneBoost * 0.55;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let i = 0; i < fx.cracks.length; i++) {
    const c = fx.cracks[i];
    const pulse = 0.72 + 0.28 * Math.sin(t * 1.15 + c.phase);
    const baseA = (c.depth === 0 ? 0.24 : 0.13) * weight * pulse * boost;

    ctx.beginPath();
    c.pts.forEach((pt, idx) => {
      const dx = pt.x + px;
      const dy = pt.y + py;
      if (idx === 0) ctx.moveTo(dx, dy);
      else ctx.lineTo(dx, dy);
    });
    ctx.strokeStyle = `rgba(224, 52, 42, ${Math.min(0.42, baseA).toFixed(3)})`;
    ctx.lineWidth = c.depth === 0 ? 7 : 3.5;
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 224, 152, ${Math.min(0.55, baseA * 1.35).toFixed(3)})`;
    ctx.lineWidth = c.depth === 0 ? 1.25 : 0.75;
    ctx.stroke();
  }
  ctx.restore();
}

// 2. Layer IMAX: Anamorphic Lens Flare & Bingkai Crosshair Bioskop Tipis
function drawImaxLayer(ctx, weight, t) {
  if (weight <= 0.01) return;
  const w = fx.width;
  const h = fx.height;
  const flareY = h * 0.48 + state.smoothY * 14;
  const flareX = w * (0.5 + Math.sin(t * 0.22) * 0.18) + state.smoothX * 36;
  const alpha = weight * (0.28 + state.pulseEnergy * 0.14);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const hGrad = ctx.createLinearGradient(0, flareY, w, flareY);
  hGrad.addColorStop(0, "rgba(180, 200, 235, 0)");
  hGrad.addColorStop(0.5, `rgba(226, 236, 255, ${(alpha * 0.95).toFixed(3)})`);
  hGrad.addColorStop(1, "rgba(180, 200, 235, 0)");
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, flareY - 1, w, 2);

  ctx.save();
  ctx.translate(flareX, flareY);
  ctx.scale(4.6, 0.32);
  const oGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.min(w * 0.14, 180));
  oGrad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.55).toFixed(3)})`);
  oGrad.addColorStop(0.4, `rgba(170, 198, 240, ${(alpha * 0.24).toFixed(3)})`);
  oGrad.addColorStop(1, "rgba(170, 198, 240, 0)");
  ctx.fillStyle = oGrad;
  ctx.beginPath();
  ctx.arc(0, 0, Math.min(w * 0.14, 180), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const ghostX = w - flareX;
  ctx.globalAlpha = weight * 0.22;
  ctx.drawImage(fx.sprites.ice, ghostX - 44, flareY - 44, 88, 88);

  // Tanda framing sudut tipis ala layar proyeksi IMAX
  ctx.globalAlpha = 1;
  ctx.strokeStyle = `rgba(218, 226, 240, ${(0.12 * weight).toFixed(3)})`;
  ctx.lineWidth = 1;
  const padM = Math.min(w, h) * 0.055;
  const tick = 14;
  [
    [padM, padM, 1, 1],
    [w - padM, padM, -1, 1],
    [padM, h - padM, 1, -1],
    [w - padM, h - padM, -1, -1],
  ].forEach(([cx, cy, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * tick);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * tick, cy);
    ctx.stroke();
  });

  ctx.restore();
}

// 3. Layer Timeline: Cabang Timeline TVA / Void
function drawTimelineLayer(ctx, weight, t) {
  if (weight <= 0.01) return;
  const w = fx.width;
  const cy = fx.height * 0.5 + state.smoothY * 8;
  const strands = [
    { amp: 24, freq: 0.0034, speed: 0.38, spread: 0, col: "245, 198, 108", lw: 1.8, alpha: 0.32 },
    { amp: 48, freq: 0.0042, speed: 0.3, spread: -1.0, col: "168, 92, 246", lw: 1.15, alpha: 0.24 },
    { amp: 52, freq: 0.0038, speed: -0.26, spread: 1.0, col: "168, 92, 246", lw: 1.15, alpha: 0.22 },
    { amp: 76, freq: 0.0029, speed: 0.22, spread: 0.65, col: "245, 198, 108", lw: 0.9, alpha: 0.18 },
    { amp: 72, freq: 0.0031, speed: -0.2, spread: -0.65, col: "130, 186, 255", lw: 0.85, alpha: 0.16 },
  ];

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  strands.forEach((s) => {
    const grad = ctx.createLinearGradient(0, cy, w, cy);
    grad.addColorStop(0, `rgba(${s.col}, 0)`);
    grad.addColorStop(0.2, `rgba(${s.col}, ${(s.alpha * weight).toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(${s.col}, ${(s.alpha * weight * 1.25).toFixed(3)})`);
    grad.addColorStop(0.8, `rgba(${s.col}, ${(s.alpha * weight).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${s.col}, 0)`);

    ctx.beginPath();
    for (let x = 0; x <= w; x += 24) {
      const nx = (x / w - 0.5) * 2;
      const diverge = Math.pow(Math.abs(nx), 1.4) * s.spread * 95;
      const y = cy + diverge + Math.sin(x * s.freq + t * s.speed) * s.amp * (0.45 + Math.abs(nx) * 0.7) + Math.cos(x * s.freq * 1.6 - t * s.speed * 0.7) * 10;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = s.lw;
    ctx.stroke();
  });
  ctx.restore();
}

// 4. Layer God Emperor Doom: Mahkota Sinar Suci, Segel Berlian, Astrolabe Emas-Platinum & Domain Heksagonal
function drawGodDoomLayer(ctx, weight, t) {
  if (weight <= 0.01) return;
  const cx = fx.width * 0.5 + state.smoothX * 16;
  const cy = fx.height * 0.41 + state.smoothY * 10;
  const baseR = Math.min(fx.width, fx.height) * 0.36;
  const pulse = 1 + state.pulseEnergy * 0.035 + state.milestoneBoost * 0.02;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  // A. Pecahan Domain Battleworld (heksagon halus mengambang di tepi kiri-kanan)
  for (let i = 0; i < fx.hexShards.length; i++) {
    const h = fx.hexShards[i];
    const hx = h.x + state.smoothX * 20 * h.depth;
    const hy = h.y + Math.sin(t * h.driftFreq + h.phase) * h.driftAmp + state.smoothY * 12 * h.depth;
    const hr = h.r;
    const ha = (0.09 + 0.05 * Math.sin(t * 0.9 + h.phase)) * weight * (1 + state.pulseEnergy * 0.4);

    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(h.rot + t * h.rotSpd);
    ctx.beginPath();
    for (let v = 0; v < 6; v++) {
      const a = (v / 6) * Math.PI * 2;
      const vx = Math.cos(a) * hr;
      const vy = Math.sin(a) * hr;
      if (v === 0) ctx.moveTo(vx, vy);
      else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.strokeStyle = h.isEmerald ? `rgba(52, 214, 140, ${ha.toFixed(3)})` : `rgba(244, 224, 168, ${ha.toFixed(3)})`;
    ctx.lineWidth = 1.05;
    ctx.stroke();

    // Titik sudut putih lembut
    ctx.fillStyle = `rgba(255, 252, 240, ${(ha * 1.4).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // B. Pusat Halo Kekaisaran God Emperor Doom
  ctx.translate(cx, cy);
  ctx.scale(pulse, pulse * 0.94);

  // 12 Sinar Mahkota Ilahi (bergantian panjang-pendek, berputar amat perlahan)
  ctx.save();
  ctx.rotate(t * 0.032);
  const rayCount = 12;
  for (let i = 0; i < rayCount; i++) {
    const a = (i / rayCount) * Math.PI * 2;
    const isMajor = i % 2 === 0;
    const innerR = baseR * (isMajor ? 0.62 : 0.72);
    const outerR = baseR * (isMajor ? 1.42 : 1.18);
    const rayAlpha = (isMajor ? 0.22 : 0.12) * weight * (1 + state.pulseEnergy * 0.55);

    const x1 = Math.cos(a) * innerR;
    const y1 = Math.sin(a) * innerR;
    const x2 = Math.cos(a) * outerR;
    const y2 = Math.sin(a) * outerR;

    const rGrad = ctx.createLinearGradient(x1, y1, x2, y2);
    rGrad.addColorStop(0, `rgba(255, 252, 240, ${(rayAlpha * 1.25).toFixed(3)})`);
    rGrad.addColorStop(0.55, `rgba(238, 208, 132, ${(rayAlpha * 0.7).toFixed(3)})`);
    rGrad.addColorStop(1, "rgba(238, 208, 132, 0)");

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = rGrad;
    ctx.lineWidth = isMajor ? 2.0 : 1.1;
    ctx.lineCap = "round";
    ctx.stroke();
  }
  ctx.restore();

  // Segel Berlian / Mahkota Kembar (simetris seperti jubah putih-emas God Emperor)
  ctx.save();
  ctx.rotate(-t * 0.018);
  const sqR = baseR * 0.96;
  ctx.strokeStyle = `rgba(255, 250, 232, ${(0.11 * weight).toFixed(3)})`;
  ctx.lineWidth = 0.95;
  for (let d = 0; d < 2; d++) {
    ctx.save();
    ctx.rotate(d * (Math.PI / 4));
    ctx.beginPath();
    ctx.rect(-sqR * 0.72, -sqR * 0.72, sqR * 1.44, sqR * 1.44);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 3 Lingkaran Astrolabe Platinum-Emas-Emerald
  const ringDefs = [
    { r: baseR * 0.86, spd: 0.048, a: 0.24 * weight, col: "255, 252, 242", w: 1.2, segs: 3, arc: 1.2 },
    { r: baseR * 1.05, spd: -0.032, a: 0.21 * weight, col: "236, 202, 118", w: 1.15, segs: 4, arc: 0.96 },
    { r: baseR * 1.24, spd: 0.02, a: 0.16 * weight, col: "48, 212, 138", w: 0.95, segs: 2, arc: 1.55 },
  ];

  ringDefs.forEach((d, idx) => {
    const rot = t * d.spd + idx * 0.85;
    const step = (Math.PI * 2) / d.segs;
    ctx.strokeStyle = `rgba(${d.col}, ${d.a.toFixed(3)})`;
    ctx.lineWidth = d.w;
    ctx.lineCap = "round";
    for (let s = 0; s < d.segs; s++) {
      const start = rot + s * step;
      const end = start + d.arc;
      ctx.beginPath();
      ctx.arc(0, 0, d.r, start, end);
      ctx.stroke();

      // Node cahaya halus di ujung busur
      const nx = Math.cos(end) * d.r;
      const ny = Math.sin(end) * d.r;
      ctx.globalAlpha = Math.min(0.62, d.a * 2.5);
      ctx.drawImage(fx.sprites.ivory, nx - 7, ny - 7, 14, 14);
      ctx.globalAlpha = 1;
    }
  });

  // Dial tipis 48 garis di lingkar dalam
  ctx.save();
  ctx.rotate(t * 0.012);
  ctx.strokeStyle = `rgba(248, 236, 198, ${(0.14 * weight).toFixed(3)})`;
  ctx.lineWidth = 0.85;
  for (let i = 0; i < 48; i++) {
    const ang = (i / 48) * Math.PI * 2;
    const inner = baseR * 0.95;
    const outer = baseR * (i % 4 === 0 ? 1.02 : 0.985);
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * inner, Math.sin(ang) * inner);
    ctx.lineTo(Math.cos(ang) * outer, Math.sin(ang) * outer);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}

function resizeFx() {
  if (!fx.ctx) return;
  const maxDpr = lowQualityMode ? 1.2 : 2;
  fx.dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  fx.width = window.innerWidth;
  fx.height = window.innerHeight;

  fxCanvas.width = Math.round(fx.width * fx.dpr);
  fxCanvas.height = Math.round(fx.height * fx.dpr);
  fxCanvas.style.width = `${fx.width}px`;
  fxCanvas.style.height = `${fx.height}px`;
  fx.ctx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);

  buildMultiverseCracks();
  buildBattleworldShards();

  if (!state.pointerActive) {
    state.glowX = fx.width * 0.5;
    state.glowY = fx.height * 0.5;
  }

  const starTarget = fx.width < 680 ? 42 : 84;
  const emberTarget = fx.width < 680 ? 28 : 54;
  if (fx.stars.length === 0) {
    for (let i = 0; i < starTarget; i++) fx.stars.push(makeStar());
  }
  if (fx.embers.length === 0) {
    for (let i = 0; i < emberTarget; i++) fx.embers.push(makeEmber(true));
  }
}

// ==========================================
// TEMA, AUTO-CYCLE, MILESTONE, & PROGRESS
// ==========================================
function swapSubtitleSmoothly(newText, instant = false) {
  if (!subtitleTextEl) return;
  if (instant || subtitleTextEl.textContent === newText) {
    subtitleTextEl.textContent = newText;
    return;
  }
  if (subtitleSwapTimer) clearTimeout(subtitleSwapTimer);
  subtitleTextEl.classList.add("is-swapping");
  subtitleSwapTimer = setTimeout(() => {
    subtitleTextEl.textContent = newText;
    subtitleTextEl.classList.remove("is-swapping");
  }, 240);
}

function setTheme(themeName, silent = false, fromAuto = false) {
  if (!THEMES[themeName]) return;
  activeTheme = themeName;
  paletteSettled = false;

  const t = THEMES[themeName];
  htmlEl.setAttribute("data-theme", themeName);
  rootStyle.setProperty("--sub-a", t.sub[0]);
  rootStyle.setProperty("--sub-b", t.sub[1]);
  rootStyle.setProperty("--sub-c", t.sub[2]);
  rootStyle.setProperty("--coming-a", t.coming[0]);
  rootStyle.setProperty("--coming-b", t.coming[1]);
  rootStyle.setProperty("--coming-c", t.coming[2]);

  if (silent) {
    curPalette.accent = [...t.accent];
    curPalette.deep = [...t.deep];
    curPalette.bright = [...t.bright];
    curPalette.glow = [...t.glow];
    curPalette.shaderA = [...t.shaderA];
    curPalette.shaderB = [...t.shaderB];
    curPalette.shaderC = [...t.shaderC];
    curPalette.shaderGain = t.shaderGain;
    curPalette.swirlStrength = t.swirlStrength;
    curPalette.godDoom = t.godDoom;
    THEME_KEYS.forEach((k) => {
      themeWeights[k] = k === themeName ? 1 : 0;
    });
    rootStyle.setProperty("--accent-rgb", `${t.accent[0]}, ${t.accent[1]}, ${t.accent[2]}`);
    rootStyle.setProperty("--accent-deep-rgb", `${t.deep[0]}, ${t.deep[1]}, ${t.deep[2]}`);
    rootStyle.setProperty("--accent-bright-rgb", `${t.bright[0]}, ${t.bright[1]}, ${t.bright[2]}`);
    rootStyle.setProperty("--glow-rgb", `${t.glow[0]}, ${t.glow[1]}, ${t.glow[2]}`);
    paletteSettled = true;
  }

  swapSubtitleSmoothly(t.subtitleText, silent);
  if (metaThemeEl) metaThemeEl.setAttribute("content", t.metaColor);

  themeButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeBtn === themeName);
  });

  savePref(STORAGE_KEYS.theme, themeName);

  if (!silent && !fromAuto && isAutoCycling) {
    toggleAutoCycle(false, true);
  }

  if (!silent) {
    state.pulseEnergy = Math.min(1, state.pulseEnergy + 0.52);
    spawnShockwave(fx.width * 0.5, fx.height * 0.43, 1.08);
    if (themeName === "doom") {
      spawnSparkBurst(fx.width * 0.5, fx.height * 0.42, 22);
    }
    if (prefersReducedMotion) drawStaticFrame();
  }
}

function toggleAutoCycle(forceState = null, quiet = false) {
  const next = forceState === null ? !isAutoCycling : forceState;
  isAutoCycling = next;
  if (autoCycleBtn) {
    autoCycleBtn.classList.toggle("is-active", next);
    autoCycleBtn.setAttribute("aria-pressed", String(next));
  }

  if (autoCycleInterval) {
    clearInterval(autoCycleInterval);
    autoCycleInterval = null;
  }

  if (next) {
    autoCycleInterval = setInterval(() => {
      if (document.hidden) return;
      const idx = THEME_KEYS.indexOf(activeTheme);
      const nextTheme = THEME_KEYS[(idx + 1) % THEME_KEYS.length];
      setTheme(nextTheme, false, true);
    }, AUTO_CYCLE_MS);
    if (!quiet) showToast("Auto tema aktif (25 detik)");
  } else if (!quiet) {
    showToast("Auto tema nonaktif");
  }
}

function applyUnitMode(silent = false) {
  const isTotal = unitMode === "totalDays";
  if (monthsBox) monthsBox.hidden = isTotal;
  if (monthsSep) monthsSep.hidden = isTotal;
  if (unitToggleLabel) {
    unitToggleLabel.textContent = isTotal ? "Bulan : Hari" : "Total Hari";
  }
  savePref(STORAGE_KEYS.unitMode, unitMode);
  if (!silent) {
    updateCountdown(false);
    showToast(isTotal ? "Mode Total Hari" : "Mode Bulan : Hari");
  }
}

function cycleTimezone(silent = false) {
  activeTzIndex = (activeTzIndex + 1) % TIMEZONES.length;
  const tzObj = TIMEZONES[activeTzIndex];
  if (targetDateTextEl) targetDateTextEl.textContent = formatTargetLabel(tzObj);
  savePref(STORAGE_KEYS.tz, tzObj.key);
  if (!silent) showToast(`Zona waktu: ${tzObj.label}`);
}

function updateMilestoneAndJourney(now) {
  const remainingMs = Math.max(0, TARGET_DATE.getTime() - now.getTime());
  const totalSpan = Math.max(1, TARGET_DATE.getTime() - PROGRESS_START.getTime());
  const elapsedMs = Math.min(totalSpan, Math.max(0, now.getTime() - PROGRESS_START.getTime()));
  const pct = (elapsedMs / totalSpan) * 100;

  const totalJourneyDays = Math.max(1, Math.round(totalSpan / 86400000));
  const currentDay = Math.min(totalJourneyDays, Math.max(1, Math.floor(elapsedMs / 86400000) + 1));

  if (journeyFillEl) journeyFillEl.style.width = `${pct.toFixed(4)}%`;
  if (journeyPctTextEl) journeyPctTextEl.textContent = `${idNumberFmt.format(pct)}%`;
  if (journeyDaysTextEl) {
    journeyDaysTextEl.textContent = remainingMs <= 0 ? "Waktu Telah Tiba" : `Hari ${currentDay} dari ${totalJourneyDays}`;
  }

  // Update judul tab browser per menit agar tetap rapi tanpa berkedip
  const totalDaysLeft = Math.floor(remainingMs / 86400000);
  const hrsLeft = Math.floor((remainingMs % 86400000) / 3600000);
  const minsLeft = Math.floor((remainingMs % 3600000) / 60000);
  const tabKey = remainingMs <= 0 ? "done" : `${totalDaysLeft}-${hrsLeft}-${minsLeft}`;
  if (tabKey !== state.lastTabKey) {
    state.lastTabKey = tabKey;
    document.title = remainingMs <= 0 ? `THE TIME HAS COME · ${EVENT_TITLE}` : `(${totalDaysLeft}h ${hrsLeft}j) ${BASE_DOC_TITLE}`;
  }

  // Milestone otomatis
  let label = "";
  let boost = 0;
  let key = "normal";

  if (remainingMs <= 0) {
    boost = 1.0;
    key = "done";
  } else if (remainingMs <= 24 * 3600000) {
    label = "H-1 · HITUNG MUNDUR AKHIR";
    boost = 1.0;
    key = "d1";
  } else if (remainingMs <= 7 * 86400000) {
    label = "7 HARI TERAKHIR";
    boost = 0.7;
    key = "d7";
  } else if (remainingMs <= 30 * 86400000) {
    label = "30 HARI TERAKHIR";
    boost = 0.42;
    key = "d30";
  } else if (remainingMs <= 100 * 86400000) {
    label = "100 HARI TERAKHIR";
    boost = 0.22;
    key = "d100";
  }

  state.milestoneBoost = boost;
  rootStyle.setProperty("--milestone-boost", boost.toFixed(2));

  if (milestoneBadgeEl && milestoneTextEl && key !== state.lastMilestoneKey) {
    state.lastMilestoneKey = key;
    if (label) {
      milestoneTextEl.textContent = label;
      milestoneBadgeEl.hidden = false;
    } else {
      milestoneBadgeEl.hidden = true;
    }
  }
}

function updatePaletteLerp(dt) {
  const dest = THEMES[activeTheme];
  const t = 1 - Math.exp(-3.4 * dt);

  let maxD = 0;
  THEME_KEYS.forEach((k) => {
    const targetW = k === activeTheme ? 1 : 0;
    const dw = targetW - themeWeights[k];
    if (Math.abs(dw) > 0.002) {
      themeWeights[k] += dw * t;
      maxD = Math.max(maxD, Math.abs(dw) * 100);
    } else {
      themeWeights[k] = targetW;
    }
  });

  if (paletteSettled && maxD < 0.25) return;

  maxD = Math.max(maxD, lerpVecInto(curPalette.accent, dest.accent, t));
  maxD = Math.max(maxD, lerpVecInto(curPalette.deep, dest.deep, t));
  maxD = Math.max(maxD, lerpVecInto(curPalette.bright, dest.bright, t));
  maxD = Math.max(maxD, lerpVecInto(curPalette.glow, dest.glow, t));
  maxD = Math.max(maxD, lerpVecInto(curPalette.shaderA, dest.shaderA, t));
  maxD = Math.max(maxD, lerpVecInto(curPalette.shaderB, dest.shaderB, t));
  maxD = Math.max(maxD, lerpVecInto(curPalette.shaderC, dest.shaderC, t));

  const dg = dest.shaderGain - curPalette.shaderGain;
  curPalette.shaderGain += dg * t;
  const ds = dest.swirlStrength - curPalette.swirlStrength;
  curPalette.swirlStrength += ds * t;
  const dd = dest.godDoom - curPalette.godDoom;
  curPalette.godDoom += dd * t;
  maxD = Math.max(maxD, Math.abs(dg) * 100, Math.abs(ds) * 100, Math.abs(dd) * 100);

  rootStyle.setProperty("--accent-rgb", `${Math.round(curPalette.accent[0])}, ${Math.round(curPalette.accent[1])}, ${Math.round(curPalette.accent[2])}`);
  rootStyle.setProperty("--accent-deep-rgb", `${Math.round(curPalette.deep[0])}, ${Math.round(curPalette.deep[1])}, ${Math.round(curPalette.deep[2])}`);
  rootStyle.setProperty("--accent-bright-rgb", `${Math.round(curPalette.bright[0])}, ${Math.round(curPalette.bright[1])}, ${Math.round(curPalette.bright[2])}`);
  rootStyle.setProperty("--glow-rgb", `${Math.round(curPalette.glow[0])}, ${Math.round(curPalette.glow[1])}, ${Math.round(curPalette.glow[2])}`);

  if (maxD < 0.25) paletteSettled = true;
}

function updateContinuousUI(nowMs) {
  const secInMin = (nowMs % 60000) / 1000;
  const secFrac = (nowMs % 1000) / 1000;

  if (minuteFillEl) {
    let op = 0.85;
    if (secInMin > 59.1) op *= (60 - secInMin) / 0.9;
    else if (secInMin < 0.4) op *= secInMin / 0.4;
    minuteFillEl.style.transform = `scaleX(${(secInMin / 60).toFixed(4)})`;
    minuteFillEl.style.opacity = op.toFixed(3);
  }

  if (energyPulseEl) {
    const p = Math.max(0, 1 - secFrac * 1.65);
    const sp = p * p * (3 - 2 * p);
    energyPulseEl.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.45 + (1 - p) * 2.2).toFixed(3)})`;
    energyPulseEl.style.opacity = (sp * 0.92).toFixed(3);
  }

  rootStyle.setProperty("--sec-glow-op", state.pulseEnergy.toFixed(3));
}

function drawStaticFrame() {
  if (!fx.ctx) return;
  const ctx = fx.ctx;
  ctx.clearRect(0, 0, fx.width, fx.height);
  drawIncursionLayer(ctx, themeWeights.incursion, 0);
  drawImaxLayer(ctx, themeWeights.imax, 0);
  drawTimelineLayer(ctx, themeWeights.timeline, 0);
  drawGodDoomLayer(ctx, themeWeights.doom, 0);
}

// ==========================================
// RENDER LOOP UTAMA + ADAPTIVE QUALITY
// ==========================================
function renderFrame(now) {
  const rawDt = (now - state.lastTime) / 1000;
  const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
  state.lastTime = now;
  state.elapsed += dt;
  const t = state.elapsed;
  const nowMs = Date.now();

  // Turunkan beban GPU otomatis bila perangkat berat (<28fps stabil)
  if (perfCheckActive && t > 2.2 && !lowQualityMode) {
    perfAccum += rawDt;
    perfFrames++;
    if (perfFrames >= 45) {
      if (perfAccum / perfFrames > 0.036) {
        lowQualityMode = true;
        fx.embers.splice(Math.floor(fx.embers.length * 0.55));
        resizeShader();
        resizeFx();
      }
      perfCheckActive = false;
    }
  }

  const damp = 1 - Math.exp(-5.4 * dt);
  const glowDamp = 1 - Math.exp(-7.5 * dt);
  state.smoothX += (state.pointerX - state.smoothX) * damp;
  state.smoothY += (state.pointerY - state.smoothY) * damp;
  state.pulseEnergy *= Math.exp(-3.3 * dt);

  updatePaletteLerp(dt);

  digitGroups.months.update(dt, curPalette.accent, curPalette.bright, curPalette.glow);
  digitGroups.days.update(dt, curPalette.accent, curPalette.bright, curPalette.glow);
  digitGroups.hours.update(dt, curPalette.accent, curPalette.bright, curPalette.glow);
  digitGroups.minutes.update(dt, curPalette.accent, curPalette.bright, curPalette.glow);
  digitGroups.seconds.update(dt, curPalette.accent, curPalette.bright, curPalette.glow);

  updateContinuousUI(nowMs);

  // Subtle 3D Parallax (AMAN: tidak menyentuh .container / .logo-wrapper)
  if (!state.isFinished && !prefersReducedMotion) {
    const sx = state.smoothX;
    const sy = state.smoothY;
    if (countdownEl) {
      countdownEl.style.transform = `perspective(1000px) translate3d(${(sx * 7).toFixed(2)}px, ${(sy * 4).toFixed(2)}px, 0) rotateY(${(sx * 1.9).toFixed(2)}deg) rotateX(${(-sy * 1.3).toFixed(2)}deg)`;
    }
    if (subtitleEl) subtitleEl.style.transform = `translate3d(${(-sx * 4).toFixed(2)}px, ${(-sy * 2).toFixed(2)}px, 0)`;
    if (comingTagEl) comingTagEl.style.transform = `translate3d(${(sx * 3.5).toFixed(2)}px, ${(sy * 1.8).toFixed(2)}px, 0)`;
  }

  if (cursorGlowEl && state.pointerActive) {
    state.glowX += (state.pointerRawX - state.glowX) * glowDamp;
    state.glowY += (state.pointerRawY - state.glowY) * glowDamp;
    cursorGlowEl.style.transform = `translate3d(${(state.glowX - 280).toFixed(1)}px, ${(state.glowY - 280).toFixed(1)}px, 0)`;
  }

  // 1. WebGL GLSL Shader
  if (nebula.ready && nebula.gl) {
    const gl = nebula.gl;
    gl.useProgram(nebula.program);
    gl.uniform1f(nebula.uniforms.time, t);
    gl.uniform2f(nebula.uniforms.resolution, shaderCanvas.width, shaderCanvas.height);
    gl.uniform2f(nebula.uniforms.mouse, state.smoothX, -state.smoothY);
    gl.uniform1f(nebula.uniforms.pulse, state.pulseEnergy + state.milestoneBoost * 0.25);
    gl.uniform3f(nebula.uniforms.colA, curPalette.shaderA[0], curPalette.shaderA[1], curPalette.shaderA[2]);
    gl.uniform3f(nebula.uniforms.colB, curPalette.shaderB[0], curPalette.shaderB[1], curPalette.shaderB[2]);
    gl.uniform3f(nebula.uniforms.colC, curPalette.shaderC[0], curPalette.shaderC[1], curPalette.shaderC[2]);
    gl.uniform1f(nebula.uniforms.gain, curPalette.shaderGain);
    gl.uniform1f(nebula.uniforms.swirl, curPalette.swirlStrength);
    gl.uniform1f(nebula.uniforms.godDoom, curPalette.godDoom);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  // 2. Canvas 2D FX
  if (fx.ctx && !prefersReducedMotion) {
    const ctx = fx.ctx;
    ctx.clearRect(0, 0, fx.width, fx.height);

    // Debu bintang
    for (let i = 0; i < fx.stars.length; i++) {
      const s = fx.stars[i];
      const sx = (s.x + state.smoothX * s.depth * 22 + fx.width) % fx.width;
      const sy = (s.y + state.smoothY * s.depth * 16 + fx.height) % fx.height;
      const tw = 0.6 + 0.4 * Math.sin(t * s.twinkleFreq + s.phase);
      ctx.fillStyle = `rgba(255, 248, 236, ${(s.alpha * tw).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crossfade 4 signature effect themes
    drawIncursionLayer(ctx, themeWeights.incursion, t);
    drawImaxLayer(ctx, themeWeights.imax, t);
    drawTimelineLayer(ctx, themeWeights.timeline, t);
    drawGodDoomLayer(ctx, themeWeights.doom, t);

    // Partikel bara / debu ilahi adaptif
    ctx.globalCompositeOperation = "lighter";
    const imaxFactor = lerp(1.0, 0.34, themeWeights.imax);
    const speedBoost = 1 + state.milestoneBoost * 0.4;

    for (let i = 0; i < fx.embers.length; i++) {
      const p = fx.embers[i];
      p.y -= p.vy * speedBoost * dt;
      if (p.y < -52) {
        p.y = fx.height + 24 + Math.random() * 44;
        p.x = Math.random() * fx.width;
      }

      const sway = Math.sin(t * p.driftFreq + p.phase) * p.driftAmp;
      const swayPrev = Math.sin((t - 0.08) * p.driftFreq + p.phase) * p.driftAmp;
      const drawX = p.x + sway + state.smoothX * p.depth * 28;
      const drawY = p.y + state.smoothY * p.depth * 18;
      const fadeTop = Math.min(1, Math.max(0, (drawY + 30) / 180));
      const fadeBottom = Math.min(1, Math.max(0, (fx.height - drawY + 30) / 140));
      const tw = 0.72 + 0.28 * Math.sin(t * p.twinkleFreq + p.phase);
      const alpha = p.alphaBase * tw * fadeTop * fadeBottom * imaxFactor;
      if (alpha <= 0.01) continue;

      if (!p.isBokeh && p.vy > 22 && themeWeights.imax < 0.7) {
        const prevX = p.x + swayPrev + state.smoothX * p.depth * 28;
        const prevY = drawY + p.vy * p.trail;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(drawX, drawY);
        ctx.strokeStyle = `rgba(${Math.round(curPalette.accent[0])}, ${Math.round(curPalette.accent[1])}, ${Math.round(curPalette.accent[2])}, ${(alpha * 0.44).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.7, p.size * 0.14);
        ctx.lineCap = "round";
        ctx.stroke();
      }

      ctx.globalAlpha = Math.min(1, alpha);
      ctx.drawImage(pickThemeSprite(p.altIdx), drawX - p.size / 2, drawY - p.size / 2, p.size, p.size);
    }

    ctx.globalAlpha = 1;

    // Shockwaves
    for (let i = fx.ripples.length - 1; i >= 0; i--) {
      const r = fx.ripples[i];
      const progress = r.radius / r.maxRadius;
      const speed = (1 - progress * 0.65) * 435;
      r.radius += speed * dt;
      const alpha = r.alpha * Math.pow(1 - progress, 1.85);
      if (r.radius >= r.maxRadius || alpha <= 0.005) {
        fx.ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${r.rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = r.lineWidth * (1 - progress * 0.6);
      ctx.stroke();
    }

    // Burst sparks
    for (let i = fx.bursts.length - 1; i >= 0; i--) {
      const b = fx.bursts[i];
      const drag = Math.exp(-2.8 * dt);
      b.vx *= drag;
      b.vy = b.vy * drag - 18 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= b.decay * dt;
      if (b.life <= 0) {
        fx.bursts.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.pow(b.life, 1.3);
      const sz = b.size * (0.5 + b.life * 0.72);
      ctx.drawImage(b.sprite, b.x - sz / 2, b.y - sz / 2, sz, sz);
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  state.rafId = requestAnimationFrame(renderFrame);
}

// ==========================================
// COUNTDOWN
// ==========================================
function showFinishedState() {
  state.isFinished = true;
  if (state.tickTimeoutId) {
    clearTimeout(state.tickTimeoutId);
    state.tickTimeoutId = null;
  }
  countdownEl.classList.add("is-leaving");
  triggerThemeSurge(fx.width * 0.5, fx.height * 0.44, 1.7);

  setTimeout(() => {
    countdownEl.hidden = true;
    finishedMessageEl.hidden = false;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        finishedMessageEl.classList.add("is-visible");
      });
    });
  }, 600);
}

function updateCountdown(animate = true) {
  const now = new Date();
  updateMilestoneAndJourney(now);

  if (now >= TARGET_DATE) {
    if (!state.isFinished) showFinishedState();
    return false;
  }

  const diff = unitMode === "totalDays" ? getTotalDaysDiff(now, TARGET_DATE) : getCalendarDiff(now, TARGET_DATE);

  const minuteChanged = state.lastValues.minutes !== null && diff.minutes !== state.lastValues.minutes;
  const hourChanged = state.lastValues.hours !== null && diff.hours !== state.lastValues.hours;

  if (unitMode === "calendar") {
    digitGroups.months.setValue(pad(diff.months), animate);
  }
  digitGroups.days.setValue(unitMode === "totalDays" ? String(diff.days) : pad(diff.days), animate);
  digitGroups.hours.setValue(pad(diff.hours), animate);
  digitGroups.minutes.setValue(pad(diff.minutes), animate);
  digitGroups.seconds.setValue(pad(diff.seconds), animate);

  if (animate) {
    state.pulseEnergy = Math.min(1, state.pulseEnergy + 0.45 + state.milestoneBoost * 0.25);
    if (hourChanged) {
      triggerThemeSurge(fx.width * 0.5, fx.height * 0.45, 1.35);
    } else if (minuteChanged) {
      spawnShockwave(fx.width * 0.5, fx.height * 0.48, 0.88);
      spawnSparkBurst(fx.width * 0.5, fx.height * 0.55, 10);
    }
  }

  state.lastValues = diff;
  return true;
}

function scheduleNextTick() {
  if (state.isFinished) return;
  const delay = 1000 - (Date.now() % 1000) + 8;
  state.tickTimeoutId = setTimeout(() => {
    if (updateCountdown(true)) scheduleNextTick();
  }, delay);
}

// ==========================================
// SHARE URL, KALENDER (.ICS + VALARM), WAKE LOCK, POPOVER
// ==========================================
function buildShareUrl() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("theme", activeTheme);
    url.searchParams.set("unit", unitMode);
    url.searchParams.set("tz", TIMEZONES[activeTzIndex].key);
    return url.toString();
  } catch (err) {
    return window.location.href;
  }
}

async function copyShareLink() {
  const url = buildShareUrl();
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`Link (${THEMES[activeTheme].label}) disalin`);
  } catch (err) {
    showToast("Gagal menyalin link");
  }
}

function formatUTCStamp(date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function openGoogleCalendar() {
  const start = formatUTCStamp(TARGET_DATE);
  const end = formatUTCStamp(new Date(TARGET_DATE.getTime() + 2 * 3600000));
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT_TITLE,
    dates: `${start}/${end}`,
    details: `Hitung mundur ${EVENT_TITLE} (${formatTargetLabel()}).`,
  });
  window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, "_blank", "noopener,noreferrer");
  closePopovers();
  showToast("Membuka Google Calendar");
}

function downloadICS() {
  const dtStamp = formatUTCStamp(new Date());
  const dtStart = formatUTCStamp(TARGET_DATE);
  const dtEnd = formatUTCStamp(new Date(TARGET_DATE.getTime() + 2 * 3600000));
  const safeUrl = window.location.href.startsWith("http") ? buildShareUrl() : "";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Secret Wars Countdown//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:secret-wars-2027@countdown",
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${EVENT_TITLE}`,
    `DESCRIPTION:Pengingat ${EVENT_TITLE} (${formatTargetLabel()}).${safeUrl ? "\\n" + safeUrl : ""}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:Besok: ${EVENT_TITLE}`,
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    `DESCRIPTION:1 jam lagi menuju ${EVENT_TITLE}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "avengers-secret-wars.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  closePopovers();
  showToast("File .ICS + pengingat diunduh");
}

function closePopovers() {
  if (calPopover) calPopover.hidden = true;
  if (calBtn) calBtn.setAttribute("aria-expanded", "false");
  if (shortcutsPopover) shortcutsPopover.hidden = true;
  if (shortcutsBtn) shortcutsBtn.setAttribute("aria-expanded", "false");
}

function togglePopover(popoverEl, triggerEl, e) {
  if (e) e.stopPropagation();
  if (!popoverEl) return;
  const shouldOpen = popoverEl.hidden;
  closePopovers();
  popoverEl.hidden = !shouldOpen;
  if (triggerEl) triggerEl.setAttribute("aria-expanded", String(shouldOpen));
}

async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => {
        wakeLockSentinel = null;
      });
    }
  } catch (err) {
    // Browser / mode HTTP mungkin membatasi Wake Lock
  }
}

async function releaseWakeLock() {
  try {
    if (wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch (err) {
    wakeLockSentinel = null;
  }
}

function toggleCleanMode(forceState = null) {
  const next = forceState === null ? !bodyEl.classList.contains("is-clean") : forceState;
  bodyEl.classList.toggle("is-clean", next);
  closePopovers();
  if (next) {
    bodyEl.classList.add("show-clean-hint");
    requestWakeLock();
    if (cleanHintTimer) clearTimeout(cleanHintTimer);
    cleanHintTimer = setTimeout(() => {
      bodyEl.classList.remove("show-clean-hint");
    }, 2400);
  } else {
    bodyEl.classList.remove("show-clean-hint");
    releaseWakeLock();
  }
}

function updateFullscreenIcons() {
  const active = Boolean(document.fullscreenElement);
  if (fsEnterIcon) fsEnterIcon.hidden = active;
  if (fsExitIcon) fsExitIcon.hidden = !active;
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (err) {
    showToast("Layar penuh tidak didukung");
  }
}

// ==========================================
// INISIALISASI
// ==========================================
function init() {
  if (targetDateTextEl) targetDateTextEl.textContent = formatTargetLabel();

  if (fx.ctx) {
    fx.sprites.gold = createGlowSprite("rgba(255, 240, 186, 0.98)", "rgba(242, 184, 78, 0.44)", "rgba(210, 112, 28, 0.08)");
    fx.sprites.crimson = createGlowSprite("rgba(255, 134, 108, 0.95)", "rgba(220, 45, 42, 0.40)", "rgba(130, 14, 16, 0.07)");
    fx.sprites.ice = createGlowSprite("rgba(255, 255, 255, 0.96)", "rgba(196, 212, 236, 0.36)", "rgba(120, 140, 175, 0.06)");
    fx.sprites.violet = createGlowSprite("rgba(236, 212, 255, 0.96)", "rgba(162, 86, 244, 0.40)", "rgba(86, 30, 150, 0.07)");
    fx.sprites.emerald = createGlowSprite("rgba(224, 255, 238, 0.96)", "rgba(42, 208, 128, 0.42)", "rgba(14, 104, 62, 0.08)");
    fx.sprites.ivory = createGlowSprite("rgba(255, 255, 250, 1)", "rgba(245, 224, 162, 0.44)", "rgba(186, 152, 74, 0.08)");
    resizeFx();
  }

  initWebGL();

  setTheme(activeTheme, true);
  applyUnitMode(true);

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setTheme(btn.dataset.themeBtn));
  });

  if (targetMetaBtn) targetMetaBtn.addEventListener("click", () => cycleTimezone(false));
  if (unitToggleBtn) {
    unitToggleBtn.addEventListener("click", () => {
      unitMode = unitMode === "calendar" ? "totalDays" : "calendar";
      applyUnitMode(false);
    });
  }
  if (autoCycleBtn) autoCycleBtn.addEventListener("click", () => toggleAutoCycle());
  if (shareBtn) shareBtn.addEventListener("click", copyShareLink);
  if (calBtn) calBtn.addEventListener("click", (e) => togglePopover(calPopover, calBtn, e));
  if (googleCalBtn) googleCalBtn.addEventListener("click", openGoogleCalendar);
  if (icsCalBtn) icsCalBtn.addEventListener("click", downloadICS);
  if (cleanBtn) cleanBtn.addEventListener("click", () => toggleCleanMode(true));
  if (cleanExitBtn) cleanExitBtn.addEventListener("click", () => toggleCleanMode(false));
  if (fullscreenBtn) fullscreenBtn.addEventListener("click", toggleFullscreen);
  if (shortcutsBtn) shortcutsBtn.addEventListener("click", (e) => togglePopover(shortcutsPopover, shortcutsBtn, e));
  if (replayBurstBtn) {
    replayBurstBtn.addEventListener("click", () => triggerThemeSurge(fx.width * 0.5, fx.height * 0.44, 1.7));
  }

  document.addEventListener("fullscreenchange", updateFullscreenIcons);

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#calPopover") && !e.target.closest("#calBtn") && !e.target.closest("#shortcutsPopover") && !e.target.closest("#shortcutsBtn")) {
      closePopovers();
    }
  });

  // Pintasan Keyboard
  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "1") setTheme("incursion");
    else if (e.key === "2") setTheme("imax");
    else if (e.key === "3") setTheme("timeline");
    else if (e.key === "4") setTheme("doom");
    else if (e.key === "a" || e.key === "A") toggleAutoCycle();
    else if (e.key === "d" || e.key === "D") {
      unitMode = unitMode === "calendar" ? "totalDays" : "calendar";
      applyUnitMode(false);
    } else if (e.key === "z" || e.key === "Z") {
      cycleTimezone(false);
    } else if (e.key === "h" || e.key === "H") {
      toggleCleanMode();
    } else if (e.key === "f" || e.key === "F") {
      toggleFullscreen();
    } else if (e.key === "?") {
      togglePopover(shortcutsPopover, shortcutsBtn);
    } else if (e.code === "Space") {
      e.preventDefault();
      triggerThemeSurge(fx.width * 0.5, fx.height * 0.43, 1.25);
    } else if (e.key === "Escape") {
      closePopovers();
      if (bodyEl.classList.contains("is-clean")) toggleCleanMode(false);
    }
  });

  window.addEventListener("resize", () => {
    resizeFx();
    resizeShader();
    if (prefersReducedMotion) drawStaticFrame();
  });

  window.addEventListener(
    "pointermove",
    (e) => {
      state.pointerActive = true;
      state.pointerRawX = e.clientX;
      state.pointerRawY = e.clientY;
      state.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      state.pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (cursorGlowEl) cursorGlowEl.classList.add("is-active");
    },
    { passive: true },
  );

  window.addEventListener("pointerleave", () => {
    if (cursorGlowEl) cursorGlowEl.classList.remove("is-active");
  });

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (
        e.target &&
        e.target.closest &&
        (e.target.closest(".hud-bar") || e.target.closest(".cal-popover") || e.target.closest(".shortcuts-popover") || e.target.closest(".clean-exit-btn") || e.target.closest(".target-meta-btn") || e.target.closest(".replay-btn"))
      ) {
        return;
      }
      spawnShockwave(e.clientX, e.clientY, 0.78);
      spawnSparkBurst(e.clientX, e.clientY, 18);
      state.pulseEnergy = Math.min(1, state.pulseEnergy + 0.38);
    },
    { passive: true },
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      if (state.tickTimeoutId) {
        clearTimeout(state.tickTimeoutId);
        state.tickTimeoutId = null;
      }
    } else {
      if (bodyEl.classList.contains("is-clean")) requestWakeLock();
      if (!state.isFinished) {
        updateCountdown(false);
        scheduleNextTick();
      }
      if (!prefersReducedMotion && !state.rafId) {
        state.lastTime = performance.now();
        state.rafId = requestAnimationFrame(renderFrame);
      }
    }
  });

  const running = updateCountdown(false);
  if (running) scheduleNextTick();

  if (prefersReducedMotion) {
    drawStaticFrame();
    updateContinuousUI(Date.now());
  } else {
    state.lastTime = performance.now();
    state.rafId = requestAnimationFrame(renderFrame);
  }
}

init();
