/* ============================================================
   연봉협상 시뮬레이터 — app.js
   2026년 4대보험 + 소득세 계산 + UI 업데이트 + URL 공유
   ============================================================ */

'use strict';

// ── 2026년 근로소득 간이세액표 (부양가족 수별, 월 급여 구간)
// 국세청 2026년 간이세액표 기준 근사값 (단위: 원)
// 실제 적용 시에는 국세청 HTS 자료 참고
const TAX_TABLE = buildTaxTable();

function buildTaxTable() {
  // 간이세액표: key = 부양가족 수(0~5), value = 월급여 구간별 세액 배열
  // [월급여 상한(원), 세액(원)] 오름차순
  // 출처: 2024~2026 공통 구간 (근사치)
  return {
    0: [
      [1_060_000,       0],
      [1_500_000,    1000],
      [2_000_000,   15000],
      [2_500_000,   24000],
      [3_000_000,   38000],
      [3_500_000,   52000],
      [4_000_000,   74000],
      [4_500_000,   98000],
      [5_000_000,  125000],
      [5_500_000,  154000],
      [6_000_000,  186000],
      [6_500_000,  221000],
      [7_000_000,  258000],
      [7_500_000,  296000],
      [8_000_000,  336000],
      [8_500_000,  378000],
      [9_000_000,  422000],
      [9_500_000,  468000],
      [10_000_000, 517000],
      [12_000_000, 727000],
      [14_000_000, 982000],
      [16_000_000,1260000],
      [18_000_000,1541000],
      [20_000_000,1845000],
      [Infinity,   null],  // 계산식 적용
    ],
    1: [
      [1_500_000,       0],
      [2_000_000,    3000],
      [2_500_000,   11000],
      [3_000_000,   24000],
      [3_500_000,   37000],
      [4_000_000,   57000],
      [4_500_000,   79000],
      [5_000_000,  103000],
      [5_500_000,  130000],
      [6_000_000,  160000],
      [6_500_000,  193000],
      [7_000_000,  229000],
      [7_500_000,  267000],
      [8_000_000,  307000],
      [8_500_000,  348000],
      [9_000_000,  392000],
      [9_500_000,  438000],
      [10_000_000, 487000],
      [12_000_000, 697000],
      [14_000_000, 952000],
      [16_000_000,1230000],
      [18_000_000,1511000],
      [20_000_000,1815000],
      [Infinity,   null],
    ],
    2: [
      [2_000_000,       0],
      [2_500_000,    3000],
      [3_000_000,   11000],
      [3_500_000,   22000],
      [4_000_000,   40000],
      [4_500_000,   61000],
      [5_000_000,   84000],
      [5_500_000,  110000],
      [6_000_000,  139000],
      [6_500_000,  171000],
      [7_000_000,  206000],
      [7_500_000,  243000],
      [8_000_000,  282000],
      [8_500_000,  323000],
      [9_000_000,  367000],
      [9_500_000,  413000],
      [10_000_000, 462000],
      [12_000_000, 672000],
      [14_000_000, 927000],
      [16_000_000,1205000],
      [18_000_000,1486000],
      [20_000_000,1790000],
      [Infinity,   null],
    ],
    3: [
      [2_500_000,       0],
      [3_000_000,    3000],
      [3_500_000,   11000],
      [4_000_000,   27000],
      [4_500_000,   46000],
      [5_000_000,   68000],
      [5_500_000,   93000],
      [6_000_000,  121000],
      [6_500_000,  152000],
      [7_000_000,  186000],
      [7_500_000,  223000],
      [8_000_000,  262000],
      [8_500_000,  302000],
      [9_000_000,  346000],
      [9_500_000,  391000],
      [10_000_000, 440000],
      [12_000_000, 650000],
      [14_000_000, 905000],
      [16_000_000,1183000],
      [18_000_000,1464000],
      [20_000_000,1768000],
      [Infinity,   null],
    ],
    4: [
      [3_000_000,       0],
      [3_500_000,    3000],
      [4_000_000,   16000],
      [4_500_000,   34000],
      [5_000_000,   55000],
      [5_500_000,   79000],
      [6_000_000,  107000],
      [6_500_000,  137000],
      [7_000_000,  170000],
      [7_500_000,  207000],
      [8_000_000,  245000],
      [8_500_000,  286000],
      [9_000_000,  329000],
      [9_500_000,  374000],
      [10_000_000, 422000],
      [12_000_000, 632000],
      [14_000_000, 887000],
      [16_000_000,1165000],
      [18_000_000,1446000],
      [20_000_000,1750000],
      [Infinity,   null],
    ],
    5: [
      [3_500_000,       0],
      [4_000_000,    7000],
      [4_500_000,   24000],
      [5_000_000,   44000],
      [5_500_000,   67000],
      [6_000_000,   94000],
      [6_500_000,  124000],
      [7_000_000,  157000],
      [7_500_000,  193000],
      [8_000_000,  231000],
      [8_500_000,  271000],
      [9_000_000,  314000],
      [9_500_000,  359000],
      [10_000_000, 407000],
      [12_000_000, 617000],
      [14_000_000, 872000],
      [16_000_000,1150000],
      [18_000_000,1431000],
      [20_000_000,1735000],
      [Infinity,   null],
    ],
  };
}

