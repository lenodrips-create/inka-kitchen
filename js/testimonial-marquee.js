/*
 * Testimonial marquee — dependency-free port of components/ui/testimonial-marquee.tsx
 * so it runs on a static GitHub Pages site (no React/Tailwind build step).
 *
 * Usage:
 *   TestimonialMarquee.mount(element, items, { variant: 'default' | 'dual', speed: 30 })
 * Item shape: { name, text, avatar?, username?, role?, rating?, source?, profileLink? }
 */
(function () {
  'use strict';

  function initials(name) {
    return String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function (p) { return p.charAt(0).toUpperCase(); }).join('');
  }

  function card(item) {
    var c = document.createElement('figure');
    c.className = 'testimonial-card';
    c.style.margin = '0';

    if (item.rating) {
      var stars = document.createElement('div');
      stars.className = 'testimonial-stars';
      var r = Math.max(0, Math.min(5, Math.round(item.rating)));
      stars.textContent = '★★★★★'.slice(0, r) + '☆☆☆☆☆'.slice(0, 5 - r);
      stars.setAttribute('aria-label', r + ' out of 5 stars');
      c.appendChild(stars);
    }

    var q = document.createElement('blockquote');
    q.className = 'testimonial-text';
    q.style.margin = '0';
    q.textContent = '“' + item.text + '”';
    c.appendChild(q);

    var author = document.createElement('figcaption');
    author.className = 'testimonial-author';
    var av = document.createElement('div');
    av.className = 'testimonial-avatar';
    if (item.avatar) {
      var img = document.createElement('img');
      img.src = item.avatar;
      img.alt = '';
      img.loading = 'lazy';
      av.appendChild(img);
    } else {
      av.textContent = initials(item.name);
      av.setAttribute('aria-hidden', 'true');
    }
    author.appendChild(av);

    var meta = document.createElement('div');
    var nm = document.createElement('div');
    nm.className = 'testimonial-name';
    nm.textContent = item.name;
    meta.appendChild(nm);
    var sub = item.source || item.role || (item.username ? '@' + item.username : '');
    if (sub) {
      var s = document.createElement(item.profileLink ? 'a' : 'div');
      s.className = 'testimonial-source';
      s.textContent = sub;
      if (item.profileLink) { s.href = item.profileLink; s.target = '_blank'; s.rel = 'noopener'; }
      meta.appendChild(s);
    }
    author.appendChild(meta);
    c.appendChild(author);
    return c;
  }

  function row(items, direction, speed) {
    var r = document.createElement('div');
    r.className = 'marquee-row';
    for (var t = 0; t < 2; t++) {
      var track = document.createElement('div');
      track.className = 'marquee-track';
      track.style.setProperty('--duration', speed + 's');
      track.style.setProperty('--direction', direction === 'right' ? 'marquee-right' : 'marquee-left');
      if (t === 1) track.setAttribute('aria-hidden', 'true');
      items.forEach(function (it) { track.appendChild(card(it)); });
      r.appendChild(track);
    }
    return r;
  }

  function mount(root, items, opts) {
    opts = opts || {};
    var speed = opts.speed || 30;
    if (!root || !items || !items.length) return;
    // Repeat items so the track is wider than the screen (same heuristic as the TSX version).
    var list = items.slice();
    while (list.length < 10) list = list.concat(items);
    root.innerHTML = '';
    if (opts.variant === 'dual') {
      var half = Math.ceil(list.length / 2);
      root.appendChild(row(list.slice(0, half), 'left', speed));
      root.appendChild(row(list.slice(half), 'right', speed));
    } else {
      root.appendChild(row(list, 'left', speed));
    }
  }

  window.TestimonialMarquee = { mount: mount };
})();
