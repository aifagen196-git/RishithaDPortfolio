document.getElementById('yr').textContent = new Date().getFullYear();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nav = document.getElementById('nav');
  const totop = document.getElementById('totop');
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 30);
    totop.classList.toggle('show', y > 600);
  });
  totop.addEventListener('click', ()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  menuBtn.addEventListener('click', ()=>{
    const open = navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
  });
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    navLinks.classList.remove('open'); menuBtn.classList.remove('open');
  }));

  const counted = new WeakSet();
  function runCount(el){
    if(counted.has(el)) return; counted.add(el);
    const target = parseFloat(el.dataset.count);
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if(reduce){ el.textContent = pre + target + suf; return; }
    const dur = 1300, start = performance.now();
    function step(now){
      const p = Math.min((now-start)/dur, 1);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = pre + Math.round(target*eased) + suf;
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(runCount);
      if(e.target.matches('[data-count]')) runCount(e.target);
      io.unobserve(e.target);
    });
  },{threshold:.18, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal,[data-count]').forEach(el=>io.observe(el));

  document.querySelectorAll('[data-ph]').forEach(a=>{
    a.addEventListener('click', ev=>{
      ev.preventDefault();
      alert('Add your '+a.dataset.ph+' URL in the HTML — search for data-ph="'+a.dataset.ph+'" and set the href.');
    });
  });