/**
 * 간이세액표 기반 소득세 조회 (월 급여, 부양가족 수)
 * 20,000,000원 초과분은 누진세 계산식 적용
 */
function lookupIncomeTax(monthly, dependents) {
  const dep = Math.min(Math.max(0, dependents), 5);
  const table = TAX_TABLE[dep];

  for (const [ceiling, tax] of table) {
    if (monthly <= ceiling) {
      if (tax === null) break; // 고액: 계산식
      return tax;
    }
  }
  // 월 20,000,000 초과: 연봉 기준 누진 계산
  return calcHighIncomeTax(monthly, dep);
}

/**
 * 고액 연봉 소득세 계산 (연 기준 누진세, 월 환산)
 */
function calcHighIncomeTax(monthly, dependents) {
  const annual = monthly * 12;

  // 근로소득공제
  let earnDeduction;
  if (annual <= 5_000_000)       earnDeduction = annual * 0.7;
  else if (annual <= 15_000_000) earnDeduction = 3_500_000 + (annual - 5_000_000) * 0.4;
  else if (annual <= 45_000_000) earnDeduction = 7_500_000 + (annual - 15_000_000) * 0.15;
  else if (annual <= 100_000_000)earnDeduction = 12_000_000 + (annual - 45_000_000) * 0.05;
  else                           earnDeduction = 14_750_000;

  const earnedIncome = annual - earnDeduction;

  // 종합소득공제: 인적공제 (본인 + 부양가족)
  const personalDeduction = 1_500_000 * (1 + dependents);
  const taxBase = Math.max(0, earnedIncome - personalDeduction);

  // 산출세액
  let tax;
  if      (taxBase <= 14_000_000)  tax = taxBase * 0.06;
  else if (taxBase <= 50_000_000)  tax = 840_000  + (taxBase - 14_000_000) * 0.15;
  else if (taxBase <= 88_000_000)  tax = 6_240_000 + (taxBase - 50_000_000) * 0.24;
  else if (taxBase <= 150_000_000) tax = 15_360_000 + (taxBase - 88_000_000) * 0.35;
  else if (taxBase <= 300_000_000) tax = 37_060_000 + (taxBase - 150_000_000) * 0.38;
  else if (taxBase <= 500_000_000) tax = 94_060_000 + (taxBase - 300_000_000) * 0.40;
  else                             tax = 174_060_000 + (taxBase - 500_000_000) * 0.42;

  // 근로소득세액공제
  let credit;
  if (tax <= 1_300_000) credit = tax * 0.55;
  else                  credit = 715_000 + (tax - 1_300_000) * 0.30;

  // 공제 한도
  if      (annual <= 33_000_000) credit = Math.min(credit, 740_000);
  else if (annual <= 70_000_000) credit = Math.min(credit, Math.max(660_000, 740_000 - (annual - 33_000_000) * 0.008));
  else                           credit = Math.min(credit, Math.max(500_000, 660_000 - (annual - 70_000_000) * 0.5 / 100_000));

  const annualTax = Math.max(0, tax - credit);
  return Math.round(annualTax / 12 / 10) * 10;
}

/**
 * 메인 세금 계산 함수
 * @param {number} annualWan - 연봉 (만원 단위)
 * @param {number} dependents - 부양가족 수
 * @returns {Object} 공제 상세 및 실수령액
 */
