function formatNumber(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: decimals }).format(value);
}

function formatDate(date, options = { day: '2-digit', month: '2-digit', year: 'numeric' }) {
  if (!date) return '—';
  const d = typeof date === 'string' ? new Date(`${date}T12:00:00`) : date;
  return new Intl.DateTimeFormat('fr-FR', options).format(d);
}

function readingsWithConsumption(readings, categoryId) {
  const sorted = readings.filter(r => r.categoryId === categoryId).sort((a, b) => a.date.localeCompare(b.date));
  return sorted.map((reading, index) => {
    const previous = sorted[index - 1];
    let consumption = null;
    let anomaly = false;
    if (previous) {
      consumption = reading.value - previous.value;
      anomaly = consumption < 0;
    }
    return { ...reading, consumption, anomaly, previous };
  });
}

function getCategoryMetrics(category, readings) {
  const history = readingsWithConsumption(readings, category.id);
  const latest = history.at(-1);
  if (!latest) return { latest: null, consumption: null, trend: null, history };
  const previous = history.at(-2);
  const consumption = latest.consumption;
  let trend = null;
  if (previous && previous.consumption !== null && previous.consumption > 0 && consumption !== null) {
    trend = ((consumption - previous.consumption) / previous.consumption) * 100;
  }
  return { latest, consumption, trend, history };
}

function filterReadings(readings, filters) {
  return readings.filter(r =>
    (!filters.from || r.date >= filters.from) &&
    (!filters.to || r.date <= filters.to) &&
    filters.categoryIds.includes(r.categoryId)
  );
}

function periodKey(date, granularity) {
  if (granularity === 'year') return date.slice(0, 4);
  if (granularity === 'month') return date.slice(0, 7);
  return date;
}

function startOfPeriod(key, granularity) {
  if (granularity === 'year') return new Date(`${key}-01-01T00:00:00`);
  if (granularity === 'month') return new Date(`${key}-01T00:00:00`);
  return new Date(`${key}T00:00:00`);
}

function endOfPeriod(key, granularity) {
  const start = startOfPeriod(key, granularity);
  if (granularity === 'year') return new Date(start.getFullYear() + 1, 0, 1);
  if (granularity === 'month') return new Date(start.getFullYear(), start.getMonth() + 1, 1);
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
}

function aggregateSeries(readings, categoryId, granularity, mode = 'delta') {
  const history = readingsWithConsumption(readings, categoryId);
  const result = new Map();
  if (mode === 'total') {
    history.forEach(reading => {
      const key = granularity === 'day' ? reading.date : periodKey(reading.date, granularity);
      result.set(key, reading.value);
    });
    return [...result.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([key, value]) => ({ key, value }));
  }
  if (granularity === 'day') {
    return history.slice(1).map(reading => ({ key: reading.date, value: reading.consumption }));
  }
  for (let i = 1; i < history.length; i++) {
    const current = history[i];
    const previous = history[i - 1];
    if (current.consumption === null || current.anomaly) continue;
    const start = new Date(`${previous.date}T12:00:00`);
    const end = new Date(`${current.date}T12:00:00`);
    const days = Math.max(1, (end - start) / 86400000);
    let cursor = new Date(start);
    while (cursor < end) {
      const next = new Date(cursor);
      if (granularity === 'month') next.setMonth(next.getMonth() + 1, 1);
      else next.setFullYear(next.getFullYear() + 1, 0, 1);
      if (next > end) next.setTime(end.getTime());
      const segmentDays = Math.max(0, (next - cursor) / 86400000);
      const key = periodKey(cursor.toISOString().slice(0, 10), granularity);
      result.set(key, (result.get(key) || 0) + current.consumption * segmentDays / days);
      cursor = next;
    }
  }
  return [...result.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([key, value]) => ({ key, value }));
}

function periodLabel(key, granularity) {
  if (granularity === 'year') return key;
  if (granularity === 'month') return formatDate(`${key}-01`, { month: 'short', year: 'numeric' });
  return formatDate(key, { day: '2-digit', month: '2-digit', year: 'numeric' });
}

window.StatisticsAPI = { formatNumber, formatDate, readingsWithConsumption, getCategoryMetrics, filterReadings, aggregateSeries, periodLabel };
