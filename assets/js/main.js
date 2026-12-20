function initHeroScroll() {
  const trigger = document.querySelector('.hero-scroll');
  if (!trigger) return;

  trigger.addEventListener('click', (e) => {
    const targetId = trigger.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', initHeroScroll);
