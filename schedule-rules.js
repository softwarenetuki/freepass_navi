(function (global) {
  "use strict";

  const LEGACY_DAY_CONDITION_MAP = {
    jr_central_holiday: "weekend_or_designated"
  };

  function normalizeDayCondition(cond) {
    const key = String(cond || "daily");
    return LEGACY_DAY_CONDITION_MAP[key] || key;
  }

  function toMmDd(dateStr) {
    const m = String(dateStr || "").match(/(?:\d{4}-)?(\d{1,2})-(\d{1,2})/);
    if (!m) return null;
    const mm = String(Number(m[1])).padStart(2, "0");
    const dd = String(Number(m[2])).padStart(2, "0");
    return `${mm}-${dd}`;
  }

  function isMmDdInRange(targetMmDd, startMmDd, endMmDd) {
    if (!targetMmDd || !startMmDd || !endMmDd) return false;
    if (startMmDd <= endMmDd) {
      return targetMmDd >= startMmDd && targetMmDd <= endMmDd;
    }
    return targetMmDd >= startMmDd || targetMmDd <= endMmDd;
  }

  function getEffectiveScheduleRules(ticket) {
    const rawCond = String((ticket && ticket.dayCondition) || "daily");
    const rules = Array.isArray(ticket && ticket.scheduleRules) ? ticket.scheduleRules : [];
    if (rules.length > 0) return rules;
    if (rawCond === "jr_central_holiday") {
      return [
        { type: "weekday_holiday", days: ["土", "日", "祝"] },
        { type: "period", start: "12-30", end: "01-03", yearEndNewYear: true }
      ];
    }
    return [];
  }

  function matchesSchedulePeriod(ticket, isoDate) {
    const rules = getEffectiveScheduleRules(ticket);
    const periods = rules.filter((r) => r && r.type === "period");
    if (!periods.length) return true;
    const targetMmDd = toMmDd(isoDate);
    if (!targetMmDd) return true;
    return periods.some((r) => isMmDdInRange(targetMmDd, toMmDd(r.start), toMmDd(r.end)));
  }

  function matchesExceptionRanges(ticket, isoDate) {
    const rules = getEffectiveScheduleRules(ticket);
    const targetMmDd = toMmDd(isoDate);
    if (!targetMmDd) return { allowed: true, forcedInclude: false };

    const excludes = rules.filter((r) => r && r.type === "exception_range" && r.mode === "exclude");
    const includes = rules.filter((r) => r && r.type === "exception_range" && r.mode === "include");

    const isIncluded = includes.some((r) => isMmDdInRange(targetMmDd, toMmDd(r.start), toMmDd(r.end)));
    const isExcluded = excludes.some((r) => isMmDdInRange(targetMmDd, toMmDd(r.start), toMmDd(r.end)));

    if (isExcluded && !isIncluded) {
      return { allowed: false, forcedInclude: false };
    }
    return { allowed: true, forcedInclude: isIncluded };
  }

  function getTicketPeriodBadges(ticket) {
    const badges = [];
    const rules = getEffectiveScheduleRules(ticket);
    const cond = normalizeDayCondition(ticket && ticket.dayCondition);

    const hasYearEndNewYear = rules.some(
      (r) => r && r.type === "period" && Boolean(r.yearEndNewYear)
    );
    const hasPeriod = rules.some((r) => r && r.type === "period");
    const hasRecurring = rules.some((r) => r && r.type === "recurring_date");
    const hasIncludeException = rules.some(
      (r) => r && r.type === "exception_range" && r.mode === "include"
    );

    if (hasYearEndNewYear) {
      badges.push({ key: "year_end_new_year", label: "年末年始" });
    }

    if (cond === "specific_days" || hasRecurring) {
      badges.push({ key: "specific_days", label: "特定日限定" });
    } else if (cond === "seasonal" || hasPeriod) {
      badges.push({ key: "seasonal", label: "期間限定" });
    } else if (cond === "weekend_or_designated" || hasIncludeException) {
      badges.push({ key: "holiday_special", label: "土日祝＋特例" });
    }

    if (ticket && ticket.scheduleNote && badges.length < 2) {
      badges.push({ key: "note", label: "要事前確認" });
    }

    return badges.slice(0, 2);
  }

  function evaluateTicketEligibility(ticket, options) {
    const opts = options || {};
    const isoDate = opts.date || "";
    const ex = matchesExceptionRanges(ticket, isoDate);
    if (!ex.allowed) {
      return { eligible: false, reason: "除外日（利用不可期間）" };
    }
    if (!ex.forcedInclude && !matchesSchedulePeriod(ticket, isoDate)) {
      return { eligible: false, reason: "対象期間外" };
    }
    return { eligible: true, reason: "" };
  }

  global.PasstabiScheduleRules = {
    normalizeDayCondition,
    toMmDd,
    isMmDdInRange,
    getEffectiveScheduleRules,
    matchesSchedulePeriod,
    matchesExceptionRanges,
    getTicketPeriodBadges,
    evaluateTicketEligibility
  };
})(window);