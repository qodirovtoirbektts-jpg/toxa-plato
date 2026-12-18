// days: haftaning qaysi kunlari (0 — yakshanba), hours: boʻsh soatlar
const mentors = [
  { id: 1, name: 'Nodira Karimova', role: 'Senior frontend dasturchi, fintech kompaniya', years: 7, tags: ['frontend'], skills: ['React', 'TypeScript', 'Portfolio koʻrib chiqish'], price: 250000, days: [1, 3, 6], hours: ['19:00', '20:00', '21:00'], talks: 86, color: '#ffd8a8' },
  { id: 2, name: 'Bekzod Mahmudov', role: 'Backend jamoa rahbari, logistika', years: 9, tags: ['backend', 'rahbar'], skills: ['Python', 'PostgreSQL', 'System design'], price: 350000, days: [2, 4], hours: ['20:00', '21:00'], talks: 112, color: '#c3e6cb' },
  { id: 3, name: 'Sardor Yoʻldoshev', role: 'Mobil dasturchi, yetkazib berish xizmati', years: 5, tags: ['mobile'], skills: ['Flutter', 'Kotlin', 'Play Marketʼga chiqarish'], price: 200000, days: [6, 0], hours: ['10:00', '11:00', '15:00', '16:00'], talks: 41, color: '#bfd7ff' },
  { id: 4, name: 'Sevinch Olimova', role: 'Mahsulot dizayneri, bank ilovasi', years: 6, tags: ['dizayn'], skills: ['Figma', 'UX tadqiqot', 'Dizayn portfolio'], price: 250000, days: [1, 2, 4], hours: ['18:30', '19:30'], talks: 64, color: '#f3c4e0' },
  { id: 5, name: 'Rustam Aliyev', role: 'CTO, 40 kishilik IT kompaniya', years: 14, tags: ['rahbar', 'backend'], skills: ['Jamoa qurish', 'Ishga olish', 'Arxitektura'], price: 500000, days: [6], hours: ['09:00', '10:00'], talks: 37, color: '#e0d4ff' },
  { id: 6, name: 'Malika Tursunova', role: 'Frontend dasturchi, onlayn doʻkon', years: 4, tags: ['frontend'], skills: ['Vue', 'JavaScript', 'Birinchi ishga tayyorlanish'], price: 150000, days: [0, 3, 5], hours: ['20:00', '21:00'], talks: 29, color: '#ffe8a3' }
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const som = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' soʻm';
const wd = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Juma', 'Shan'];
const wdFull = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];
const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
const initials = (n) => n.split(' ').map((p) => p[0]).join('');

// Keyingi 14 kun ichidagi mentor ishlaydigan sanalar (bugun hisobga olinmaydi)
function freeDays(m) {
  const out = [];
  const d = new Date();
  for (let i = 1; i <= 14; i += 1) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    if (m.days.includes(x.getDay())) out.push(x);
  }
  return out;
}
// Ayrim soatlar «band» — har kuni bir xil chiqishi uchun sana va soatdan hisoblanadi
const taken = (m, date, h) => (date.getDate() * 7 + m.id * 3 + parseInt(h, 10)) % 4 === 0;

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

function renderMentors(filter) {
  $('#mentors').innerHTML = mentors.filter((m) => !filter || m.tags.includes(filter)).map((m) => {
    const next = freeDays(m)[0];
    return `
    <article class="mentor">
      <div class="m-top">
        <span class="m-av" style="background:${m.color}">${initials(m.name)}</span>
        <div>
          <h3>${m.name}</h3>
          <p class="muted small">${m.role}</p>
        </div>
      </div>
      <ul class="skills">${m.skills.map((s) => `<li>${s}</li>`).join('')}</ul>
      <p class="m-stats"><span><i class="fa-solid fa-briefcase"></i> ${m.years} yil tajriba</span><span><i class="fa-regular fa-comments"></i> ${m.talks} ta suhbat</span></p>
      <div class="m-foot">
        <div><b>${som(m.price)}</b><small>45 daqiqa · eng yaqini ${next.getDate()}-${months[next.getMonth()]}, ${wdFull[next.getDay()]}</small></div>
        <button class="btn btn-main btn-sm" data-book="${m.id}">Vaqt tanlash</button>
      </div>
    </article>`;
  }).join('');
}

let current = null;
let chosenDay = null;
let chosenHour = null;

