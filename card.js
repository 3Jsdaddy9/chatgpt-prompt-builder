/* ============================================================
   연봉협상 시뮬레이터 — card.js
   html2canvas 기반 1080×1080 공유 카드 생성
   ============================================================ */

'use strict';

// html2canvas CDN 동적 로드 (index.html에서 직접 로드해도 됨)
(function loadHtml2canvas() {
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  s.integrity = 'sha512-BNaRQnYJYiPSqHHDb58B0yaPfCu+Wgds8Gp/gU33kqBtgNS4tSPHuGibyoeqMV/TJlSKda6FXzoEyYGjTe+vXA==';
  s.crossOrigin = 'anonymous';
  s.referrerPolicy = 'no-referrer';
  document.head.appendChild(s);
})();

document.getElementById('btnCard').addEventListener('click', generateCard);

function generateCard() {
  const btn = document.getElementById('btnCard');
  btn.disabled = true;
  btn.textContent = '⏳ 생성 중...';

  // html2canvas가 로드됐는지 확인
  const attempt = () => {
    if (typeof html2canvas === 'undefined') {
      setTimeout(attempt, 200);
      return;
    }
    renderCard();
  };
  attempt();
}

function renderCard() {
  const btn   = document.getElementById('btnCard');
  const card  = document.getElementById('shareCard');

  // Temporarily bring card into viewport (html2canvas needs it visible)
  card.style.position = 'fixed';
  card.style.left     = '-1200px';
  card.style.top      = '0';
  card.style.zIndex   = '-1';

  html2canvas(card, {
    scale:            2,          // 2× = 2160px, crop to 1080 in download
    useCORS:          true,
    allowTaint:       false,
    backgroundColor:  '#1E293B',
    width:            1080,
    height:           1080,
    logging:          false,
    onclone: (doc) => {
      // Ensure fonts are loaded inside clone
      const style = doc.createElement('style');
      style.textContent = `* { font-family: 'Noto Sans KR', sans-serif !important; }`;
      doc.head.appendChild(style);
    }
  }).then(canvas => {
    // Scale down to 1080×1080
    const out = document.createElement('canvas');
    out.width  = 1080;
    out.height = 1080;
    const ctx = out.getContext('2d');
    ctx.drawImage(canvas, 0, 0, 1080, 1080);

    downloadCanvas(out);
  }).catch(err => {
    console.error('html2canvas error:', err);
    showToast('카드 생성에 실패했습니다. 다시 시도해주세요.');
  }).finally(() => {
    // Restore card position
    card.style.position = 'fixed';
    card.style.left     = '-9999px';
    card.style.zIndex   = '';
    btn.disabled = false;
    btn.innerHTML = '<span>📸</span> 결과 카드 저장';
  });
}

function downloadCanvas(canvas) {
  const now = new Date();
  const ts  = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('');

  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a   = document.createElement('a');
    a.href     = url;
    a.download = `salary-sim-${ts}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast('카드가 저장되었습니다! 📸');
  }, 'image/png');
}
