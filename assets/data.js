/*
 * ぴるナビ 料金データ（更新はこのファイルだけ）
 *
 * - 金額はすべて税込。各クリニック公式ページの記載だけを使う。まとめサイトの数字は使わない
 * - キャンペーン価格（初回のみの割引）は計算に入れず note に書く。終わる値だから
 * - plans のキーは受け取り間隔（月）。price は1回の受け取りの支払額、sheets はその回のシート数
 * - checkedAt を更新しないまま45日たつと、画面に「確認から日数が経っている」警告が出る
 * - affiliateUrl を入れたクリニックだけ PR 表記つきの広告リンクになる。並び順には一切使わない
 */
(function (root) {
  'use strict';

  const SHIP = 550;

  const DATA = {
    checkedAt: '2026-12-11',
    sheetsPerYear: 13,
    clinics: [
      {
        id: 'levacli',
        name: 'レバクリ',
        url: 'https://levcli.jp/pill/',
        affiliateUrl: 'https://px.a8.net/svt/ejp?a8mat=4B3XB9+711AF6+5E9C+HVFKY',
        affiliatePixel: 'https://www10.a8.net/0.gif?a8mat=4B3XB9+711AF6+5E9C+HVFKY',
        consult: 'ビデオ',
        firstFee: 0,
        lock: 'いつでも解約できて解約手数料なし',
        plans: {
          generic: {
            1: { price: 2600, sheets: 1, ship: SHIP },
            3: { price: 7503, sheets: 3, ship: SHIP },
            6: { price: 15007, sheets: 6, ship: SHIP },
            12: { price: 30015, sheets: 12, ship: SHIP, note: '初めての12ヶ月定期は初回22,752円のキャンペーンあり' },
          },
          brand: 'same',
        },
        sources: ['https://levcli.jp/pill/'],
      },
      {
        id: 'clinicfor',
        name: 'クリニックフォア',
        url: 'https://www.clinicfor.life/telemedicine/pill/',
        consult: 'オンライン',
        firstFee: 1650,
        lock: '次回分はいつでもマイページから解約できる',
        plans: {
          generic: {
            1: { price: 2783, sheets: 1, ship: SHIP, note: '初めての人は2ヶ月分から' },
            6: { price: 14696, sheets: 6, ship: SHIP },
            12: { price: 27050, sheets: 12, ship: SHIP },
          },
          brand: 'same',
        },
        sources: ['https://www.clinicfor.life/telemedicine/pill/'],
      },
      {
        id: 'dmm',
        name: 'DMMオンラインクリニック',
        url: 'https://clinic.dmm.com/menu/pill/low-dose/',
        consult: 'ビデオ',
        firstFee: 0,
        lock: '発送の2日前まで解約できて解約手数料なし',
        plans: {
          generic: {
            1: { price: 2980, sheets: 1, ship: SHIP },
            3: { price: 8340, sheets: 3, ship: SHIP },
            6: { price: 15480, sheets: 6, ship: SHIP },
            12: { price: 28560, sheets: 12, ship: SHIP },
          },
          brand: {
            1: { price: 3380, sheets: 1, ship: SHIP },
            3: { price: 9540, sheets: 3, ship: SHIP },
            6: { price: 17880, sheets: 6, ship: SHIP },
            12: { price: 33360, sheets: 12, ship: SHIP },
          },
        },
        sources: ['https://clinic.dmm.com/menu/pill/low-dose/', 'https://clinic.dmm.com/'],
      },
      {
        id: 'smaluna',
        name: 'スマルナ',
        url: 'https://smaluna.com/menu/low-pill/price/',
        consult: 'ビデオ',
        firstFee: 0,
        lock: '請求日の前日まで解約できて解約手数料なし',
        plans: {
          generic: {
            1: { price: 2980, sheets: 1, ship: SHIP },
            3: { price: 8340, sheets: 3, ship: SHIP },
            12: { price: 28560, sheets: 12, ship: 0, note: '12シート一括は送料無料。初めての人向けの割引クーポンあり' },
          },
          brand: {
            1: { price: 3380, sheets: 1, ship: SHIP },
            3: { price: 9540, sheets: 3, ship: SHIP },
            12: { price: 33360, sheets: 12, ship: 0, note: '12シート一括は送料無料' },
          },
        },
        sources: ['https://smaluna.com/menu/low-pill/price/', 'https://smaluna.com/menu/low-pill/'],
      },
      {
        id: 'neumee',
        name: 'neumee',
        url: 'https://neumee.clinic/pill/low-dose/',
        consult: 'ビデオ',
        firstFee: 0,
        lock: '定期便のみ。停止は問い合わせフォームから',
        plans: {
          generic: {
            3: { price: 8100, sheets: 3, ship: 0, note: '初めての人は初回5,400円のキャンペーンあり' },
            6: { price: 15900, sheets: 6, ship: 0, note: '初めての人は初回13,250円のキャンペーンあり' },
            12: { price: 31000, sheets: 12, ship: 0, note: '1シート1,760円は初回だけ。2回目以降は約2,583円' },
          },
          brand: 'same',
        },
        sources: ['https://neumee.clinic/price/', 'https://neumee.clinic/pill/low-dose/'],
      },
      {
        id: 'lunaluna',
        name: 'ルナルナ おくすり便',
        url: 'https://okusuri.lnln.jp/s/plan_pill/',
        consult: 'チャットかビデオ',
        firstFee: 1500,
        lock: '縛りなし。次回決済の前日まで解約できる',
        plans: {
          generic: {
            1: { price: 3298, sheets: 1, ship: 0, shipIncluded: true, note: '送料込みの最低価格。薬によって高くなる' },
          },
        },
        sources: ['https://okusuri.lnln.jp/s/plan_pill/', 'https://okusuri.lnln.jp/'],
      },
      {
        id: 'mederi',
        name: 'メデリピル',
        url: 'https://mederi.jp/pills/lowdosepills/',
        consult: 'ビデオ',
        firstFee: 0,
        lock: '1シート定期便は3シート目の受け取りまで解約できない',
        plans: {
          generic: {
            1: { price: 2970, sheets: 1, ship: SHIP, note: '初月のピル代0円のキャンペーンあり' },
            6: { price: 17820, sheets: 6, ship: 0, note: '1シート2,351円は初回だけ。2回目以降は2,970円' },
            12: { price: 33000, sheets: 12, ship: 0, note: '1シート1,853円は初回だけ。2回目以降は2,750円' },
          },
          brand: 'same',
        },
        sources: ['https://mederi.jp/pills/lowdosepills/', 'https://mederi.jp/'],
      },
    ],
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
  else root.PILL_DATA = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