function calcTax(annualWan, dependents) {
  if (!annualWan || annualWan <= 0) return null;
  const annual  = annualWan * 10_000;
  const monthly = annual / 12;

  // 4대보험 (근로자 부담)
  const pension   = Math.min(monthly * 0.045, 553_500);          // 국민연금 상한 553,500
  const health    = monthly * 0.03545;                            // 건강보험
  const longCare  = health * 0.1295;                              // 장기요양
  const employ    = monthly * 0.009;                              // 고용보험

  // 소득세 + 지방소득세
  const incomeTax = lookupIncomeTax(monthly, dependents);
  const localTax  = Math.round(incomeTax * 0.1 / 10) * 10;

  const totalDeduction = pension + health + longCare + employ + incomeTax + localTax;
  const netMonthly     = monthly - totalDeduction;

  return {
    annualWan,
    annual,
    monthly:       Math.round(monthly),
    pension:       Math.round(pension),
    health:        Math.round(health),
    longCare:      Math.round(longCare),
    employ:        Math.round(employ),
    incomeTax:     Math.round(incomeTax),
    localTax:      Math.round(localTax),
    totalDeduction:Math.round(totalDeduction),
    netMonthly:    Math.round(netMonthly),
  };
}

// ── DOM references ────────────────────────────────────────────

const inputCurrent  = document.getElementById('sal-current');
const inputOffered  = document.getElementById('sal-offered');
const inputTarget   = document.getElementById('sal-target');
const selectDep     = document.getElementById('dependents');
const btnCard       = document.getElementById('btnCard');
const btnShare      = document.getElementById('btnShare');
const toast         = document.getElementById('toast');

// ── State ────────────────────────────────────────────────────
let results = { current: null, offered: null, target: null };

// ── Format helpers ───────────────────────────────────────────
const fmt = (n) => n.toLocaleString('ko-KR') + '원';
const fmtDiff = (d) => {
  if (d === 0) return '± 0원';
  const sign = d > 0 ? '+' : '';
  return `${sign}${d.toLocaleString('ko-KR')}원`;
};

// ── Render a single column ───────────────────────────────────
function renderResult(containerId, data, baseNet) {
  const el = document.getElementById(containerId);
  if (!data) {
    el.innerHTML = `<div class="result-skeleton">
      <div class="sk-line sk-lg"></div>
      <div class="sk-line sk-sm"></div>
      <div class="sk-line sk-sm"></div>
      <div class="sk-line sk-sm"></div>
      <div class="sk-line sk-sm"></div>
      <div class="sk-line sk-sm"></div>
      <div class="sk-line sk-xl"></div>
    </div>`;
    return;
  }

  const diff = (baseNet != null) ? (data.netMonthly - baseNet) : null;
  let diffHtml = '';
  if (diff !== null && baseNet !== null) {
    const cls  = diff > 0 ? 'pos' : diff < 0 ? 'neg' : 'zero';
    const arrow = diff > 0 ? '↑' : diff < 0 ? '↓' : '';
    diffHtml = `<div style="text-align:center">
      <span class="diff-badge ${cls}">${fmtDiff(diff)} ${arrow}</span>
    </div>`;
  }

  el.innerHTML = `
    <div class="result-row row-gross">
      <span class="label">월 세전</span>
      <span class="value">${fmt(data.monthly)}</span>
    </div>
    <hr class="result-divider" />
    <div class="result-row">
      <span class="label">국민연금</span>
      <span class="value">${fmt(data.pension)}</span>
    </div>
    <div class="result-row">
      <span class="label">건강보험</span>
      <span class="value">${fmt(data.health)}</span>
    </div>
    <div class="result-row">
      <span class="label">장기요양</span>
      <span class="value">${fmt(data.longCare)}</span>
    </div>
    <div class="result-row">
      <span class="label">고용보험</span>
      <span class="value">${fmt(data.employ)}</span>
    </div>
    <div class="result-row">
      <span class="label">소득세</span>
      <span class="value">${fmt(data.incomeTax)}</span>
    </div>
    <div class="result-row">
      <span class="label">지방소득세</span>
      <span class="value">${fmt(data.localTax)}</span>
    </div>
    <hr class="result-divider" />
    <div class="result-row">
      <span class="label">총 공제</span>
      <span class="value">${fmt(data.totalDeduction)}</span>
    </div>
    <div class="net-block">
      <div class="net-label">월 실수령액</div>
      <div class="net-value">${fmt(data.netMonthly)}</div>
    </div>
    ${diffHtml}
  `;
}

