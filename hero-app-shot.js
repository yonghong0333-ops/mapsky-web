/**
 * Place the App screenshot at the very top of the homepage hero
 */
(function () {
  'use strict';

  function inject() {
    var band = document.querySelector('.black-band');
    if (!band || band.dataset.appShot === '1') return false;
    band.dataset.appShot = '1';

    if (!document.getElementById('ms-app-shot-style')) {
      var style = document.createElement('style');
      style.id = 'ms-app-shot-style';
      style.textContent = [
        '.black-band{padding-top:72px!important;padding-bottom:48px!important;}',
        '.ms-app-shot-wrap{',
        '  width:100%;max-width:340px;margin:0 auto 28px;',
        '  border-radius:28px;overflow:hidden;',
        '  box-shadow:0 20px 50px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.08);',
        '  background:#111;',
        '}',
        '.ms-app-shot-wrap img{width:100%;height:auto;display:block;}',
        '@media (min-width:480px){.ms-app-shot-wrap{max-width:380px;}}'
      ].join('');
      document.head.appendChild(style);
    }

    var wrap = document.createElement('div');
    wrap.className = 'ms-app-shot-wrap';
    wrap.setAttribute('aria-hidden', 'true');

    var img = document.createElement('img');
    img.alt = 'MapSky App 畫面';
    img.loading = 'eager';
    img.decoding = 'async';
    img.src = 'assets/app-preview.png';
    wrap.appendChild(img);

    // Insert at the very top of black-band
    if (band.firstChild) {
      band.insertBefore(wrap, band.firstChild);
    } else {
      band.appendChild(wrap);
    }

    return true;
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (inject() || tries > 60) clearInterval(timer);
  }, 50);
})();
