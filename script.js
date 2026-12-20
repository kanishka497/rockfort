'use strict';

/* ===== DATA (replace image filenames here to use real photos) ===== */
const OWNER_WHATSAPP = '919384787585';

const SERVICES = [
  { id: 'pandhal',  name: 'Pandhal & Decoration',  img: 'images/service-pandhal.jpeg',  desc: 'Traditional pandhals, flower arches, stage and mandap decoration for weddings and functions.' },
  { id: 'catering', name: 'Catering Services',     img: 'images/service-catering.jpeg', desc: 'Fresh South Indian vegetarian and non-vegetarian menus, served hot on banana leaf or buffet.' },
  { id: 'event',    name: 'Event Management',      img: 'images/service-event.jpeg',    desc: 'One team to plan the schedule, vendors, seating and guest care from start to finish.' },
  { id: 'icecream', name: 'Ice Cream & Snacks',    img: 'images/service-icecream.jpeg', desc: 'Ice cream counters, evening snacks, sweets and tea or coffee for your guests.' },
  { id: 'grocery',  name: 'Grocery & Vegetables',  img: 'images/service-grocery.jpeg',  desc: 'Bulk grocery and fresh vegetable supply for functions, delivered on time.' },
  { id: 'banana',   name: 'Banana Leaves & Trees', img: 'images/service-banana.jpeg',   desc: 'Banana leaves for serving, and banana trees for traditional entrance decoration.' },
  { id: 'dj',       name: 'DJ & Makeup',           img: 'images/service-dj.jpeg',       desc: 'Sound and DJ setup, plus bridal and party makeup by trained artists.' }
];

const PORTFOLIO = [
  { title: 'Wedding Decoration',  img: 'images/portfolio-wedding.jpeg',   desc: 'Jasmine, marigold and brass-lamp mandap for a Trichy wedding.' },
  { title: 'Reception Evening',   img: 'images/portfolio-reception.jpeg', desc: 'Warm lighting, stage backdrop and seating for 500 guests.' },
  { title: 'Banana-Leaf Feast',   img: 'images/portfolio-catering.jpeg',  desc: 'A full traditional sapadu served in organised rows.' },
  { title: 'Birthday Function',   img: 'images/portfolio-birthday.jpeg',  desc: 'Colourful theme decoration with cake table and snacks.' },
  { title: 'Stage Decoration',    img: 'images/portfolio-stage.jpeg',     desc: 'Floral stage with gold drapes and traditional kolam details.' },
  { title: 'Traditional Function', img: 'images/portfolio-traditional.jpeg', desc: 'Puberty and housewarming functions in classic temple style.' }
];

/* ===== HELPERS ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ===== MOBILE MENU ===== */
const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
$$('#navLinks a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

/* Highlight the nav link of the section in view */
const sections = $$('main section');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      $$('#navLinks a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

/* ===== HERO SLIDER ===== */
(function slider() {
  const slides = $$('.slide'), dotsBox = $('#dots');
  let i = 0, timer;
  slides.forEach((_, n) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
    b.addEventListener('click', () => { go(n); restart(); });
    dotsBox.appendChild(b);
  });
  const dots = $$('button', dotsBox);
  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('active', k === i));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(i + 1), 4000); }
  $('#prev').addEventListener('click', () => { go(i - 1); restart(); });
  $('#next').addEventListener('click', () => { go(i + 1); restart(); });
  go(0); restart();
})();

/* ===== PORTFOLIO ===== */
$('#portfolioGrid').innerHTML = PORTFOLIO.map(p => `
  <article class="card reveal">
    <div class="imgbox"><img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy" onerror="this.remove()"></div>
    <div class="card-body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p></div>
  </article>`).join('');

/* ===== SERVICES ===== */
$('#serviceGrid').innerHTML = SERVICES.map(s => `
  <article class="card reveal" data-id="${s.id}">
    <div class="imgbox"><img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy" onerror="this.remove()"></div>
    <div class="card-body"><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
      <button type="button" class="btn" data-book="${s.id}">Book Service</button></div>
  </article>`).join('');
  
const filter = $('#serviceFilter');
filter.innerHTML = '<option value="all">All services</option>' + SERVICES.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
filter.addEventListener('change', () => {
  $$('#serviceGrid .card').forEach(c => c.classList.toggle('hide', filter.value !== 'all' && c.dataset.id !== filter.value));
});

/* ===== BOOKING CHECKBOXES ===== */
$('#serviceChecks').innerHTML = SERVICES.map(s => `
  <label class="check"><input type="checkbox" name="service" value="${esc(s.name)}" data-id="${s.id}"> ${esc(s.name)}</label>`).join('');

/* Service card -> Booking with that service ticked */
$('#serviceGrid').addEventListener('click', e => {
  const btn = e.target.closest('[data-book]');
  if (!btn) return;
  const box = $(`#serviceChecks input[data-id="${btn.dataset.book}"]`);
  box.checked = true;
  $('#booking').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('#name').focus({ preventScroll: true }), 700);
});

/* Block past dates */
const dateInput = $('#eventDate');
const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().split('T')[0];

/* ===== BOOKING VALIDATION + WHATSAPP ===== */
const form = $('#bookingForm'), alertBox = $('#formAlert');
form.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $('#' + id).value.trim();
  const services = $$('input[name="service"]:checked').map(c => c.value);
  const mobile = v('mobile').replace(/[\s-]/g, '').replace(/^(\+?91)/, '');
  const problems = [];
  const mark = (id, bad) => { $('#' + id).classList.toggle('invalid', bad); if (bad) problems.push(id); };

  mark('name', v('name').length < 2);
  mark('mobile', !/^[6-9]\d{9}$/.test(mobile));
  mark('eventType', !v('eventType'));
  mark('eventDate', !v('eventDate') || v('eventDate') < dateInput.min);
  mark('location', v('location').length < 2);
  mark('guests', !(parseInt(v('guests'), 10) > 0));
  const noService = services.length === 0;

  if (problems.length || noService) {
    alertBox.hidden = false;
    alertBox.textContent = noService && !problems.length
      ? 'Please choose at least one service so we know how to help.'
      : 'Please complete the highlighted fields. Mobile number must be 10 digits and the event date cannot be in the past.' + (noService ? ' Also choose at least one service.' : '');
    (problems.length ? $('#' + problems[0]) : $('#serviceChecks input')).focus();
    return;
  }
  alertBox.hidden = true;

  const dateText = new Date(v('eventDate') + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const msg = [
    "*New Booking Enquiry - Rockfort's Catering & Event Management*",
    '',
    `*Name:* ${v('name')}`,
    `*Mobile:* ${mobile}`,
    `*Event Type:* ${v('eventType')}`,
    `*Event Date:* ${dateText}`,
    `*Location:* ${v('location')}`,
    `*Expected Guests:* ${v('guests')}`,
    '',
    '*Services Required:*',
    ...services.map((s, n) => `${n + 1}. ${s}`),
    '',
    `*Additional Requirements:* ${v('notes') || 'None'}`,
    '',
    'Please contact me to confirm availability and pricing. Thank you.'
  ].join('\n');

  const url = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const win = window.open(url, '_blank', 'noopener');
  if (!win) window.location.href = url; // popup blocked: open in same tab
});

/* Clear red highlight as people fix fields */
$$('#bookingForm input, #bookingForm select').forEach(el => el.addEventListener('input', () => el.classList.remove('invalid')));

/* ===== SCROLL REVEAL FOR GALLERY AND SERVICE CARDS ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

$('#year').textContent = new Date().getFullYear();
