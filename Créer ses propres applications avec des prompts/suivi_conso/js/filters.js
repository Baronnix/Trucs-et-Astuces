function createDefaultFilters(categories) {
  return { from: '', to: '', categoryIds: categories.filter(c => c.active).map(c => c.id), period: 'all' };
}

function setPeriod(filters, period) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const iso = d => d.toISOString().slice(0, 10);
  const next = { ...filters, period };
  if (period === 'all') {
    next.from = '';
    next.to = '';
  } else if (period === '7' || period === '30') {
    const start = new Date(today);
    start.setDate(start.getDate() - Number(period) + 1);
    next.from = iso(start);
    next.to = iso(today);
  } else if (period === '3m' || period === '6m') {
    const start = new Date(today);
    start.setMonth(start.getMonth() - Number(period.charAt(0)));
    next.from = iso(start);
    next.to = iso(today);
  } else if (period === 'year') {
    next.from = `${today.getFullYear()}-01-01`;
    next.to = `${today.getFullYear()}-12-31`;
  } else if (period === 'lastyear') {
    next.from = `${today.getFullYear() - 1}-01-01`;
    next.to = `${today.getFullYear() - 1}-12-31`;
  }
  return next;
}

function toggleCategory(filters, id) {
  const selected = filters.categoryIds.includes(id);
  return {
    ...filters,
    categoryIds: selected ? filters.categoryIds.filter(x => x !== id) : [...filters.categoryIds, id]
  };
}

window.FiltersAPI = { createDefaultFilters, setPeriod, toggleCategory };