// ── Update all columns ───────────────────────────────────────
function update() {
  const dep = parseInt(selectDep.value, 10);
  const cWan = parseFloat(inputCurrent.value) || 0;
  const oWan = parseFloat(inputOffered.value) || 0;
  const tWan = parseFloat(inputTarget.value)  || 0;

  results.current = cWan > 0 ? calcTax(cWan, dep) : null;
  results.offered = oWan > 0 ? calcTax(oWan, dep) : null;
  results.target  = tWan > 0 ? calcTax(tWan, dep) : null;

  const baseNet = results.current ? results.current.netMonthly : null;

  renderResult('result-current', results.current, null);
  renderResult('result-offered', results.offered, baseNet);
  renderResult('result-target',  results.target,  baseNet);

  const anyResult = results.current || results.offered || results.target;
  btnCard.disabled  = !anyResult;
  btnShare.disabled = !anyResult;

  updateShareCard();
}

// ── Share card data update ───────────────────────────────────
function updateShareCard() {
  const scCols = document.getElementById('scCols');
  const labels = ['현재 연봉', '제안 연봉', '목표 연봉'];
  const keys   = ['current', 'offered', 'target'];
  const baseNet = results.current ? results.current.netMonthly : null;

  scCols.innerHTML = keys.map((k, i) => {
    const d = results[k];
    if (!d) return `<div class="sc-col"><div class="sc-col-label">${labels[i]}</div><div class="sc-col-annual" style="color:#475569">미입력</div></div>`;

    const diff    = (baseNet != null && k !== 'current') ? (d.netMonthly - baseNet) : null;
    const diffCls = diff !== null ? (diff >= 0 ? 'pos' : 'neg') : '';
    const diffStr = diff !== null
      ? `<div class="sc-col-diff ${diffCls}">${diff >= 0 ? '+' : ''}${Math.round(diff / 10000)}만원 ${diff >= 0 ? '↑' : '↓'}</div>`
      : '';

    return `
      <div class="sc-col">
        <div class="sc-col-label">${labels[i]}</div>
        <div class="sc-col-annual">${d.annualWan.toLocaleString()}만원</div>
        <div class="sc-col-net-label" style="margin-top:auto">월 실수령액</div>
        <div class="sc-col-net">${Math.round(d.netMonthly / 10000)}만원</div>
        ${diffStr}
      </div>`;
  }).join('');
}

// ── URL sharing ──────────────────────────────────────────────
function buildShareURL() {
  const url = new URL(location.href);
  url.search = '';
  const c = parseFloat(inputCurrent.value);
  const o = parseFloat(inputOffered.value);
  const t = parseFloat(inputTarget.value);
  const d = parseInt(selectDep.value, 10);
  if (c > 0) url.searchParams.set('c', c);
  if (o > 0) url.searchParams.set('o', o);
  if (t > 0) url.searchParams.set('t', t);
  if (d > 0) url.searchParams.set('d', d);
  return url.toString();
}

function restoreFromURL() {
  const p = new URLSearchParams(location.search);
  if (p.get('c')) inputCurrent.value = p.get('c');
  if (p.get('o')) inputOffered.value = p.get('o');
  if (p.get('t')) inputTarget.value  = p.get('t');
  if (p.get('d')) selectDep.value    = p.get('d');
  if (p.get('c') || p.get('o') || p.get('t')) update();
}

// ── Toast ───────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ── Event listeners ──────────────────────────────────────────
[inputCurrent, inputOffered, inputTarget, selectDep].forEach(el => {
  el.addEventListener('input', update);
});

btnShare.addEventListener('click', () => {
  const url = buildShareURL();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url)
      .then(() => showToast('링크가 복사되었습니다! 🎉'))
      .catch(() => fallbackCopy(url));
  } else {
    fallbackCopy(url);
  }
});

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity  = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showToast('링크가 복사되었습니다! 🎉');
}

// ── Init ─────────────────────────────────────────────────────
restoreFromURL();
