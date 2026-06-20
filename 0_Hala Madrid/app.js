// ===== POLL LOGIC =====
const votes = {
  ronaldo: 0,
  zidane: 0,
  benzema: 0,
  ramos: 0,
};

const names = {
  ronaldo: 'Cristiano Ronaldo',
  zidane: 'Zinedine Zidane',
  benzema: 'Karim Benzema',
  ramos: 'Sergio Ramos',
};

const pollButtons = document.querySelectorAll('.poll-btn');
const pollResult = document.getElementById('poll-result');

let voted = false;

pollButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (voted) return;
    voted = true;

    const player = btn.dataset.player;
    votes[player]++;

    btn.classList.add('selected');
    pollButtons.forEach(b => b.disabled = true);

    const winner = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
    pollResult.textContent = `Du hast für ${names[player]} gestimmt! 👑 Danke für deine Stimme!`;
    pollResult.classList.remove('hidden');
  });
});

// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.background = 'rgba(0, 0, 0, 0.98)';
  } else {
    header.style.background = 'rgba(0, 0, 0, 0.92)';
  }
});

// ===== SCROLL ANIMATION =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .player, .trophy-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
