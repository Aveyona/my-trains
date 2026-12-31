// Ikony položiek hlavného menu na mobile a tablete (vzhľad „Vlak vpredu“). Na počítači ich štýl skryje.
const I = {
  vycvik: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V17c3.5 2.6 8.5 2.6 12 0v-5.5M22 9v6"/>', hrat: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', nast: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.300l2.1 2.100M16.6 16.600l2.1 2.100M18.7 5.300l-2.1 2.100M7.4 16.600l-2.1 2.1"/>',
  depo: '<path d="M3 20V9l9-5 9 5v11M7 20v-8h10v8M7 16h10"/>', karta: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.8-2 5.2-2 6 0M14 10h4M14 14h4"/>', mdepo: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H2"/>',
  ovl: '<path d="M7 8h10a5 5 0 015 5v1a3 3 0 01-5.5 1.5L15 14H9l-1.5 1.5A3 3 0 012 14v-1a5 5 0 015-5zM7 10v3M5.5 11.5h3M16 11.5h.01"/>', mapa: '<path d="M9 4L3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5zM9 4v13M15 6.5v13"/>', cela: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', nov: '<path d="M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M7.5 9h6M7.5 12.5h6M7.5 16h4"/>',
};
export const ikona = (k) => `<svg class="mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[k]}</svg>`;
