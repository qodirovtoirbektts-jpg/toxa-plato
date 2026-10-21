// Plato Interactive Script
function showToast(msg) {
  const toast = document.getElementById('platoToast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function bookMentor(name) {
  showToast(name + ' bilan 30 daqiqalik sessiya uchun havola ochilmoqda...');
}

document.addEventListener('DOMContentLoaded', () => {
  const roleChips = document.querySelectorAll('#roleChips .chip');
  const challengeChips = document.querySelectorAll('#challengeChips .chip');
  const recName = document.getElementById('recName');
  const recDesc = document.getElementById('recDesc');

  let currentRole = 'Tech Lead';
  let currentChallenge = 'Jamoani 2x kattalashtirish';

  const matches = {
    'Senior Dev': {
      name: 'Aziz Rahimov (Director of Product at Booking.com)',
      desc: 'Senior mutaxassisdan Team Lead bosqichiga o\'tish va arxitektura bo\'yicha 96% muvofiq.'
    },
    'Tech Lead': {
      name: 'Sarah Jenkins (VP of Engineering at Stripe)',
      desc: 'Jamoani masshtablash, 1-on-1 uchrashuvlar va delegatsiya bo\'yicha 98% muvofiq.'
    },
    'Engineering Manager': {
      name: 'Elena Lindqvist (Principal Architect at Spotify)',
      desc: 'Injiniring madaniyati, OKR va cross-functional aloqalar bo\'yicha 99% muvofiq.'
    },
    'VP / CTO': {
      name: 'Jasur Davronov (Head of AI at Meta)',
      desc: 'Global kompaniyalar miqyosida strategik qarorlar qabul qilish va AI infra.'
    }
  };

  function updateMatch() {
    const match = matches[currentRole] || matches['Tech Lead'];
    if (recName) recName.textContent = match.name;
    if (recDesc) recDesc.textContent = 'Siz tanlagan "' + currentRole + '" roli va "' + currentChallenge + '" masalasi uchun: ' + match.desc;
  }

  roleChips.forEach(chip => {
    chip.addEventListener('click', () => {
      roleChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentRole = chip.getAttribute('data-role');
      updateMatch();
    });
  });

  challengeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      challengeChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentChallenge = chip.getAttribute('data-challenge');
      updateMatch();
    });
  });

  const btnBookMatched = document.getElementById('btnBookMatched');
  if (btnBookMatched) {
    btnBookMatched.addEventListener('click', () => {
      showToast('Tavsiya etilgan mentor bilan uchrashuv band qilindi!');
    });
  }

  const btnMatch = document.getElementById('btnMatchMentor');
  if (btnMatch) {
    btnMatch.addEventListener('click', () => {
      const el = document.getElementById('matching');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }
});