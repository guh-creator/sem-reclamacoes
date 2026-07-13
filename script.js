  // Header solid on scroll
  const header = document.getElementById('siteHeader');
  const toggleHeader = () => {
    if(window.scrollY > 40) header.classList.add('solid');
    else header.classList.remove('solid');
  };
  toggleHeader();
  window.addEventListener('scroll', toggleHeader, {passive:true});

  // Mobile nav
  const burgerToggle = document.getElementById('burgerToggle');
  const siteNav = document.getElementById('siteNav');
  burgerToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    burgerToggle.setAttribute('aria-expanded', open);
  });
  siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    siteNav.classList.remove('open');
    burgerToggle.setAttribute('aria-expanded', false);
  }));

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:.15});
  revealEls.forEach(el => io.observe(el));

  // Destacar dia atual na lista de horários
  const hoursList = document.getElementById('hoursList');
  if(hoursList){
    const todayIndex = new Date().getDay(); // 0=domingo ... 6=sábado
    const todayItem = hoursList.querySelector(`li[data-day="${todayIndex}"]`);
    if(todayItem) todayItem.classList.add('today');
  }

  // Cardápio filter
  const tabs = document.querySelectorAll('.tab-btn');
  const items = document.querySelectorAll('.menu-item');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {t.classList.remove('active'); t.setAttribute('aria-selected','false');});
      tab.classList.add('active');
      tab.setAttribute('aria-selected','true');
      const filter = tab.dataset.filter;
      items.forEach(item => {
        if(item.dataset.cat === filter){
          item.classList.add('show');
          item.querySelector('.card').classList.add('reveal','in');
        } else {
          item.classList.remove('show');
        }
      });
    });
  });
