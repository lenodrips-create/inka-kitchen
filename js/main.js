/* Inka Kitchen — page logic (menu tabs, live hours, chicken list) */
(function () {
  'use strict';

  // Full menu — descriptions and prices from the Inka Kitchen Toast online ordering menu.
  var MENU = {
    starters: { label: 'Appetizers', items: [
      ['Canoas', '2 Whole fried sweet plantains filled with ground beef, mozzarella cheese, sour cream, green and red onions', '$12'],
      ['Causa Ceviche', 'Peruvian mashed potatoes stuffed with avocado, topped with fresh tilapia fish marinated in fresh lime and red onions', '$16'],
      ['Ceviche de Pescado', 'Fresh fish marinated in fresh lime juice mixed with special spices. Served with fried yucca and Peruvian corn', '$16'],
      ['Ceviche Mixto', 'Fresh fish and shrimp marinated in fresh lime juice, mixed with special spices. Served with fried yucca and Peruvian corn', '$17'],
      ['Chicharrones de Calamari', 'Fried calamari served with fried yucca and salsa criolla (Peruvian onion salad)', '$15'],
      ['Copas', '4 fried green plantain cups filled with your choice of protein', 'Choose protein'],
      ['Crazy Salchipapas', 'Thinly sliced pan-fried all beef hotdogs mixed together with french fries', '$11'],
      ['El Dominicano', 'Fried tostones (green plantains), eggs, Dominican sausage, salami, and Spanish cheese', '$13'],
      ['Loaded Plantain Chips', 'Fried plantain chips mixed with your choice of meat, queso, sour cream, queso fresco, bacon, green and red onions', 'Choose meat'],
      ['Nachos', 'Fried tortilla chips mixed with your choice of meat, queso, sour cream, queso fresco, bacon, green and red onions', 'Choose meat'],
      ['Papa a la Huancaína', 'Thick slices of steamed potatoes topped with huancaina sauce made with white and feta cheese and Peruvian peppers, garnished with eggs and black olives', '$11'],
      ['Papa Rellena', 'Mashed potato dough stuffed with diced beef, olives, raisins, and cooked eggs, then deep fried until perfectly golden. Served with salsa criolla', '$6'],
      ['Pastelitos', 'Deep-fried pastries filled with your choice of meat/cheese', 'Choose filling'],
      ['Salchipapas', 'Thinly sliced pan-fried all beef hotdogs mixed together with french fries', '$8'],
      ['Shrimp Gambas', 'Sizzling shrimp al ajillo (garlic sauce) served with garlic bread', '$15'],
      ['Tostada de Camarones', 'Crisp corn tortilla topped with fresh guacamole, lettuce, pico de gallo, shrimp, and parmesan cheese', '$7.50'],
      ['Tostada de Carne Molida', 'Crisp corn tortilla topped with ground beef, cabbage salad, diced onions, and parmesan cheese', '$6'],
      ['Wings', 'Your choice of House Sauce (marinated with Peruvian red peppers), Sweet BBQ, Garlic Parmesan, or Mango Habanero', 'from $15'],
      ['Yuca Frita con Chicharrones', 'Fried yucca mixed with fried pork', '$10'],
      ['Yuca Rellenas', 'Stuffed yuca, pork and beef mix', '$6']
    ]},
    salads: { label: 'Soups & salads', items: [
      ['Caesar Salad', 'Fresh cut romaine lettuce mixed with croutons, dressed with parmesan cheese, cucumbers, and house dressing', '$7.50'],
      ['Grilled Chicken Caesar Salad', '', '$13'],
      ['Churrasco de Pollo Salad', 'Grilled chicken, Romaine lettuce mixed with cucumbers, avocado, and pico de gallo', '$12'],
      ['Grilled Chicken Salad', 'Grilled chicken, fresh cut romaine mixed with tomatoes, red onions, avocado, black olives, cucumbers, and red peppers', '$13'],
      ['Large House Salad', 'Fresh cut romaine lettuce with tomatoes, red onions, and cucumbers', '$5.50'],
      ['Salmon Salad', 'Grilled salmon and romaine lettuce mixed with cucumbers, tomatoes, black olives, feta cheese, and avocados', '$17'],
      ['Tuna Salad', 'Fresh greens with tomato wedges, boiled eggs, red onions, cucumbers, and black olives', '$9.50']
    ]},
    sandwiches: { label: 'Sandwiches', items: [
      ['Cubano', 'Pulled pork, swiss cheese, ham, pickles, and mustard. Served with french fries', '$15'],
      ['El Perucho', 'Grilled chicken sandwich topped with salsa criolla and fried sweet potatoes', '$12'],
      ['Gold Chicken Sandwich', '', '$12'],
      ['Hamburger a lo Pobre', '100% beef burger topped with sweet plantains, fried egg, lettuce, tomatoes, and mayo-ketchup', '$13'],
      ['Lomo Saltado Sandwich', 'Tender steak sautéed with onions, tomatoes, and lettuce', '$15'],
      ['Pollo Saltado Sandwich', 'Tender chicken sautéed with onions, tomatoes, and lettuce', '$13'],
      ['Sandwich de Chicharrón', 'Fresh pork topped with salsa criolla, lettuce, and fried sweet potatoes', '$12'],
      ['Torta', 'Breaded fried chicken or beef, avocado, queso fresco, chipotle sauce, lettuce, tomatoes, and onion', 'Chicken or beef']
    ]},
    drinks: { label: 'Drinks', items: [
      ['Chicha Morada', 'Made from Peruvian purple corn, fruit juice, cloves, and cinnamon', '$3'],
      ['Chinola', 'Passion fruit juice', '$3'],
      ['Morir Soñando', 'Milk, sugar, vanilla, splash of fresh lime juice. Served over ice', '$5'],
      ['Piña Colada', '', '$6'],
      ['Tamarindo', 'Tamarind', '$3'],
      ['Inca Kola', '12oz', '$2'],
      ['Malta', 'Malt beverage', '$2.25'],
      ['Apple Juice', '', '$2'],
      ['Fountain Drink', 'Coke, Diet Coke, Coke Zero, Sprite, Orange Fanta, Root Beer, Hi-C Fruit Punch, Sweet Tea, Unsweet Tea, Minute Maid Lemonade', '$2.99'],
      ['2 Liter Soda', '', '$3.50'],
      ['Coffee', 'Black or with milk', '$2'],
      ['Hot Tea', '', '$1']
    ]},
    kids: { label: 'Kids menu', items: [
      ['Cheese Quesadilla', 'Flour tortilla filled with mozzarella cheese', '$7'],
      ['Cheeseburger', 'Served with fries', '$7'],
      ['Chicharrones de Pollo', 'Peruvian style fried chicken strips, served with fries', '$7'],
      ['Fried Tilapia', 'Fried fish strips, served with fries', '$8'],
      ['Salchipapas', 'French fries mixed with beef hotdogs', '$6']
    ]},
    mofongo: { label: 'Mofongos', items: [
      ['Mofongo Camarones Guisados', 'Stewed Shrimp', '$16'],
      ['Mofongo Chuletas', 'Pork Chops', '$16'],
      ['Mofongo Churrasco Asadas', 'Grilled Skirt Steak', '$16'],
      ['Mofongo El Domi', 'Fried eggs, salami, longaniza, and fried cheese', '$15'],
      ['Mofongo Lomo Saltado', '', '$17'],
      ['Mofongo Pernil', 'Pulled Pork', '$15'],
      ['Mofongo Pollo a la Parrilla', 'Grilled Chicken Breast', '$12'],
      ['Mofongo Pollo Frito', 'Fried Chicken', '$12'],
      ['Mofongo Pollo Saltado', '', '$15'],
      ['Mofongo Tilapia con Camarones', 'Whole fried tilapia topped with stewed shrimp', '$19']
    ]},
    mains: { label: 'Main dishes', items: [
      ['Ají de Gallina', 'Pulled chicken simmered in a creamy yellow sauce made from Peruvian yellow peppers. Served with white rice', '$15'],
      ['Ají de Mariscos', 'Seafood mixed with Peruvian hot pepper sauce. Served with white rice', '$19'],
      ['Arroz Chaufa', 'The Peruvian version of fried rice sautéed with soy sauce, scrambled eggs, spring onions, and red peppers', 'Choose protein'],
      ['Arroz con Mariscos', 'Seafood rice, shrimp, squid, mussels, and clams, seasoned with Peruvian peppers, and red cooking wine', '$20'],
      ['Bistec a lo Pobre', 'Steak on the grill served with plantains, french fries, white rice, topped with a fried egg', '$16'],
      ['Bistec Encebollado', 'Tender steak seasoned and sautéed with red onions, red peppers, and tomatoes. Served with white rice and black beans', '$15'],
      ['Burrito Bowls', 'Fried flour tortilla with white rice, black or pinto beans, pico de gallo, lettuce, cheese, sour cream, and avocado', 'Choose protein'],
      ['Burritos', 'Wrapped flour tortilla mixed with white rice, black or pinto beans, pico de gallo, lettuce, cheese, sour cream, and avocado. Served with your choice of protein', 'Choose protein'],
      ['Camarones Guisados', 'Stewed shrimp served with white rice, house salad, and tostones (fried green plantains)', '$16'],
      ['Chicken Marsala', 'Grilled chicken and mushrooms in a rich marsala wine sauce. Served with white rice and house salad', '$13'],
      ['Chuletas de Cerdo', 'Fresh pork chops marinated with our house seasonings. Served with choice of two sides', '$16'],
      ['Churrasco Asadas', 'Grilled skirt steak served with our house salad and choice of two sides', '$15'],
      ['Churrasco de Pollo', 'Tender chicken breast marinated then topped with pico de gallo. Served with choice of two sides', '$14'],
      ['Enchiladas Verdes', 'Chicken with tomatillo sauce and cheese. Served with white rice and pinto beans', '$13'],
      ['Fajitas', 'Stir-fried bell peppers, onions, and tomatoes. Served with a side of white rice, pinto beans, salad, avocado, and corn tortillas', 'Choose protein'],
      ['Fettuccine a la Huancaína con Lomo Saltado', 'Beef sautéed with onions and tomatoes. Served with pasta tossed in huancaina sauce (white cheese, feta cheese, Peruvian peppers)', '$19'],
      ['Fettuccine a la Huancaína', 'Pasta tossed in huancaina sauce (slightly spicy Peruvian pepper/cheese sauce). Served with your choice of protein', 'Choose protein'],
      ['Lomo a lo Pobre', 'Tender steak sautéed with onions and tomatoes. Served over fries, topped with fried egg, with a side of white rice and sweet plantains', '$20'],
      ['Masitas de Puerco', 'Fried pork served with white rice and black beans', '$14'],
      ['Milanesa', 'Homemade breaded fried chicken breast. Served with fries and house salad', '$13'],
      ['Pernil', 'Pulled pork served with white rice, black beans, and tostones (fried green plantains)', '$15'],
      ['Quesadillas', 'Flour tortilla filled with mozzarella cheese and your choice of protein', 'Choose protein'],
      ['Saltado', 'Your choice of protein sautéed with onions, tomatoes, and french fries. Served with white rice', 'Choose protein'],
      ['Tacos', 'Three soft corn tortillas topped with diced onions, and cilantro', '$11'],
      ['Tacos de Birria', 'Three corn tortillas filled with stewed beef', '$11'],
      ['Tacos Dorados', 'Three rolled fried tacos with chicken, cheese, sour cream, lettuce, and pico de gallo. Served with white rice and pinto beans', '$13'],
      ['Tacu Tacu Saltado', 'Fried rice and bean pancake served with lomo saltado (tender steak sautéed with onions, tomatoes, and cilantro)', '$19'],
      ['Tallarín Saltado', 'Spaghetti and your choice of protein with red onions, tomatoes, red peppers, and herbs', 'Choose protein'],
      ['Tallarín Verde', 'Spaghetti topped with sauce made of fresh spinach, basil, and cheese', 'Choose protein'],
      ['Tilapia Frita', 'Fried whole tilapia served with fried green plantains and a house salad', '$18']
    ]},
    chicken: { label: 'Rotisserie chicken', items: [
      ['1/4 Chicken', 'With 2 medium sides', '$12'],
      ['1/2 Chicken', 'With 2 medium sides', '$15'],
      ['1 Whole Chicken', 'No sides', '$17'],
      ['1 Whole Chicken + 2 Large Sides', '2 Large sides', '$26'],
      ['1 Whole Chicken + 3 Large Sides', '3 Large sides and 2 liter soda', '$29'],
      ['Family Special', '2 chickens, 5 large sides and 2 liter soda', '$56']
    ]},
    sides: { label: 'Sides', items: [
      ['French Fries', '', 'from $5'],
      ['White Rice', '', 'from $5'],
      ['Fried Plantains', '', 'from $5'],
      ['Vegetables', '', 'from $5'],
      ['Tortillas', '', 'from $5'],
      ['Fried Yuca', '', ''],
      ['Black Beans', '', 'from $5'],
      ['Pinto Beans', '', 'from $5'],
      ['Arroz Chaufa', 'Fried rice', 'from $5'],
      ['Tostones', 'Fried green plantains', 'from $5'],
      ['Salad', '', 'from $5']
    ]},
    desserts: { label: 'Desserts', items: [
      ['Choco Flan', 'Chocolate cake topped with flan (crème caramel cake)', '$7'],
      ['Flan', 'Crème caramel cake with a layer of soft caramel on top', '$6.50'],
      ['Tres Leches Cake', 'Delicious cake made with three different milks', '$8'],
      ['Blueberry Cheesecake', '', '$5.50']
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
  var current = 'starters';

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
      if (m[1]) item.appendChild(el('p', null, m[1]));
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
