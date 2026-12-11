(function () {
  'use strict';

  const DATA = window.PILL_DATA;
  const C = window.PillCalc;
  const yen = (n) => n.toLocaleString('ja-JP') + '円';
  const INTERVAL_LABEL = { 1: '毎月', 3: '3ヶ月ごと', 6: '6ヶ月ごと', 12: '12ヶ月ごと' };
  const SHIP_LABEL = (r) => (r.plan.shipIncluded ? '送料込み' : r.shipCost ? '送料' + yen(r.shipCost) : '送料無料');

  const form = document.getElementById('calc');
  const list = document.getElementById('rows');
  const missingEl = document.getElementById('missing');
  const caption = document.getElementById('result-caption');

  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v);
    }
    for (const child of children || []) if (child) node.appendChild(child);
    return node;
  }

  function linkFor(clinic) {
    const isAd = Boolean(clinic.affiliateUrl);
    return el('a', {
      class: isAd ? 'btn' : 'btn btn-quiet',
      href: isAd ? clinic.affiliateUrl : clinic.url,
      target: '_blank',
      rel: isAd ? 'nofollow sponsored noopener' : 'nofollow noopener',
      'data-clinic': clinic.id,
      'data-ad': isAd ? '1' : '0',
      text: '公式サイトで確認',
    });
  }

  function renderRow(r) {
    const c = r.clinic;
    const name = el('div', { class: 'row-name' }, [document.createTextNode(c.name)]);
    if (c.affiliateUrl) name.appendChild(el('span', { class: 'pr', text: 'PR' }));

    const price = el('div', { class: 'row-price' }, [
      el('strong', { text: yen(r.firstYear) }),
      el('small', { text: '1日あたり' + yen(r.perDay) }),
    ]);

    const parts = [
      el('span', { text: '薬代' + yen(r.drugCost) }),
      el('span', { text: SHIP_LABEL(r) }),
    ];
    if (c.firstFee) parts.push(el('span', { text: '初回の診察料' + yen(c.firstFee) }));
    parts.push(el('span', { text: c.consult + '診察' }));
    const detail = el('p', { class: 'row-detail' }, parts);

    const terms = [c.lock];
    if (r.plan.note) terms.push(r.plan.note);
    const note = el('p', { class: 'row-detail', text: terms.join('。') + '。' });

    const cta = el('div', { class: 'row-cta' }, [linkFor(c)]);
    return el('li', { class: 'row' }, [name, price, detail, note, cta]);
  }

  function current() {
    const fd = new FormData(form);
    return { interval: Number(fd.get('interval')), drug: fd.get('drug') };
  }

  function render() {
    const { interval, drug } = current();
    const { rows, missing } = C.rank(DATA, interval, drug);
    list.replaceChildren(...rows.map(renderRow));
    caption.textContent = INTERVAL_LABEL[interval] + 'の受け取り';
    missingEl.textContent = missing.length
      ? INTERVAL_LABEL[interval] + 'のプランがないクリニック ' + missing.map((c) => c.name).join(' ')
      : '';
  }

  function renderStale() {
    const days = C.daysSince(DATA.checkedAt, new Date());
    const box = document.getElementById('stale');
    if (C.isStale(DATA.checkedAt, new Date())) {
      box.textContent = '料金の確認から' + days + '日たっています。申し込む前に公式サイトで最新の料金を確かめてください。';
      box.hidden = false;
    }
    document.querySelectorAll('[data-checked]').forEach((n) => {
      const [y, m, d] = DATA.checkedAt.split('-').map(Number);
      n.textContent = y + '年' + m + '月' + d + '日';
    });
  }

  function renderSources() {
    const ul = document.getElementById('sources');
    ul.replaceChildren(...DATA.clinics.map((c) => el('li', {}, [
      el('b', { text: c.name }),
      ...c.sources.map((u) => el('div', {}, [el('a', { href: u, target: '_blank', rel: 'nofollow noopener', text: u })])),
    ])));
  }

  form.addEventListener('change', () => {
    render();
    const { interval, drug } = current();
    track('calc_change', { interval, drug });
  });

  list.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-clinic]');
    if (!a) return;
    const { interval, drug } = current();
    track('clinic_click', { clinic: a.dataset.clinic, is_ad: a.dataset.ad, interval, drug });
  });

  function renderPixels() {
    for (const c of DATA.clinics) {
      if (!c.affiliatePixel) continue;
      document.body.appendChild(el('img', { src: c.affiliatePixel, width: '1', height: '1', alt: '', class: 'pixel' }));
    }
  }

  renderPixels();
  renderStale();
  renderSources();
  render();
})();
