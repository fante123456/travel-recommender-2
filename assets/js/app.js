// Basic interactivity + rendering
(function(){
  const navLinks = document.querySelectorAll('.nav a');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mark active link
  const path = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    const file = a.getAttribute('href');
    if (file === path) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  // Contact form submit handler
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('form-status');
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !email || !message) {
        status.textContent = 'Please fill out all fields.';
        return;
      }
      if (!validEmail) {
        status.textContent = 'Please enter a valid email address.';
        return;
      }
      status.textContent = 'Thanks! Your message has been received.';
      form.reset();
    });
  }

  // Home page interactivity (buttons + select)
  const beachesBtn = document.getElementById('btn-beaches');
  const templesBtn = document.getElementById('btn-temples');
  const countryBtn = document.getElementById('btn-country');
  const countrySelect = document.getElementById('select-country');
  const results = document.getElementById('results');

  // Data sets (two images each)
  const data = {
    beaches: [
      {
        title: "Anse Source d'Argent — Seychelles",
        img: 'assets/img/beach1.svg',
        desc: 'Soft pink sand, granite boulders, and calm turquoise waters.'
      },
      {
        title: 'Railay Beach — Thailand',
        img: 'assets/img/beach2.svg',
        desc: 'Dramatic limestone cliffs and clear water ideal for swimming.'
      }
    ],
    temples: [
      {
        title: 'Angkor Wat — Cambodia',
        img: 'assets/img/temple1.svg',
        desc: 'World-famous Khmer temple complex surrounded by jungle.'
      },
      {
        title: 'Kiyomizu-dera — Japan',
        img: 'assets/img/temple2.svg',
        desc: 'Historic hillside temple overlooking Kyoto.'
      }
    ],
    countries: {
      'Japan': [
        { title: 'Kyoto', img: 'assets/img/japan1.svg', desc: 'Shrines, gardens, and traditional streets.' },
        { title: 'Okinawa', img: 'assets/img/japan2.svg', desc: 'Warm beaches and island culture.' }
      ],
      'France': [
        { title: 'Mont Saint‑Michel', img: 'assets/img/france1.svg', desc: 'Iconic abbey on a tidal island in Normandy.' },
        { title: 'Nice', img: 'assets/img/france2.svg', desc: 'Mediterranean city with the famous Promenade des Anglais.' }
      ],
      'India': [
        { title: 'Taj Mahal — Agra', img: 'assets/img/india1.svg', desc: 'Marble mausoleum and symbol of love.' },
        { title: 'Goa', img: 'assets/img/india2.svg', desc: 'Golden beaches and relaxed atmosphere.' }
      ]
    }
  };

  function renderCards(items){
    if (!results) return;
    results.innerHTML = items.map(item => `
      <article class="card">
        <img loading="lazy" src="${item.img}" alt="${item.title}">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `).join('');
  }

  if (beachesBtn) beachesBtn.addEventListener('click', () => renderCards(data.beaches));
  if (templesBtn) templesBtn.addEventListener('click', () => renderCards(data.temples));
  if (countryBtn) countryBtn.addEventListener('click', () => {
    const c = countrySelect.value;
    renderCards(data.countries[c] || []);
  });

  // Optional: show a default set on load
  if (results && beachesBtn) {
    renderCards(data.beaches);
  }
})();
