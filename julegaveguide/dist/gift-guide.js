const controls = document.querySelector('.filter-controls');
const cards = Array.from(document.querySelectorAll('[data-category][data-budget]'));
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const filters = { category: 'all', budget: 'all' };

controls.hidden = false;
controls.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-value]');
  if (!button) return;

  const group = button.closest('[data-filter-group]');
  filters[group.dataset.filterGroup] = button.dataset.value;
  for (const option of group.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }

  let visible = 0;
  for (const card of cards) {
    const matchesCategory = filters.category === 'all' || card.dataset.category === filters.category;
    const matchesBudget = filters.budget === 'all' || filters.budget === 'over' || card.dataset.budget === filters.budget;
    card.hidden = !(matchesCategory && matchesBudget);
    if (!card.hidden) visible++;
  }
  empty.hidden = visible > 0;
  count.textContent = visible === 1 ? '1 gave vises' : visible + ' gaver vises';
});
