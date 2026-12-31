// ==========================================
// 1. 4色テーマメタデータ（配色値は themes.css の [data-theme] で管理）
// ==========================================
const colorThemes = {
  ocean: {
    id: "ocean",
    name: "海と空",
    dotColor: "#0284c7"
  },
  highland: {
    id: "highland",
    name: "高原と温泉",
    dotColor: "#059669"
  },
  sunset: {
    id: "sunset",
    name: "夕焼けローカル線",
    dotColor: "#ea580c"
  },
  night: {
    id: "night",
    name: "夜汽車と街歩き",
    dotColor: "#4f46e5"
  }
};

let currentThemeId = "ocean";

function applyColorTheme(themeId) {
  const theme = colorThemes[themeId] || colorThemes.ocean;
  currentThemeId = theme.id;

  document.documentElement.setAttribute("data-theme", theme.id);

  const labelEl = document.getElementById("active-theme-label");
  if (labelEl) {
    labelEl.textContent = `テーマ：${theme.name}`;
  }

  renderThemeSwitcher();
}

function renderThemeSwitcher() {
  const bar = document.getElementById("theme-switcher-bar");
  if (!bar) return;

  bar.innerHTML = Object.values(colorThemes)
    .map((theme) => {
      const isActive = theme.id === currentThemeId;
      return `
        <button
          type="button"
          onclick="applyColorTheme('${theme.id}')"
          aria-pressed="${isActive}"
          class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs border transition-all whitespace-nowrap cursor-pointer ${
            isActive
              ? "bg-slate-900 text-white border-slate-900 font-bold shadow-2xs"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 font-medium"
          }"
        >
          <span class="w-2.5 h-2.5 rounded-full shrink-0 border border-white/60" style="background-color: ${theme.dotColor};"></span>
          <span>${escapeHtml(theme.name)}</span>
        </button>
      `;
    })
    .join("");
}

// ==========================================
// 2. フィルター選択肢・現在の状態（Q1〜Q3の3問構成）
// ==========================================
const filterOptions = {
  area: ["東京都", "神奈川県", "千葉県", "埼玉県", "茨城県", "栃木県", "群馬県", "山梨県", "福島県", "宮城県", "岩手県", "山形県", "秋田県"],
  duration: [
    { value: "any", label: "指定なし" },
    { value: "1", label: "1日だけ" },
    { value: "2", label: "連続2日間" },
    { value: "3", label: "3日間以上" }
  ],
  style: [
    "寺社仏閣",
    "グルメ",
    "温泉",
    "景色",
    "お土産・直売",
    "酒蔵・ワイナリー",
    "鉄道・乗り物体験",
    "レトロ街歩き・歴史散策",
    "自然・ハイキング",
    "花・季節の絶景",
    "博物館・美術館めぐり"
  ]
};

const currentFilters = {
  area: [],
  startDate: getTodayDateString(),
  duration: "any",
  style: [],
  spotQuery: ""
};

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// ==========================================
// 3. 祝日・季節パス・日程判定ロジック
// ==========================================
function getSanqChibaSchedule(baseDateStr) {
  const refYear = baseDateStr ? Number(baseDateStr.split("-")[0]) : new Date().getFullYear();
  const years = [refYear - 1, refYear, refYear + 1];
  const periods = [];
  years.forEach((y) => {
    periods.push({ start: `${y}-01-04`, end: `${y}-02-28` });
    periods.push({ start: `${y}-09-01`, end: `${y}-11-30` });
  });
  return {
    periods,
    badgeText: "期間限定（1〜2月・9〜11月頃）"
  };
}

const sanqChibaSchedule = getSanqChibaSchedule();

