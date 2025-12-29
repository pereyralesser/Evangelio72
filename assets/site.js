(function(){
  const tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if(tocLinks.length){
    const sections = Array.from(tocLinks).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const activate = (id) => {
      tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+id));
    };
    const onScroll = () => {
      const y = window.scrollY + 120;
      let current = sections[0];
      for(const s of sections){
        if(s.offsetTop <= y) current = s;
      }
      if(current) activate(current.id);
    };
    document.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  const search = document.querySelector('[data-glossary-search]');
  if(search){
    const items = Array.from(document.querySelectorAll('[data-glossary-item]'));
    const norm = (s) => (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const idx = items.map(el => ({
      el,
      text: norm(el.innerText),
      key: norm(el.getAttribute('data-key') || '')
    }));
    search.addEventListener('input', () => {
      const q = norm(search.value.trim());
      for(const it of idx){
        const show = !q || it.text.includes(q) || it.key.includes(q);
        it.el.style.display = show ? '' : 'none';
      }
    });
    // Ctrl/Cmd+K
    window.addEventListener('keydown', (e) => {
      if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
        e.preventDefault();
        search.focus();
      }
    });
  }
})();
