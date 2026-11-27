import { useEffect } from 'react';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
let pointerOrigin = null;

export function animateBoxAdd(photo) {
  if (reducedMotion()) return;
  const box = document.querySelector('.pastry-box')?.getBoundingClientRect();
  const destination = box && box.top > 0 && box.bottom < innerHeight ? box : document.querySelector('.header-order')?.getBoundingClientRect();
  if (!destination) return;
  const active = document.activeElement?.getBoundingClientRect();
  const from = pointerOrigin || { x: active?.left + (active?.width || 0) / 2 || innerWidth / 2, y: active?.top || innerHeight / 2 };
  const flying = document.createElement('img');
  flying.src = `/images/asset-${String(photo).padStart(2, '0')}.webp`;
  flying.alt = '';
  flying.setAttribute('aria-hidden', 'true');
  flying.className = 'flying-bake';
  flying.style.left = `${from.x-42}px`;
  flying.style.top = `${from.y-38}px`;
  document.body.append(flying);
  const dx = destination.left + destination.width / 2 - from.x;
  const dy = destination.top + destination.height / 2 - from.y;
  const animation = flying.animate([
    { transform: 'translate(0,0) scale(.7) rotate(-12deg)', opacity: 0 },
    { transform: `translate(${dx*.25}px,${Math.min(-90,dy*.15-80)}px) scale(1.15) rotate(8deg)`, opacity: 1, offset: .3 },
    { transform: `translate(${dx}px,${dy}px) scale(.25) rotate(25deg)`, opacity: 0 },
  ], { duration: 850, easing: 'cubic-bezier(.24,.68,.35,1)' });
  animation.finished.catch(() => {}).finally(() => flying.remove());
}

export function usePageMotion() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let dispose = () => {};
    function start() {
      dispose();
      if (preference.matches) return;
      const roots = [...document.querySelectorAll('.section-heading, .bean-grid, .shop-grid, .journal-grid, .journal-stories, .notes-board, .faq-grid, .footer-links')];
      const elements = [...document.querySelectorAll('.eyebrow, .section-heading h2, .section-heading > p, .section-heading > div, .menu-paper, .plate-wrap, .coffee-section h2, .coffee-intro, .bean-card, .shop-grid article, .order-paper, .journal-grid button, .journal-stories button, .review-note, .faq-intro > h2, .faq details, .footer-links > div')];
      elements.forEach(element => {
        element.classList.add('motion-reveal');
        if (element.matches('h2')) element.classList.add('motion-heading');
        const group = roots.find(root => root.contains(element));
        const siblings = group ? elements.filter(item => group.contains(item) && item.parentNode === element.parentNode) : [];
        element.style.setProperty('--reveal-delay', `${Math.max(0, siblings.indexOf(element)) * 85}ms`);
      });
      // A fully clipped heading has no intersection area. Observe its layout wrapper,
      // then reveal the heading itself, so the text cannot stay permanently hidden.
      const revealTargets = new Map();
      elements.forEach(element => {
        const target = element.classList.contains('motion-heading') ? element.parentElement : element;
        revealTargets.set(target, [...(revealTargets.get(target) || []), element]);
      });
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          revealTargets.get(entry.target)?.forEach(element => element.classList.add('motion-visible'));
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
      revealTargets.forEach((_, target) => observer.observe(target));
      const sceneObserver = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('scene-active', entry.isIntersecting)), { rootMargin: '80px' });
      const scenes = [...document.querySelectorAll('.animated-hero, .animated-count, .cakes-section')];
      scenes.forEach(element => sceneObserver.observe(element));
      const media = [...document.querySelectorAll('.coffee-collage img, .stats img, .shop-grid article > img, .journal-grid img, .journal-stories img, .cake-scene-visual')];
      const sections = [...document.querySelectorAll('.coffee-section, .numbers, .cakes-section')];
      const header = document.querySelector('.site-header');
      let scheduled = 0;
      let previousY = scrollY;
      const refresh = () => {
        scheduled = 0;
        const viewport = innerHeight;
        const reads = media.map(element => ({ element, rect: element.getBoundingClientRect() }));
        const sectionReads = sections.map(element => ({ element, rect: element.getBoundingClientRect() }));
        for (const { element, rect } of reads) {
          if (rect.bottom < -100 || rect.top > viewport + 100) continue;
          const progress = clamp((viewport / 2 - rect.top - rect.height / 2) / viewport, -1, 1);
          element.style.setProperty('--media-shift', `${progress * (innerWidth < 650 ? 15 : 45)}px`);
        }
        for (const { element, rect } of sectionReads) {
          element.style.setProperty('--scene-progress', clamp((viewport - rect.top) / (rect.height + viewport)));
        }
        header?.classList.toggle('header-scrolled', scrollY > 70);
        header?.classList.toggle('header-away', scrollY > 700 && scrollY > previousY + 4 && !header.querySelector('nav.open'));
        previousY = scrollY;
      };
      const schedule = () => { if (!scheduled) scheduled = requestAnimationFrame(refresh); };
      addEventListener('scroll', schedule, { passive: true });
      addEventListener('resize', schedule, { passive: true });
      const recordPointer = event => { pointerOrigin = { x: event.clientX, y: event.clientY }; };
      addEventListener('pointerdown', recordPointer, { passive: true });
      refresh();
      dispose = () => {
        observer.disconnect();
        sceneObserver.disconnect();
        cancelAnimationFrame(scheduled);
        removeEventListener('scroll', schedule);
        removeEventListener('resize', schedule);
        removeEventListener('pointerdown', recordPointer);
        elements.forEach(element => element.classList.remove('motion-reveal', 'motion-visible', 'motion-heading'));
        media.forEach(element => element.style.removeProperty('--media-shift'));
        header?.classList.remove('header-away');
        scenes.forEach(element => element.classList.remove('scene-active'));
      };
    }
    start();
    preference.addEventListener('change', start);
    return () => { dispose(); preference.removeEventListener('change', start); };
  }, []);
}
