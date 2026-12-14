var { aggregateSeries, periodLabel, formatNumber } = window.StatisticsAPI;

const NS = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const node = document.createElementNS(NS, name);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

function renderChart({ svg, readings, categories, granularity, mode = 'delta', type, hidden = [] }) {
  svg.replaceChildren();
  const width = Math.max(600, svg.clientWidth || 900);
  const height = Math.max(260, svg.clientHeight || 340);
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  const margin = { top: 20, right: 18, bottom: 42, left: 58 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const visible = categories.filter(c => !hidden.includes(c.id));
  const allSeries = visible.map(c => ({ category: c, points: aggregateSeries(readings, c.id, granularity, mode) }));
  const keys = [...new Set(allSeries.flatMap(s => s.points.map(p => p.key)))].sort();
  if (!keys.length) {
    const text = el('text', { x: width / 2, y: height / 2, 'text-anchor': 'middle', fill: '#9ba6bd', 'font-size': '13' });
    text.textContent = 'Aucune consommation calculable sur cette période';
    svg.append(text);
    return;
  }

  const max = Math.max(...allSeries.flatMap(s => s.points.map(p => p.value)), 1);
  const x = i => margin.left + (keys.length === 1 ? chartW / 2 : i * chartW / (keys.length - 1));
  const y = value => margin.top + chartH - value / max * chartH;
  for (let i = 0; i <= 4; i++) {
    const yy = margin.top + chartH * i / 4;
    svg.append(el('line', { x1: margin.left, x2: width - margin.right, y1: yy, y2: yy, class: 'grid-line' }));
    const label = el('text', { x: margin.left - 10, y: yy + 4, 'text-anchor': 'end', class: 'axis-text' });
    label.textContent = formatNumber(max * (4 - i) / 4, 0);
    svg.append(label);
  }
  keys.forEach((key, i) => {
    const label = el('text', { x: x(i), y: height - 16, 'text-anchor': 'middle', class: 'axis-text' });
    label.textContent = periodLabel(key, granularity);
    svg.append(label);
  });
  allSeries.forEach(({ category, points }) => {
    const pointMap = new Map(points.map(p => [p.key, p.value]));
    const coords = keys.map((key, i) => [x(i), y(pointMap.get(key) || 0), pointMap.get(key)]);
    if (type === 'bar') {
      const groupWidth = Math.min(26, chartW / Math.max(keys.length * visible.length, 1));
      const offset = (visible.indexOf(category) - (visible.length - 1) / 2) * groupWidth;
      coords.forEach(([xx, yy, value]) => {
        if (value === undefined) return;
        const rect = el('rect', { x: xx + offset - groupWidth * .38, y: yy, width: groupWidth * .76, height: margin.top + chartH - yy, rx: 4, fill: category.color, class: 'chart-bar' });
        rect.dataset.tooltip = `${category.name} · ${mode==='total'?'Index':'Delta'} ${formatNumber(value)} ${category.unit}`;
        svg.append(rect);
      });
    } else {
      const path = coords.filter(([, , value]) => value !== undefined).map(([xx, yy], i) => `${i ? 'L' : 'M'} ${xx} ${yy}`).join(' ');
      if (path) svg.append(el('path', { d: path, stroke: category.color, class: 'chart-line' }));
      coords.forEach(([xx, yy, value]) => {
        if (value === undefined) return;
        const dot = el('circle', { cx: xx, cy: yy, r: 4, fill: category.color, class: 'chart-dot' });
        dot.dataset.tooltip = `${category.name} · ${mode==='total'?'Index':'Delta'} ${formatNumber(value)} ${category.unit}`;
        svg.append(dot);
      });
    }
  });
  const tooltip = svg.parentElement.querySelector('#chartTooltip');
  svg.onmousemove = event => {
    const target = event.target;
    if (!target.dataset.tooltip || !tooltip) return;
    tooltip.textContent = target.dataset.tooltip;
    tooltip.style.display = 'block';
    tooltip.style.left = `${event.offsetX + 12}px`;
    tooltip.style.top = `${event.offsetY + 12}px`;
  };
  svg.onmouseleave = () => {
    if (tooltip) tooltip.style.display = 'none';
  };
}

window.ChartAPI = { renderChart };
