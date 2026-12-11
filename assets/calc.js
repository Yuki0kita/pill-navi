/*
 * ぴるナビ 実質年額の計算（判定ロジックはこのファイルだけ）
 *
 * 1年は28日周期で13シート。月額×12ではない。
 * 1シートあたりの実費 = (1回の支払額 + 1回の送料) ÷ その回のシート数
 * 年額 = 1シートあたりの実費 × 13
 * 1年目 = 年額 + 初回だけかかる費用（初診料など）
 */
(function (root) {
  'use strict';

  const DAYS_PER_YEAR = 365;
  const STALE_AFTER_DAYS = 45;
  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  function planFor(clinic, interval, drug) {
    const table = clinic.plans[drug] === 'same' ? clinic.plans.generic : clinic.plans[drug];
    return (table && table[interval]) || null;
  }

  function costPerSheet(plan) {
    return (plan.price + plan.ship) / plan.sheets;
  }

  function evaluate(clinic, interval, drug, sheetsPerYear) {
    const plan = planFor(clinic, interval, drug);
    if (!plan) return null;
    const perSheet = costPerSheet(plan);
    const yearly = Math.round(perSheet * sheetsPerYear);
    const drugCost = Math.round((plan.price / plan.sheets) * sheetsPerYear);
    return {
      clinic,
      plan,
      perSheet: Math.round(perSheet),
      yearly,
      drugCost,
      shipCost: yearly - drugCost,
      firstYear: yearly + clinic.firstFee,
      perDay: Math.round(yearly / DAYS_PER_YEAR),
    };
  }

  function rank(data, interval, drug) {
    const rows = [];
    const missing = [];
    for (const clinic of data.clinics) {
      const r = evaluate(clinic, interval, drug, data.sheetsPerYear);
      if (r) rows.push(r);
      else missing.push(clinic);
    }
    rows.sort((a, b) => a.firstYear - b.firstYear || a.yearly - b.yearly);
    return { rows, missing };
  }

  function daysSince(isoDate, now) {
    const then = new Date(isoDate + 'T00:00:00+09:00').getTime();
    return Math.floor((now.getTime() - then) / MS_PER_DAY);
  }

  function isStale(isoDate, now) {
    return daysSince(isoDate, now) > STALE_AFTER_DAYS;
  }

  const api = { planFor, costPerSheet, evaluate, rank, daysSince, isStale, STALE_AFTER_DAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PillCalc = api;
})(typeof window !== 'undefined' ? window : globalThis);
