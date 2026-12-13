const manilaFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  });
  
  export function getManilaParts(now = new Date()) {
    const map = {};
    for (const p of manilaFormatter.formatToParts(now)) {
      if (p.type !== 'literal') map[p.type] = Number(p.value);
    }
    return {
      year: map.year,
      month: map.month,
      day: map.day,
      hour: map.hour === 24 ? 0 : map.hour,
      minute: map.minute,
      second: map.second,
    };
  }
  
  export function getManilaNewYearTs(year) {
    return Date.UTC(year, 0, 1, 0, 0, 0, 0) - 8 * 3600 * 1000;
  }