function isJapaneseHoliday(dateObj) {
  const y = dateObj.getFullYear();
  const m = dateObj.getMonth() + 1;
  const d = dateObj.getDate();
  const dow = dateObj.getDay();

  // 固定祝日
  if (m === 1 && d === 1) return true; // 元日
  if (m === 2 && d === 11) return true; // 建国記念の日
  if (m === 2 && d === 23) return true; // 天皇誕生日
  if (m === 4 && d === 29) return true; // 昭和の日
  if (m === 5 && (d === 3 || d === 4 || d === 5)) return true; // 憲法記念日・みどりの日・こどもの日
  if (m === 8 && d === 11) return true; // 山の日
  if (m === 11 && (d === 3 || d === 23)) return true; // 文化の日・勤労感謝の日

  // ハッピーマンデー（第2・第3月曜日）
  const nthMonday = Math.floor((d - 1) / 7) + 1;
  if (dow === 1) {
    if (m === 1 && nthMonday === 2) return true; // 成人の日
    if (m === 7 && nthMonday === 3) return true; // 海の日
    if (m === 9 && nthMonday === 3) return true; // 敬老の日
    if (m === 10 && nthMonday === 2) return true; // スポーツの日
  }

  // 春分の日・秋分の日（簡易計算）
  const vernalEquinox = Math.floor(20.8431 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
  const autumnalEquinox = Math.floor(23.2488 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
  if (m === 3 && d === vernalEquinox) return true;
  if (m === 9 && d === autumnalEquinox) return true;

  return false;
}

function getTripDates(startDateStr, durationChoice) {
  if (!startDateStr) return [];
  const [y, m, d] = startDateStr.split("-").map(Number);
  if (!y || !m || !d) return [];

  const daysCount = durationChoice === "2" ? 2 : durationChoice === "3" ? 3 : 1;
  const list = [];
  for (let i = 0; i < daysCount; i++) {
    list.push(new Date(y, m - 1, d + i));
  }
  return list;
}

function analyzeSchedule(startDateStr, durationChoice) {
  const dates = getTripDates(startDateStr, durationChoice);
  if (dates.length === 0) {
    return { valid: false, dates: [], hasWeekday: false, hasWeekendOrHoliday: false };
  }
  let hasWeekday = false;
  let hasWeekendOrHoliday = false;
  dates.forEach((dt) => {
    const dow = dt.getDay();
    const isWeekend = dow === 0 || dow === 6 || isJapaneseHoliday(dt);
    if (isWeekend) hasWeekendOrHoliday = true;
    else hasWeekday = true;
  });
  return { valid: true, dates, hasWeekday, hasWeekendOrHoliday };
}

function formatDateYMD(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isWithinTicketPeriod(ticket, startDateStr, durationChoice) {
  const dates = getTripDates(startDateStr, durationChoice);
  if (dates.length === 0) return true;

  const periods = ticket.dynamicSeasonSchedule
    ? getSanqChibaSchedule(startDateStr).periods
    : ticket.availablePeriods;

  if (!periods || periods.length === 0) return true;

  return dates.every((dt) => {
    const ymd = formatDateYMD(dt);
    return periods.some((p) => ymd >= p.start && ymd <= p.end);
  });
}

function isHolidayOdekakePassValid(startDateStr, durationChoice) {
  const dates = getTripDates(startDateStr, durationChoice);
  if (dates.length === 0) return true;
  return dates.every((dt) => {
    const dow = dt.getDay();
    if (dow === 0 || dow === 6 || isJapaneseHoliday(dt)) return true;
    const m = dt.getMonth() + 1;
    const d = dt.getDate();
    if (m === 4 && d >= 29) return true;
    if (m === 5 && d <= 5) return true;
    if (m === 7 && d >= 20) return true;
    if (m === 8) return true;
    if (m === 12 && d >= 29) return true;
    if (m === 1 && d <= 3) return true;
    return false;
  });
}

function isJrCentralHolidayPassValid(startDateStr, durationChoice) {
  const dates = getTripDates(startDateStr, durationChoice);
  if (dates.length === 0) return true;
  return dates.every((dt) => {
    const dow = dt.getDay();
    if (dow === 0 || dow === 6 || isJapaneseHoliday(dt)) return true;
    const m = dt.getMonth() + 1;
    const d = dt.getDate();
    if (m === 12 && d >= 30) return true;
    if (m === 1 && d <= 3) return true;
    return false;
  });
}

function isSmallTravelHolidayPassValid(startDateStr, durationChoice) {
  const dates = getTripDates(startDateStr, durationChoice);
  if (dates.length === 0) return true;
  return dates.every((dt) => {
    const dow = dt.getDay();
    if (dow === 0 || dow === 6 || isJapaneseHoliday(dt)) return true;
    const m = dt.getMonth() + 1;
    const d = dt.getDate();
    if (m === 4 && d >= 29) return true;
    if (m === 5 && d <= 5) return true;
    if (m === 7 && d >= 20) return true;
    if (m === 8) return true;
    if (m === 12 && d >= 23) return true;
    if (m === 1 && d <= 7) return true;
    return false;
  });
}

// Q2日数適合判定（「1.5」は1日だけ・連続2日間の両方で適合）
function matchesRequestedDuration(ticket, durationChoice) {
  if (durationChoice === "any") return true;
  const dur = ticket.durationSortValue;
  if (durationChoice === "1") {
    return dur === 1 || dur === 1.5;
  }
  if (durationChoice === "2") {
    return dur === 2 || dur === 1.5;
  }
  if (durationChoice === "3") {
    return dur >= 3;
  }
  return true;
}

function getDurationMismatchReason(ticket, durationChoice) {
  if (matchesRequestedDuration(ticket, durationChoice)) return null;
  if (durationChoice === "1") {
    return `この切符は「${ticket.validDurationLabel}」のため、「1日だけ」の利用希望とは日数が異なります。`;
  }
  if (durationChoice === "2") {
    return `この切符は「${ticket.validDurationLabel}」のため、「連続2日間」の利用希望とは日数が異なります。`;
  }
  if (durationChoice === "3") {
    return `この切符は「${ticket.validDurationLabel}」のため、「3日間以上」の利用希望とは日数が異なります。`;
  }
  return null;
}

function getPrefectureBadgeClass(pref) {
  const map = {
    "東京都": "bg-sky-50 text-sky-800 border-sky-200",
    "神奈川県": "bg-blue-50 text-blue-800 border-blue-200",
    "千葉県": "bg-amber-50 text-amber-800 border-amber-200",
    "埼玉県": "bg-emerald-50 text-emerald-800 border-emerald-200",
    "茨城県": "bg-teal-50 text-teal-800 border-teal-200",
    "栃木県": "bg-orange-50 text-orange-800 border-orange-200",
    "群馬県": "bg-purple-50 text-purple-800 border-purple-200",
    "山梨県": "bg-indigo-50 text-indigo-800 border-indigo-200",
    "福島県": "bg-rose-50 text-rose-800 border-rose-200",
    "宮城県": "bg-cyan-50 text-cyan-800 border-cyan-200"
  };
  return map[pref] || "bg-slate-100 text-slate-700 border-slate-200";
}

function getDayConditionBadgeHtml(dayCondition) {
  if (dayCondition === "weekend_only") {
    return `<span class="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-2.5 py-0.5 rounded-md">土日祝・特定日限定</span>`;
  }
  if (dayCondition === "weekday_only") {
    return `<span class="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-2.5 py-0.5 rounded-md">平日限定</span>`;
  }
  if (dayCondition === "weekend_or_designated" || dayCondition === "jr_central_holiday" || dayCondition === "small_travel_holiday") {
    return `<span class="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-2.5 py-0.5 rounded-md">土休日・指定期間</span>`;
  }
  if (dayCondition === "specific_days") {
    return `<span class="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-2.5 py-0.5 rounded-md">特定日限定</span>`;
  }
  if (dayCondition === "seasonal") {
    return `<span class="bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold px-2.5 py-0.5 rounded-md">期間限定</span>`;
  }
  return `<span class="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-2.5 py-0.5 rounded-md">毎日利用可</span>`;
}

// ==========================================
// 4. ユーティリティ・GTM送信
// ==========================================
let gtmMissingSpotTimer = null;
const sentMissingSpotTerms = new Set();

function scheduleGtmMissingSpotEvent(queryText) {
  const q = (queryText || "").trim();
  if (gtmMissingSpotTimer) {
    clearTimeout(gtmMissingSpotTimer);
    gtmMissingSpotTimer = null;
  }
  if (q.length < 2) return;
  const key = q.toLowerCase();
  if (sentMissingSpotTerms.has(key)) return;

  gtmMissingSpotTimer = setTimeout(() => {
    pushMissingSpotToDataLayer(q);
  }, 1200);
}

function pushMissingSpotToDataLayer(queryText) {
  const q = (queryText || "").trim();
  if (!q) return false;
  const key = q.toLowerCase();
  if (sentMissingSpotTerms.has(key)) return false;

  sentMissingSpotTerms.add(key);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "missing_spot_search",
    search_term: q,
    result_count: 0
  });
  return true;
}

function showToast(message) {
  const toast = document.getElementById("toast-message");
  const text = document.getElementById("toast-text");
  if (!toast || !text) return;
  text.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

function escapeHtml(str) {
  if (typeof str !== "string") return str;
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function scrollToResults() {
  const el = document.getElementById("results-section");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", () => {
  const btn = document.getElementById("scroll-top-floating-btn");
  if (!btn) return;
  if (window.scrollY > 360) {
    btn.classList.remove("hidden");
  } else {
    btn.classList.add("hidden");
  }
});






