/*
  Home-page announcement pop-up.

  To announce something new later, change the settings below. Changing "id" makes the
  pop-up appear again for people who closed the old one.
*/
(function () {
  var SETTINGS = {
    id: 'paper-jgr-2026-12',          // change this for each new announcement
    heading: 'New paper published',
    kicker: 'JGR: Planets, December 2026',
    text: '\u201CThe Influence of Climate on Basaltic Clast Morphometry as an Indicator of Martian Paleoclimate\u201D is now out, with Alex Morgan, Robert Craddock, and Marisa Palucis.',
    buttonLabel: 'Read the paper',
    buttonUrl: 'https://doi.org/10.1029/2026JE009729',
    showEveryVisit: false,            // true = show on every page load
    delayMs: 700
  };

  if (!('HTMLDialogElement' in window)) return;

  var key = 'announce-seen-' + SETTINGS.id;
  if (!SETTINGS.showEveryVisit) {
    try { if (localStorage.getItem(key)) return; } catch (e) { /* storage blocked: show it */ }
  }

  var css = document.createElement('style');
  css.textContent =
    'dialog.announce{border:0;padding:0;max-width:min(30rem,92vw);border-radius:6px;background:var(--panel);color:var(--ink);box-shadow:0 12px 40px rgba(0,0,0,.35)}' +
    'dialog.announce::backdrop{background:rgba(20,8,14,.6)}' +
    'dialog.announce .strata{display:block}' +
    'dialog.announce .inner{padding:1.25rem 1.5rem 1.4rem}' +
    'dialog.announce .kicker{font-family:"Archivo",system-ui,sans-serif;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-soft);margin:0 0 .3rem}' +
    'dialog.announce h2{font-size:1.45rem;margin:0 0 .6rem;padding:0;border:0}' +
    'dialog.announce p{margin:0 0 1rem;max-width:none}' +
    'dialog.announce .actions{display:flex;flex-wrap:wrap;gap:.6rem}' +
    'dialog.announce button.btn{cursor:pointer}' +
    '@media (prefers-reduced-motion:no-preference){dialog.announce[open]{animation:announce-in .25s ease-out}}' +
    '@keyframes announce-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '@media print{dialog.announce{display:none}}';
  document.head.appendChild(css);

  var dlg = document.createElement('dialog');
  dlg.className = 'announce';
  dlg.setAttribute('aria-labelledby', 'announce-title');

  var bar = document.createElement('div');
  bar.className = 'strata';
  bar.setAttribute('aria-hidden', 'true');

  var inner = document.createElement('div');
  inner.className = 'inner';

  function add(tag, cls, text, id) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (id) n.id = id;
    n.textContent = text;
    inner.appendChild(n);
    return n;
  }
  if (SETTINGS.kicker) add('p', 'kicker', SETTINGS.kicker);
  add('h2', '', SETTINGS.heading, 'announce-title');
  add('p', '', SETTINGS.text);

  var actions = document.createElement('div');
  actions.className = 'actions';
  var go = document.createElement('a');
  go.className = 'btn primary';
  go.href = SETTINGS.buttonUrl;
  go.textContent = SETTINGS.buttonLabel;
  var close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn';
  close.textContent = 'Close';
  actions.appendChild(go);
  actions.appendChild(close);
  inner.appendChild(actions);

  dlg.appendChild(bar);
  dlg.appendChild(inner);
  document.body.appendChild(dlg);

  function remember() {
    try { localStorage.setItem(key, '1'); } catch (e) { /* ignore */ }
  }
  close.addEventListener('click', function () { dlg.close(); });
  go.addEventListener('click', remember);
  dlg.addEventListener('close', remember);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  window.setTimeout(function () {
    if (!dlg.open) dlg.showModal();
    close.focus();
  }, SETTINGS.delayMs);
})();
