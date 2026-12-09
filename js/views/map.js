// Inline SVG site map: equirectangular projection of the contiguous US, no tiles, no network.
import { esc } from './components.js';

// Very simplified outline of the contiguous United States (lng, lat).
const US = [[-124.7,48.4],[-123.1,46.2],[-124.1,43],[-124.4,40.4],[-122.4,37.2],[-120.6,34.6],[-117.1,32.5],[-114.7,32.7],[-111,31.3],[-108.2,31.3],[-106.5,31.8],[-104.5,29.6],[-103.1,29],[-101.4,29.8],[-99.5,27.5],[-97.4,25.9],[-97.4,27.8],[-95,29.2],[-93.8,29.7],[-91,29.2],[-89.4,29],[-89.6,30.2],[-88,30.4],[-85.3,29.7],[-84,30],[-82.7,27.7],[-81.7,25.2],[-80.2,25.8],[-80.6,28.6],[-81.4,30.7],[-80.9,32.1],[-78.5,33.9],[-75.5,35.2],[-76.2,37.2],[-75.2,38.6],[-74,40.5],[-71.9,41.3],[-70,41.7],[-70.6,42.8],[-70.2,43.7],[-67,44.8],[-67.8,47.1],[-69.2,47.4],[-71.5,45],[-74.9,45],[-76.5,44],[-79.2,43.4],[-79,42.8],[-82.4,41.7],[-83.1,42.1],[-82.4,43],[-82.7,45.8],[-84.6,46.5],[-88.4,48.3],[-89.6,48],[-94.6,48.7],[-95.2,49],[-123.3,49]];

export function siteMap(sites, { highlight = null, width = 560, height = 300 } = {}) {
  const x0 = -125.5, x1 = -66, y0 = 24, y1 = 49.8;
  const sx = (lng) => ((lng - x0) / (x1 - x0)) * width;
  const sy = (lat) => ((y1 - lat) / (y1 - y0)) * height;
  const outline = US.map(([lng, lat], i) => `${i ? 'L' : 'M'}${sx(lng).toFixed(1)},${sy(lat).toFixed(1)}`).join('') + 'Z';
  const color = { recruiting: 'var(--ok)', not_yet_recruiting: 'var(--info)' };
  return `<figure class="site-map"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Map of ${sites.length} study sites">
    <path d="${outline}" class="map-land"/>
    ${highlight ? `<g class="map-you"><circle cx="${sx(highlight.lng)}" cy="${sy(highlight.lat)}" r="5"/><text x="${sx(highlight.lng) + 8}" y="${sy(highlight.lat) + 4}">You</text></g>` : ''}
    ${sites.map((s, i) => `<g class="map-site"><circle cx="${sx(s.lng).toFixed(1)}" cy="${sy(s.lat).toFixed(1)}" r="6" style="fill:${color[s.status] || 'var(--muted)'}"><title>${esc(s.name)} — ${esc(s.city)}, ${esc(s.state)}</title></circle>
      <text x="${(sx(s.lng) + 9).toFixed(1)}" y="${(sy(s.lat) + 4).toFixed(1)}">${i + 1}</text></g>`).join('')}
  </svg><figcaption><span class="lg lg-ok"></span>Recruiting <span class="lg lg-info"></span>Not yet recruiting <span class="lg lg-muted"></span>Closed / other</figcaption></figure>`;
}
