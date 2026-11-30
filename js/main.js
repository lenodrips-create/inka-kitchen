/* Inka Kitchen — page logic (menu tabs, live hours, chicken list) */
(function () {
  'use strict';

  // Descriptions and prices from the Inka Kitchen Toast online ordering menu.
  var MENU = {
    mains: { label: 'Main dishes', items: [
      ['Saltado', 'Your choice of protein sautéed with onions, tomatoes, and french fries. Served with white rice', 'Choose protein'],
      ['Arroz Chaufa', 'The Peruvian version of fried rice sautéed with soy sauce, scrambled eggs, spring onions, and red peppers', 'Choose protein'],
      ['Ají de Gallina', 'Pulled chicken simmered in a creamy yellow sauce made from Peruvian yellow peppers. Served with white rice', '$15'],
      ['Lomo a lo Pobre', 'Tender steak sautéed with onions and tomatoes. Served over fries, topped with fried egg, with a side of white rice and sweet plantains', '$20'],
      ['Bistec a lo Pobre', 'Steak on the grill served with plantains, french fries, white rice, topped with a fried egg', '$16'],
      ['Tacu Tacu Saltado', 'Fried rice and bean pancake served with lomo saltado (tender steak sautéed with onions, tomatoes, and cilantro)', '$19'],
      ['Arroz con Mariscos', 'Seafood rice, shrimp, squid, mussels, and clams, seasoned with Peruvian peppers, and red cooking wine', '$20'],
      ['Tallarín Verde', 'Spaghetti topped with sauce made of fresh spinach, basil, and cheese', 'Choose protein'],
      ['Churrasco Asadas', 'Grilled skirt steak served with our house salad and choice of two sides', '$15'],
      ['Tilapia Frita', 'Fried whole tilapia served with fried green plantains and a house salad', '$18']
    ]},
    mofongo: { label: 'Mofongos', items: [
      ['Mofongo Pollo a la Parrilla', 'Grilled Chicken Breast', '$12'],
      ['Mofongo Churrasco Asadas', 'Grilled Skirt Steak', '$16'],
      ['Mofongo Camarones Guisados', 'Stewed Shrimp', '$16'],
      ['Mofongo Chuletas', 'Pork Chops', '$16'],
      ['Mofongo El Domi', 'Fried eggs, salami, longaniza, and fried cheese', '$15'],
      ['Mofongo Pernil', 'Pulled Pork', '$15'],
      ['Mofongo Tilapia con Camarones', 'Whole fried tilapia topped with stewed shrimp', '$19'],
      ['Mofongo Pollo Frito', 'Fried Chicken', '$12']
    ]},
    starters: { label: 'Appetizers', items: [
      ['Ceviche de Pescado', 'Fresh fish marinated in fresh lime juice mixed with special spices. Served with fried yucca and Peruvian corn', '$16'],
      ['Ceviche Mixto', 'Fresh fish and shrimp marinated in fresh lime juice, mixed with special spices. Served with fried yucca and Peruvian corn', '$17'],
      ['Papa a la Huancaína', 'Thick slices of steamed potatoes topped with huancaina sauce made with white and feta cheese and Peruvian peppers, garnished with eggs and black olives', '$11'],
      ['Papa Rellena', 'Mashed potato dough stuffed with diced beef, olives, raisins, and cooked eggs, then deep fried until perfectly golden. Served with salsa criolla', '$6'],
      ['Canoas', '2 Whole fried sweet plantains filled with ground beef, mozzarella cheese, sour cream, green and red onions', '$12'],
      ['Chicharrones de Calamari', 'Fried calamari served with fried yucca and salsa criolla (Peruvian onion salad)', '$15'],
      ['Yuca Frita con Chicharrones', 'Fried yucca mixed with fried pork', '$10'],
      ['Wings', 'Your choice of House Sauce (marinated with Peruvian red peppers), Sweet BBQ, Garlic Parmesan, or Mango Habanero', 'from $15']
    ]},
    sandwiches: { label: 'Sandwiches', items: [
      ['Lomo Saltado Sandwich', 'Tender steak sautéed with onions, tomatoes, and lettuce', '$15'],
      ['Cubano', 'Pulled pork, swiss cheese, ham, pickles, and mustard. Served with french fries', '$15'],
      ['El Perucho', 'Grilled chicken sandwich topped with salsa criolla and fried sweet potatoes', '$12'],
      ['Sandwich de Chicharrón', 'Fresh pork topped with salsa criolla, lettuce, and fried sweet potatoes', '$12'],
      ['Hamburger a lo Pobre', '100% beef burger topped with sweet plantains, fried egg, lettuce, tomatoes, and mayo-ketchup', '$13'],
      ['Pollo Saltado Sandwich', 'Tender chicken sautéed with onions, tomatoes, and lettuce', '$13']
    ]},
    drinks: { label: 'Drinks & dessert', items: [
      ['Chicha Morada', 'Made from Peruvian purple corn, fruit juice, cloves, and cinnamon', '$3'],
      ['Inca Kola', '12oz', '$2'],
      ['Chinola', 'Passion fruit juice', '$3'],
      ['Morir Soñando', 'Milk, sugar, vanilla, splash of fresh lime juice. Served over ice', '$5'],
      ['Tamarindo', 'Tamarind', '$3'],
      ['Tres Leches Cake', 'Delicious cake made with three different milks', '$8'],
      ['Flan', 'Crème caramel cake with a layer of soft caramel on top', '$6.50'],
      ['Choco Flan', 'Chocolate cake topped with flan (crème caramel cake)', '$7']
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
    if (!grid) return;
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
    var root = document.getElementById('testimonial-marquee');
    if (root && window.TestimonialMarquee) {
      window.TestimonialMarquee.mount(root, data.items, {
        variant: root.getAttribute('data-variant') || 'default',
        speed: Number(root.getAttribute('data-speed')) || 30
      });
    }
  }

  [renderChicken, function () { select(current, false); }, renderHours, renderReviews].forEach(function (fn) {
    try { fn(); } catch (e) { console.error(e); }
  });
  setInterval(renderHours, 60 * 1000);
})();
