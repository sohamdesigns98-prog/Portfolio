(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const gsap = window.gsap;

  document.querySelectorAll('.work-card').forEach(card => {
    const button = card.querySelector('.work-like');
    const heart = button.querySelector('svg');
    const count = button.querySelector('[data-like-count]');
    const slug = card.querySelector('[data-case-study]').dataset.caseStudy;
    const key = `portfolio-work-like:${slug}`;
    let liked = false;

    try {
      liked = localStorage.getItem(key) === '1';
    } catch {
      // Keep reactions usable in memory when storage is blocked.
    }

    function render() {
      button.setAttribute('aria-pressed', String(liked));
      count.textContent = liked ? '1' : '0';
    }

    render();
    button.hidden = false;

    button.addEventListener('click', event => {
      event.stopPropagation();
      liked = !liked;
      render();

      try {
        if (liked) localStorage.setItem(key, '1');
        else localStorage.removeItem(key);
      } catch {
        // The button retains its state for this visit.
      }

      if (reduceMotion.matches || !gsap) return;
      gsap.fromTo(heart, { scale: liked ? 1.24 : .85 }, {
        scale: 1,
        duration: liked ? .34 : .24,
        ease: 'power2.out',
        overwrite: true,
        clearProps: 'transform',
      });
    });

    reduceMotion.addEventListener('change', event => {
      if (!event.matches || !gsap) return;
      gsap.killTweensOf(heart);
      gsap.set(heart, { clearProps: 'transform' });
    });
  });
})();
