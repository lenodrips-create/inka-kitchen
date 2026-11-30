/* Inka Kitchen — page logic (menu tabs, live hours, chicken list) */
(function () {
  'use strict';

  var MENU = {
    mains: { label: 'Main dishes', note: 'Most plates come with rice and a side.', items: [
      ['Lomo Saltado', 'Steak stir-fried with onions and tomatoes over fries, with rice', 'Choose protein'],
      ['Arroz Chaufa', 'Peruvian fried rice with egg, onions and peppers', 'Choose protein'],
      ['Ají de Gallina', 'Pulled chicken in a creamy yellow-pepper sauce, with rice', '$15'],
      ['Lomo a lo Pobre', 'Steak, onions and tomatoes over fries with a fried egg and plantains', '$20'],
      ['Bistec a lo Pobre', 'Steak with plantains, fries, rice and a fried egg', '$16'],
      ['Tacu Tacu Saltado', 'Rice-and-bean pancake topped with lomo saltado', '$19'],
      ['Arroz con Mariscos', 'Seafood rice with shrimp, squid, mussels and clams', '$20'],
      ['Tallarín Verde', 'Spaghetti in a spinach, basil and cheese sauce', 'Choose protein'],
      ['Churrasco Asada', 'Grilled skirt steak with salad and two sides', '$15'],
      ['Tilapia Frita', 'Whole fried tilapia with fried plantains and salad', '$18']
    ]},
    mofongo: { label: 'Mofongos', note: 'Mashed fried green plantains, Dominican style.', items: [
      ['Mofongo Pollo a la Brasa', 'With rotisserie chicken', '$12'],
      ['Mofongo Churrasco', 'With grilled skirt steak', '$16'],
      ['Mofongo Camarones Guisados', 'With stewed shrimp', '$16'],
      ['Mofongo Chuletas', 'With pork chops', '$16'],
      ['Mofongo El Domi', 'Fried eggs, salami, longaniza and fried cheese', '$15'],
      ['Mofongo Lomo Saltado', 'With Peruvian sautéed steak', '$17'],
      ['Mofongo Tilapia con Camarones', 'Fried tilapia with stewed shrimp', '$19'],
      ['Mofongo Pollo Frito', 'With fried chicken', '$12']
    ]},
    starters: { label: 'Appetizers', note: 'Start with ceviche. Trust us.', items: [
      ['Ceviche de Pescado', 'Lime-marinated fish with fried yuca and Peruvian corn', '$16'],
      ['Ceviche Mixto', 'Fish and shrimp ceviche with the same sides', '$17'],
      ['Papa a la Huancaína', 'Potatoes in a spicy white-cheese sauce with egg and olives', '$11'],
      ['Papa Rellena', 'Fried potato stuffed with beef, olives, raisins and egg', '$6'],
      ['Canoas', 'Sweet plantains filled with ground beef, mozzarella and sour cream', '$12'],
      ['Chicharrones de Calamari', 'Fried calamari with yuca and salsa criolla', '$15'],
      ['Yuca Frita con Chicharrones', 'Fried yuca with crispy fried pork', '$10'],
      ['Wings', 'House, sweet BBQ, garlic parmesan or mango habanero', 'from $15']
    ]},
    sandwiches: { label: 'Sandwiches', note: 'Most come with fries or fried sweet potatoes.', items: [
      ['Lomo Saltado Sandwich', 'Steak sautéed with onions and tomatoes', '$15'],
      ['Cubano', 'Pulled pork, ham, Swiss, pickles and mustard, with fries', '$15'],
      ['El Perucho', 'Grilled chicken, salsa criolla and fried sweet potatoes', '$12'],
      ['Sandwich de Chicharrón', 'Fried pork with salsa criolla and sweet potatoes', '$12'],
      ['Hamburger a lo Pobre', 'Beef burger with sweet plantains and a fried egg', '$13'],
      ['Pollo Saltado Sandwich', 'Chicken sautéed with onions and tomatoes', '$13']
    ]},
    drinks: { label: 'Drinks & dessert', note: 'Chicha morada is the one to try.', items: [
      ['Chicha Morada', 'Purple corn drink with fruit, clove and cinnamon', '$3'],
      ['Inca Kola', 'The golden Peruvian soda, 12 oz', '$2'],
      ['Chinola', 'Passion fruit juice', '$3'],
      ['Morir Soñando', 'Milk, vanilla and lime over ice', '$5'],
      ['Horchata', 'Sweet rice and cinnamon', '$3'],
      ['Tamarindo', 'Tamarind agua fresca', '$3'],
      ['Flan', 'Crème caramel with soft caramel', '$6.50'],
      ['Choco Flan', 'Chocolate cake topped with flan', '$7']
    ]}
  };

  var CHICKEN = [
    { name: '1/4 Chicken', desc: 'With two medium sides', price: '$12' },
    { name: '1/2 Chicken', desc: 'With two medium sides', price: '$15' },
    { name: 'Whole Chicken', desc: 'No sides', price: '$17' },
    { name: 'Whole Chicken + 2 Large Sides', desc: 'Two large sides of your choice', price: '$26' },
    { name: 'Whole Chicken + 3 Large Sides', desc: 'Comes with a 2-liter soda', price: '$29' },
    { name: 'Family Special', desc: 'Two whole chickens, five large sides and a 2-liter soda', price: '$56' }
  ];

  // [day, open hour, close hour] — index matches Date#getDay()
  var HOURS = [
    ['Sunday', 11, 17], ['Monday', null, null], ['Tuesday', 11, 20], ['Wednesday', 11, 20],
    ['Thursday', 11, 20], ['Friday', 11, 21], ['Saturday', 11, 21]
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function fmt(h) { return (h > 12 ? h - 12 : h) + (h >= 12 ? 'pm' : 'am'); }

  /* Chicken list */
  function renderChicken() {
    var list = document.getElementById('chicken-list');
    if (!list) return;
    CHICKEN.forEach(function (c) {
      var li = el('li');
      var left = el('div');
      left.style.minWidth = '0';
      left.appendChild(el('div', 'chicken-name', c.name));
      left.appendChild(el('div', 'chicken-desc', c.desc));
      li.appendChild(left);
      li.appendChild(el('div', 'chicken-price', c.price));
      list.appendChild(li);
    });
  }

  /* Menu tabs */
  var keys = Object.keys(MENU);
  var current = 'mains';

  function renderTabs() {
    var wrap = document.getElementById('menu-tabs');
    if (!wrap) return;
    wrap.innerHTML = '';
    keys.forEach(function (k, i) {
      var b = el('button', 'tab', MENU[k].label);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', k === current ? 'true' : 'false');
      b.tabIndex = k === current ? 0 : -1;
      b.addEventListener('click', function () { select(k, true); });
      b.addEventListener('keydown', function (e) {
        var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        select(keys[(i + dir + keys.length) % keys.length], true);
      });
      wrap.appendChild(b);
    });
  }

  function renderItems() {
    var grid = document.getElementById('menu-items');
    var note = document.getElementById('menu-note');
    if (!grid) return;
    note.textContent = MENU[current].note;
    grid.innerHTML = '';
    MENU[current].items.forEach(function (m) {
      var item = el('div', 'menu-item');
      var head = el('div', 'menu-item-head');
      head.appendChild(el('h3', null, m[0]));
      head.appendChild(el('span', 'menu-item-price', m[2]));
      item.appendChild(head);
      item.appendChild(el('p', null, m[1]));
      grid.appendChild(item);
    });
  }

  function select(k, focus) {
    current = k;
    renderTabs();
    renderItems();
    if (focus) {
      var active = document.querySelector('#menu-tabs [aria-selected="true"]');
      if (active) active.focus();
    }
  }

  /* Hours + open/closed status */
  function renderHours() {
    var now = new Date();
    var d = now.getDay();
    var hr = now.getHours() + now.getMinutes() / 60;
    var body = document.getElementById('hours-body');
    if (body) {
      body.innerHTML = '';
      [1, 2, 3, 4, 5, 6, 0].forEach(function (i) {
        var tr = el('tr', i === d ? 'today' : '');
        var th = el('th', null, HOURS[i][0] + (i === d ? ' (today)' : ''));
        th.scope = 'row';
        tr.appendChild(th);
        tr.appendChild(el('td', null, HOURS[i][1] === null ? 'Closed' : fmt(HOURS[i][1]) + ' – ' + fmt(HOURS[i][2])));
        body.appendChild(tr);
      });
    }

    var t = HOURS[d];
    var status;
    if (t[1] !== null && hr >= t[1] && hr < t[2]) status = 'Open now · until ' + fmt(t[2]);
    else if (t[1] !== null && hr < t[1]) status = 'Opens today at ' + fmt(t[1]);
    else {
      var n = (d + 1) % 7;
      while (HOURS[n][1] === null) n = (n + 1) % 7;
      status = 'Closed now · opens ' + HOURS[n][0] + ' at ' + fmt(HOURS[n][1]);
    }
    var s = document.getElementById('status-line');
    if (s) s.textContent = status;

    var y = document.getElementById('year');
    if (y) y.textContent = now.getFullYear();
  }

  /* Reviews */
  function renderReviews() {
    var data = window.INKA_REVIEWS;
    if (!data) return;
    var stats = document.getElementById('review-stats');
    if (stats && data.summary) stats.textContent = data.summary;
    var root = document.getElementById('testimonial-marquee');
    if (root && window.TestimonialMarquee) {
      window.TestimonialMarquee.mount(root, data.items, {
        variant: root.getAttribute('data-variant') || 'default',
        speed: Number(root.getAttribute('data-speed')) || 30
      });
    }
  }

  renderChicken();
  select(current, false);
  renderHours();
  renderReviews();
  setInterval(renderHours, 60 * 1000);
})();
