/**
 * MapSky homepage hero upgrade
 * Adds glassmorphism preview cards inspired by the App UI
 */
(function () {
  'use strict';

  function inject() {
    var band = document.querySelector('.black-band');
    if (!band || band.dataset.upgraded === '1') return false;

    // Avoid double-run
    band.dataset.upgraded = '1';

    // Inject styles once
    if (!document.getElementById('ms-hero-upgrade')) {
      var style = document.createElement('style');
      style.id = 'ms-hero-upgrade';
      style.textContent = `
        .black-band {
          position: relative !important;
          overflow: hidden !important;
          padding: 88px 20px 56px !important;
          min-height: auto !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          text-align: center !important;
          background:
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(120, 80, 255, 0.18), transparent 55%),
            radial-gradient(ellipse 60% 40% at 90% 20%, rgba(255, 58, 212, 0.12), transparent 50%),
            #0a0a0a !important;
        }
        .black-band .sticker { opacity: 0.7; }
        .black-band .eyebrow {
          font-size: 12px !important;
          letter-spacing: 0.12em !important;
          color: rgba(255,255,255,0.5) !important;
          margin-bottom: 10px !important;
        }
        .black-band h1 {
          font-size: clamp(26px, 6.5vw, 40px) !important;
          line-height: 1.2 !important;
          font-weight: 700 !important;
          letter-spacing: -0.03em !important;
          margin: 0 0 12px !important;
          max-width: 340px;
        }
        .black-band .lead {
          font-size: 15px !important;
          color: rgba(255,255,255,0.58) !important;
          max-width: 320px !important;
          margin: 0 auto 22px !important;
          line-height: 1.5 !important;
        }
        .black-band .cta {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 12px 24px !important;
          border-radius: 980px !important;
          background: #fff !important;
          color: #0a0a0a !important;
          font-size: 15px !important;
          font-weight: 600 !important;
          text-decoration: none !important;
          margin-bottom: 36px !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.25) !important;
          transition: transform 0.2s, box-shadow 0.2s !important;
        }
        .black-band .cta:active { transform: scale(0.97); }

        /* Glass preview cards */
        .ms-glass-stack {
          width: 100%;
          max-width: 360px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: 0 auto;
          perspective: 800px;
        }
        .ms-glass {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(24px) saturate(160%);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 22px;
          padding: 16px 18px;
          color: #f5f5f7;
          box-shadow:
            0 8px 32px rgba(0,0,0,0.35),
            inset 0 1px 0 rgba(255,255,255,0.08);
          text-align: left;
          transform: translateY(12px);
          opacity: 0;
          transition: transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease;
        }
        .ms-glass.is-in {
          transform: translateY(0);
          opacity: 1;
        }
        .ms-glass-main {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 8px 12px;
          align-items: start;
        }
        .ms-glass-loc {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          grid-column: 1 / -1;
        }
        .ms-glass-loc svg { width: 14px; height: 14px; opacity: 0.8; }
        .ms-glass-temp {
          font-size: 42px;
          font-weight: 300;
          letter-spacing: -0.04em;
          line-height: 1;
        }
        .ms-glass-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(145deg, #7b6cff, #5b4cdb);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          box-shadow: 0 4px 14px rgba(91,76,219,0.4);
        }
        .ms-glass-meta {
          grid-column: 1 / -1;
          display: flex;
          gap: 0;
          margin-top: 4px;
          background: rgba(255,255,255,0.06);
          border-radius: 12px;
          overflow: hidden;
        }
        .ms-glass-meta > div {
          flex: 1;
          text-align: center;
          padding: 8px 4px;
          font-size: 11px;
          color: rgba(255,255,255,0.55);
        }
        .ms-glass-meta > div strong {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #fff;
          margin-top: 2px;
        }
        .ms-glass-meta > div + div {
          border-left: 1px solid rgba(255,255,255,0.08);
        }

        .ms-glass-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .ms-glass-sm {
          padding: 14px 14px;
        }
        .ms-glass-sm .label {
          font-size: 11px;
          color: rgba(255,255,255,0.5);
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .ms-glass-sm .value {
          font-size: 16px;
          font-weight: 600;
          letter-spacing: -0.02em;
        }
        .ms-glass-sm .sub {
          font-size: 11px;
          color: rgba(255,255,255,0.45);
          margin-top: 2px;
        }

        @media (min-width: 480px) {
          .black-band { padding: 100px 24px 64px !important; }
          .ms-glass-stack { max-width: 380px; }
        }
      `;
      document.head.appendChild(style);
    }

    // Build cards
    var stack = document.createElement('div');
    stack.className = 'ms-glass-stack';
    stack.setAttribute('aria-hidden', 'true');
    stack.innerHTML = `
      <div class="ms-glass ms-glass-main" data-delay="0">
        <div class="ms-glass-loc">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
          信義區
        </div>
        <div class="ms-glass-temp">22°</div>
        <div class="ms-glass-icon">☁️</div>
        <div class="ms-glass-meta">
          <div>最高<strong>24°</strong></div>
          <div>最低<strong>20°</strong></div>
          <div>天氣<strong>多雲時陰</strong></div>
          <div>降雨<strong>0%</strong></div>
        </div>
      </div>
      <div class="ms-glass-row">
        <div class="ms-glass ms-glass-sm" data-delay="80">
          <div class="label">🚇 捷運紅線</div>
          <div class="value">約 3 分</div>
          <div class="sub">下一班即將進站</div>
        </div>
        <div class="ms-glass ms-glass-sm" data-delay="140">
          <div class="label">🏫 停班停課</div>
          <div class="value">正常上班</div>
          <div class="sub">今日無公告</div>
        </div>
      </div>
      <div class="ms-glass ms-glass-sm" data-delay="200" style="display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div class="label">🚲 YouBike</div>
          <div class="value">可借 12 · 可還 8</div>
        </div>
        <div style="font-size:13px;color:rgba(255,255,255,0.45);">附近站點</div>
      </div>
    `;

    // Insert after CTA
    var cta = band.querySelector('.cta');
    if (cta && cta.parentNode) {
      cta.parentNode.insertBefore(stack, cta.nextSibling);
    } else {
      band.appendChild(stack);
    }

    // Staggered entrance
    requestAnimationFrame(function () {
      stack.querySelectorAll('.ms-glass').forEach(function (card) {
        var delay = parseInt(card.getAttribute('data-delay') || '0', 10);
        setTimeout(function () {
          card.classList.add('is-in');
        }, 120 + delay);
      });
    });

    return true;
  }

  // Run when DOM is ready (boot may inject content later)
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (inject() || tries > 40) clearInterval(timer);
  }, 80);

  // Also try on load
  if (document.readyState === 'complete') inject();
  else window.addEventListener('load', inject);
})();
