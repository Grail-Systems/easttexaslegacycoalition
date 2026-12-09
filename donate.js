/* The Donate button for every East Texas Legacy Coalition page.
   It picks its colors from the page it is on: a light button on dark pages, a dark one on light pages.
   A page can set its own with data-bg, data-fg or data-heart on this script tag. */
(function(){
  var me = document.currentScript || {dataset:{}};
  function go(){
    if (/\/donate(\.html)?\/?$/.test(location.pathname) || document.getElementById('etlc-donate') || document.querySelector('.float-help')) return;
    function lum(c){ var m = (c || '').match(/[\d.]+/g); if (!m || m.length < 3 || (m.length > 3 && +m[3] === 0)) return null; return (0.2126*m[0] + 0.7152*m[1] + 0.0722*m[2]) / 255; }
    var L = lum(getComputedStyle(document.body).backgroundColor);
    if (L === null) L = lum(getComputedStyle(document.documentElement).backgroundColor);
    if (L === null) L = 1;
    var dark = L < 0.45, d = me.dataset || {};
    var bg = d.bg || (dark ? '#86EFAC' : '#1B4332'), fg = d.fg || (dark ? '#1B4332' : '#FFFFFF');
    var es = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;
    var s = document.createElement('style');
    s.textContent = '#etlc-donate{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9999;font:700 16px/1 "Source Sans 3",system-ui,-apple-system,"Segoe UI",sans-serif;text-decoration:none;padding:13px 18px;border-radius:999px;background:' + bg + ';color:' + fg + ';border:2px solid ' + bg + ';box-shadow:0 6px 18px -6px rgba(0,0,0,.45)}'
      + '#etlc-donate:hover,#etlc-donate:focus{background:' + fg + ';color:' + bg + '}'
      + '@media print{#etlc-donate{display:none}}';
    document.head.appendChild(s);
    var a = document.createElement('a');
    a.id = 'etlc-donate'; a.href = '/donate';
    a.setAttribute('aria-label', es ? 'Donar a la East Texas Legacy Coalition' : 'Donate to the East Texas Legacy Coalition');
    a.textContent = (d.heart || '💚') + ' ' + (es ? 'Donar' : 'Donate');
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
