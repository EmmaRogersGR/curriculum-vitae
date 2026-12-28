// Builds one slideshow per field excursion from window.GALLERIES (js/gallery-data.js)
(function () {
  var data = (window.GALLERIES || []).filter(function (g) { return g.photos && g.photos.length; });
  var root = document.getElementById('galleries');
  var toc = document.getElementById('gallery-toc');
  if (!root) return;

  if (!data.length) {
    root.innerHTML = '<p>Photos are coming soon.</p>';
    return;
  }

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text) n.textContent = text;
    return n;
  }

  data.forEach(function (g) {
    if (toc) {
      var li = el('li');
      li.appendChild(el('a', { href: '#' + g.id }, g.title + (g.when ? ' (' + g.when + ')' : '')));
      toc.appendChild(li);
    }

    var section = el('section', { 'class': 'trip', id: g.id });
    section.appendChild(el('h2', {}, g.title));
    var meta = [g.where, g.when].filter(Boolean).join(' \u00B7 ');
    if (meta) section.appendChild(el('p', { 'class': 'trip-meta' }, meta));
    if (g.blurb) section.appendChild(el('p', {}, g.blurb));

    var show = el('div', { 'class': 'slideshow', role: 'group', 'aria-roledescription': 'carousel', 'aria-label': g.title + ' photos', tabindex: '0' });
    var frame = el('div', { 'class': 'frame' });
    var img = el('img', { alt: '' });
    frame.appendChild(img);

    var many = g.photos.length > 1;
    var prev = el('button', { type: 'button', 'class': 'nav-btn prev', 'aria-label': 'Previous photo' }, '\u2039');
    var next = el('button', { type: 'button', 'class': 'nav-btn next', 'aria-label': 'Next photo' }, '\u203A');
    if (many) { frame.appendChild(prev); frame.appendChild(next); }
    show.appendChild(frame);

    var cap = el('p', { 'class': 'slide-caption', 'aria-live': 'polite' });
    var count = el('span', { 'class': 'count' });
    var capText = el('span', { 'class': 'cap-text' });
    cap.appendChild(count);
    cap.appendChild(capText);
    show.appendChild(cap);

    var thumbs = [];
    if (many) {
      var strip = el('div', { 'class': 'thumbs' });
      g.photos.forEach(function (p, i) {
        var b = el('button', { type: 'button', 'class': 'thumb-btn', 'aria-label': 'Show photo ' + (i + 1) + ' of ' + g.photos.length });
        b.appendChild(el('img', { src: p.src, alt: '', loading: 'lazy' }));
        b.addEventListener('click', function () { go(i); });
        strip.appendChild(b);
        thumbs.push(b);
      });
      show.appendChild(strip);
    }

    var idx = 0;
    function go(i) {
      idx = (i + g.photos.length) % g.photos.length;
      var p = g.photos[idx];
      img.src = p.src;
      img.alt = p.alt || p.caption || '';
      count.textContent = many ? (idx + 1) + ' / ' + g.photos.length + ' \u2014 ' : '';
      capText.textContent = p.caption || '';
      thumbs.forEach(function (b, k) {
        if (k === idx) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
      [idx + 1, idx - 1].forEach(function (k) {
        (new Image()).src = g.photos[(k + g.photos.length) % g.photos.length].src;
      });
    }
    prev.addEventListener('click', function () { go(idx - 1); });
    next.addEventListener('click', function () { go(idx + 1); });
    show.addEventListener('keydown', function (e) {
      if (!many) return;
      if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
    });
    var x0 = null;
    frame.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener('touchend', function (e) {
      if (x0 === null || !many) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    section.appendChild(show);
    root.appendChild(section);
    go(0);
  });

  // If the page was opened with #trip-id, jump to it now that the sections exist
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
