(() => {
  function update() {
    for (const card of document.querySelectorAll('a.card')) {
      const subject = card.getAttribute('href').split('/')[0];
      const item = card.querySelector('.study-resume') || document.createElement('div');
      let data;
      try { data = JSON.parse(localStorage.getItem('studySummary:' + subject)); } catch {}
      if (!data?.total) { item.remove(); continue; }
      const arabic = subject === 'seerah';
      item.className = 'study-resume';
      const bar = document.createElement('progress');
      bar.max = data.total;
      bar.value = data.count;
      bar.setAttribute('aria-label', arabic ? 'الفصول المكتملة' : 'Completed ' + (subject === 'english' ? 'units' : 'chapters'));
      item.replaceChildren(data.count + '/' + data.total + (arabic ? ' فصول' : subject === 'english' ? ' units' : ' chapters') + ' · ' + data.title,bar);
      if (arabic) item.dir = 'rtl';
      card.querySelector('.go').before(item);
    }
  }
  addEventListener('pageshow',update);
  addEventListener('storage',update);
  update();
})();
