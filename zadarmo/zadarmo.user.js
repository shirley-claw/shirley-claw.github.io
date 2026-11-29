// ==UserScript==
// @name         Zadarmo vlakom
// @namespace    https://shirley-claw.github.io/zadarmo/
// @version      1.0
// @description  Po odoslaní formulára na shirley-claw.github.io/zadarmo sa kontrola na ZSSK spustí sama.
// @match        https://predaj.zssk.sk/search*
// @run-at       document-idle
// @noframes
// @grant        none
// @updateURL    https://shirley-claw.github.io/zadarmo/zadarmo.user.js
// @downloadURL  https://shirley-claw.github.io/zadarmo/zadarmo.user.js
// ==/UserScript==
(() => {
  // only when the trip form on the landing page sent us here
  const q = new URLSearchParams(location.hash.slice(1));
  if (!q.get('from') || !q.get('to')) return;
  const s = document.createElement('script');
  s.src = 'https://shirley-claw.github.io/zadarmo/run.js?' + Date.now();
  document.body.appendChild(s);
})();
