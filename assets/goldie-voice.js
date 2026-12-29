// Gives Goldie (the ElevenLabs website voice) one site tool: connect_to_thomas.
// A website voice chat cannot forward a phone call, so this opens the visitor's
// dialer to Thomas's number. The Call and Text buttons on the page still work as the fallback.
(function () {
  var TEL = 'tel:+14066986693';

  function connectToThomas() {
    try { window.location.href = TEL; } catch (e) { /* the page's Call button still works */ }
    return 'Opened the phone dialer for Thomas at 406-698-6693. If it did not open, the visitor can call or text that number.';
  }

  function attach(widget) {
    widget.addEventListener('elevenlabs-convai:call', function (event) {
      var config = event.detail && event.detail.config;
      if (!config) return;
      config.clientTools = Object.assign({}, config.clientTools, { connect_to_thomas: connectToThomas });
    });
  }

  // Her code is large, so it waits for the first touch, scroll or key, or 8 seconds after the page has loaded.
  // The page itself shows first; the listener above is already attached when she arrives.
  var SRC = document.currentScript && document.currentScript.getAttribute('data-widget');
  var EVENTS = ['pointerdown', 'touchstart', 'scroll', 'keydown', 'mousemove'];
  var loaded = false;
  function load() {
    if (loaded || !SRC) return;
    loaded = true;
    EVENTS.forEach(function (name) { window.removeEventListener(name, load); });
    var s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    document.body.appendChild(s);
  }

  function init() {
    var widget = document.querySelector('elevenlabs-convai');
    if (!widget) return;
    attach(widget);
    EVENTS.forEach(function (name) { window.addEventListener(name, load, { passive: true }); });
    var later = function () { setTimeout(load, 8000); };
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
