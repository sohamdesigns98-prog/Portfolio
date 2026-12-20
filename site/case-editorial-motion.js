(() => {
  const story = document.querySelector('.editorial-story');
  const gsap = window.gsap;
  if (!story || !gsap || !('IntersectionObserver' in window)) return;

  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', context => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        // Track observer-triggered tweens so a reduced-motion change can revert them.
        context.add(() => {
          gsap.fromTo(entry.target, { opacity: 0.25, y: 8 }, {
            opacity: 1,
            y: 0,
            duration: 0.44,
            ease: 'power2.out',
            clearProps: 'opacity,transform'
          });
        });
      }
    }, { rootMargin: '0px 0px 48px 0px' });

    for (const item of story.querySelectorAll('[data-case-reveal]')) {
      // Leave content visible by default, including deep links and skipped sections.
      if (item.getBoundingClientRect().top >= window.innerHeight) observer.observe(item);
    }
    return () => observer.disconnect();
  });
})();
