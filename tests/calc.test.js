'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const DATA = require('../assets/data.js');
const C = require('../assets/calc.js');

const byId = (id) => DATA.clinics.find((c) => c.id === id);

test('1年は13シートで数える（月額×12ではない）', () => {
  assert.equal(DATA.sheetsPerYear, 13);
  const r = C.evaluate(byId('levacli'), 1, 'generic', 13);
  assert.equal(r.yearly, (2600 + 550) * 13);
});

test('送料は1回ごとにかかり、まとめるほど1シートあたりが下がる', () => {
  const r = C.evaluate(byId('dmm'), 12, 'generic', 13);
  assert.equal(r.yearly, Math.round(((28560 + 550) / 12) * 13));
  assert.equal(r.drugCost + r.shipCost, r.yearly);
});

test('初診料は1年目にだけ足す', () => {
  const r = C.evaluate(byId('clinicfor'), 12, 'generic', 13);
  assert.equal(r.yearly, 29900);
  assert.equal(r.firstYear, 29900 + 1650);
});

test('初回限定価格ではなく2回目以降の価格で計算する', () => {
  const r = C.evaluate(byId('mederi'), 12, 'generic', 13);
  assert.equal(r.yearly, Math.round((33000 / 12) * 13));
});

test('先発品が同額のクリニックはジェネリックの表を使う', () => {
  const g = C.evaluate(byId('levacli'), 3, 'generic', 13);
  const b = C.evaluate(byId('levacli'), 3, 'brand', 13);
  assert.equal(g.yearly, b.yearly);
});

test('その間隔のプランがないクリニックは順位から外して別に返す', () => {
  const { rows, missing } = C.rank(DATA, 3, 'generic');
  assert.ok(missing.some((c) => c.id === 'mederi'));
  assert.ok(missing.some((c) => c.id === 'clinicfor'));
  assert.equal(rows.length + missing.length, DATA.clinics.length);
});

test('並び順は1年目の合計だけで決まり、広告リンクの有無は関係しない', () => {
  for (const interval of [1, 3, 6, 12]) {
    for (const drug of ['generic', 'brand']) {
      const { rows } = C.rank(DATA, interval, drug);
      for (let i = 1; i < rows.length; i++) {
        assert.ok(rows[i - 1].firstYear <= rows[i].firstYear);
      }
    }
  }
});

test('全プランの金額が正の整数でシート数が受け取り間隔と一致する', () => {
  for (const c of DATA.clinics) {
    for (const drug of ['generic', 'brand']) {
      const table = c.plans[drug] === 'same' ? c.plans.generic : c.plans[drug];
      if (!table) continue;
      for (const [interval, p] of Object.entries(table)) {
        assert.ok(Number.isInteger(p.price) && p.price > 0, `${c.id} ${drug} ${interval}`);
        assert.ok(p.ship === 0 || p.ship === 550, `${c.id} ship`);
        assert.equal(p.sheets, Number(interval), `${c.id} sheets`);
      }
    }
    assert.ok(c.sources.length > 0 && c.sources.every((u) => u.startsWith('https://')));
  }
});

test('確認日から45日を超えたら古いと判定する（境界値）', () => {
  const base = '2026-12-11';
  const at = (d) => new Date(`2026-${d}T12:00:00+09:00`);
  assert.equal(C.isStale(base, at('12-11')), false);
  assert.equal(C.isStale(base, new Date('2027-01-25T12:00:00+09:00')), false);
  assert.equal(C.isStale(base, new Date('2027-01-26T12:00:00+09:00')), true);
});

test('先発品の料金が公式にないクリニックは先発品の順位から外す', () => {
  const { rows, missing } = C.rank(DATA, 1, 'brand');
  assert.ok(missing.some((c) => c.id === 'lunaluna'));
  assert.ok(!rows.some((r) => r.clinic.id === 'lunaluna'));
});
