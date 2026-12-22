export function initSpark() {
  const Y = '#F2C439';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = document.createElement('div');
  Object.assign(track.style, { position: 'fixed', left: '20px', top: '0', bottom: '0', width: '2px', background: 'rgba(242,196,57,.16)', zIndex: '40', pointerEvents: 'none' });
  const fill = document.createElement('div');
  Object.assign(fill.style, { position: 'absolute', left: '0', top: '0', width: '100%', height: '0', background: Y, boxShadow: '0 0 8px rgba(242,196,57,.6)' });
  const dot = document.createElement('div');
  Object.assign(dot.style, { position: 'absolute', left: '-6px', width: '14px', height: '14px', marginTop: '-7px', borderRadius: '50%', background: '#fff7d6', border: '2px solid ' + Y, boxShadow: '0 0 0 2px #0C2140, 0 0 18px 6px rgba(242,196,57,.75)' });
  track.append(fill, dot);
  document.body.appendChild(track);
  let pulse;
  if (!reduce && dot.animate) pulse = dot.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 1400, iterations: Infinity, easing: 'ease-in-out' });
  const lit = new WeakSet();
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const y = 24 + p * (vh - 48);
    track.style.display = innerWidth < 900 ? 'none' : 'block';
    fill.style.height = y + 'px';
    dot.style.top = y + 'px';
    document.querySelectorAll('[data-spark-mark]').forEach(m => {
      const on = m.getBoundingClientRect().top < Math.max(y + 60, vh * 0.55);
      if (!m.dataset.sparkInit) { m.dataset.sparkInit = '1'; m.style.transition = reduce ? 'none' : 'width .6s cubic-bezier(.2,.8,.2,1), background-color .4s, box-shadow .6s'; }
      if (on && !lit.has(m)) {
        lit.add(m);
        const dark = m.dataset.sparkMark === 'dark';
        m.style.width = '56px';
        m.style.backgroundColor = dark ? '#0C2140' : Y;
        m.style.boxShadow = dark ? 'none' : '0 0 14px 2px rgba(242,196,57,.7)';
        if (!dark && !reduce) setTimeout(() => { m.style.boxShadow = '0 0 6px rgba(242,196,57,.35)'; }, 700);
      } else if (!on && lit.has(m)) {
        lit.delete(m);
        m.style.width = '';
        m.style.backgroundColor = '';
        m.style.boxShadow = '';
      }
    });
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
  const iv = setInterval(update, 800);
  return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); clearInterval(iv); pulse && pulse.cancel(); track.remove(); };
}