function renderDays() {
  const days = freeDays(current);
  if (!chosenDay) chosenDay = days[0];
  $('#days').innerHTML = days.map((d) => `<button class="${d.getTime() === chosenDay.getTime() ? 'on' : ''}" data-day="${d.getTime()}"><small>${wd[d.getDay()]}</small>${d.getDate()}</button>`).join('');
  $('#slots').innerHTML = current.hours.map((h) => {
    const busy = taken(current, chosenDay, h);
    return `<button ${busy ? 'disabled' : ''} class="${h === chosenHour ? 'on' : ''}" data-hour="${h}">${h}${busy ? ' · band' : ''}</button>`;
  }).join('');
  $('#bookBtn').textContent = chosenHour ? `Band qilish — ${chosenDay.getDate()}-${months[chosenDay.getMonth()]}, ${chosenHour}` : 'Avval vaqtni tanlang';
}

function openBook(id) {
  current = mentors.find((m) => m.id === id);
  chosenDay = null;
  chosenHour = null;
  $('#bookTitle').textContent = current.name;
  $('#bookSub').textContent = `${current.role} · ${som(current.price)}, 45 daqiqa · Toshkent vaqti`;
  $('#bookForm').reset();
  $('#bookForm .form-error').textContent = '';
  renderDays();
  const modal = $('#book');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}
function closeBook() {
  $('#book').classList.remove('open');
  $('#book').setAttribute('aria-hidden', 'true');
}

document.addEventListener('DOMContentLoaded', () => {
  renderMentors('');
  $('#chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('#chips button').forEach((x) => x.classList.toggle('on', x === b));
    renderMentors(b.dataset.f);
  });
  $('#mentors').addEventListener('click', (e) => {
    const b = e.target.closest('[data-book]');
    if (b) openBook(Number(b.dataset.book));
  });

  $('#days').addEventListener('click', (e) => {
    const b = e.target.closest('[data-day]');
    if (!b) return;
    chosenDay = new Date(Number(b.dataset.day));
    chosenHour = null;
    renderDays();
  });
  $('#slots').addEventListener('click', (e) => {
    const b = e.target.closest('[data-hour]');
    if (!b || b.disabled) return;
    chosenHour = b.dataset.hour;
    renderDays();
  });

  $('#book').addEventListener('click', (e) => { if (e.target.id === 'book' || e.target.closest('[data-close]')) closeBook(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBook(); });

  $('#bookForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const err = f.querySelector('.form-error');
    const digits = f.elements.phone.value.replace(/\D/g, '');
    if (!chosenHour) { err.textContent = 'Suhbat vaqtini tanlang.'; return; }
    if (f.elements.topic.value.trim().length < 10) { err.textContent = 'Savolingizni bir-ikki gap bilan yozing — mentor oldindan tayyorlanadi.'; f.elements.topic.focus(); return; }
    if (!(digits.length === 9 || (digits.length === 12 && digits.startsWith('998')))) {
      err.textContent = 'Telefon raqam toʻliq emas. Masalan: +998 90 123 45 67';
      f.elements.phone.focus();
      return;
    }
    err.textContent = '';
    const when = `${chosenDay.getDate()}-${months[chosenDay.getMonth()]}, ${chosenHour}`;
    closeBook();
    toast(`${current.name.split(' ')[0]} bilan suhbat band qilindi: ${when}. Havola Telegramga keladi.`);
  });

  $('#mentorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const err = f.querySelector('.form-error');
    const name = f.elements.name.value.trim();
    const digits = f.elements.phone.value.replace(/\D/g, '');
    if (name.length < 2) { err.textContent = 'Ismingizni yozing.'; f.elements.name.focus(); return; }
    if (!/^https?:\/\/\S+\.\S+/.test(f.elements.link.value.trim())) { err.textContent = 'LinkedIn yoki GitHub havolasini toʻliq yozing.'; f.elements.link.focus(); return; }
    if (!(digits.length === 9 || (digits.length === 12 && digits.startsWith('998')))) {
      err.textContent = 'Telefon raqam toʻliq emas. Masalan: +998 90 123 45 67';
      f.elements.phone.focus();
      return;
    }
    err.textContent = '';
    f.reset();
    toast(`Rahmat, ${name}! Arizani 3–5 kun ichida koʻrib chiqamiz.`);
  });

  const menuBtn = $('#menuBtn');
  const setMenu = (o) => {
    $('#nav').classList.toggle('open', o);
    menuBtn.setAttribute('aria-expanded', String(o));
    menuBtn.innerHTML = `<i class="fa-solid fa-${o ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
});
