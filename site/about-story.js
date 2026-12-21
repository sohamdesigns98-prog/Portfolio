(() => {
  const jumpers = document.querySelector('.about-jumpers');
  const header = document.querySelector('.site-header');
  const compact = matchMedia('(max-width: 760px)');
  const root = document.documentElement;
  const links = [...jumpers.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let frame = 0;
  let active = -1;
  let readingLine;

  function update() {
    frame = 0;
    let index = 0;
    for (const [i, section] of sections.entries()) {
      if (section.getBoundingClientRect().top > readingLine) break;
      index = i;
    }
    if (active === index) return;
    links[active]?.removeAttribute('aria-current');
    const link = links[index];
    link.setAttribute('aria-current', 'location');
    active = index;

    if (compact.matches) {
      const bar = jumpers.getBoundingClientRect();
      const tab = link.getBoundingClientRect();
      if (tab.left < bar.left || tab.right > bar.right) {
        jumpers.scrollLeft += tab.left - bar.left - 4;
      }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function measure() {
    const top = header.offsetHeight;
    const rail = compact.matches ? jumpers.offsetHeight : 0;
    root.style.setProperty('--about-header-height', top + 'px');
    root.style.setProperty('--about-jumpers-height', rail + 'px');
    readingLine = top + rail + 26;
    schedule();
  }

  const observer = new ResizeObserver(measure);
  observer.observe(header);
  observer.observe(jumpers);
  compact.addEventListener('change', measure);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('pageshow', measure);
  measure();
})();
