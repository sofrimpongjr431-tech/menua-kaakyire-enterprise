(() => {
  const search = document.querySelector('#catalog-search');
  const filter = document.querySelector('#catalog-filter');
  const cards = [...document.querySelectorAll('.catalog-card')];
  const empty = document.querySelector('#catalog-empty');
  const apply = () => {
    const term = (search?.value || '').trim().toLocaleLowerCase();
    const category = filter?.value || 'all';
    cards.forEach((card) => {
      const matchesText = card.textContent.toLocaleLowerCase().includes(term);
      const matchesCategory = category === 'all' || card.dataset.category === category;
      card.hidden = !(matchesText && matchesCategory);
    });
    if (empty) empty.hidden = cards.some((card) => !card.hidden);
  };
  search?.addEventListener('input', apply);
  filter?.addEventListener('change', apply);
})();

