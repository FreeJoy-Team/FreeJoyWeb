// The same stroke grid is used throughout navigation, panels and actions.
const paths = {
  pins: 'M6 5h12q1 0 1 1v12q0 1-1 1H6q-1 0-1-1V6q0-1 1-1ZM9 9h6v6H9zM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  buttons: 'M12 2a3 3 0 1 0 .01 6 3 3 0 0 0-.01-6ZM5 9a3 3 0 1 0 .01 6A3 3 0 0 0 5 9ZM19 9a3 3 0 1 0 .01 6A3 3 0 0 0 19 9ZM12 16a3 3 0 1 0 .01 6 3 3 0 0 0-.01-6Z',
  axes: 'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
  curves: 'M3 3v18h18M6 17c10 0 3-12 15-12',
  shifts: 'M3 5h18v6H3zM4 15h3v4H4zM10.5 15h3v4h-3zM17 15h3v4h-3z',
  encoders: 'M12 2.5a9.5 9.5 0 1 0 .01 19 9.5 9.5 0 0 0-.01-19ZM12 12l4-4M6 12h.8M12 6v.8M18 12h-.8M8 16l.5-.5m7 0 .5.5',
  leds: 'M10 21h4M9 18h6v-2c0-2 3.5-3.5 3.5-7.5a6.5 6.5 0 1 0-13 0C5.5 12.5 9 14 9 16zM12 18v-6l-2-2m2 2 2-2',
  advanced: 'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0M13 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0M7 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
  folder: 'M3 18V5q0-1 1-1h5l3 3h7q2 0 2 2v1M3 19l2-8h17l-2 8q0 1-1 1H4q-1 0-1-1Z',
  save: 'M4 3h12l5 5v12q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM8 3v6h7V3M7 21v-8h10v8',
  reset: 'M3 4v6h6M3.3 10a9 9 0 1 1 1.5 7',
  info: 'M12 2a10 10 0 1 0 .01 20A10 10 0 0 0 12 2ZM12 11v5m0-9v.25',
  help: 'M12 2a10 10 0 1 0 .01 20A10 10 0 0 0 12 2ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01',
  sun: 'M7 12a5 5 0 1 0 10 0 5 5 0 0 0-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M21 13A9.2 9.2 0 0 1 11 3a9 9 0 1 0 10 10Z',
  menu: 'M3 5h18M3 12h18M3 19h18', close: 'M5 5l14 14M5 19 19 5',
  pulse: 'M2 12h5l3-9 4 18 3-9h5', plug: 'M9 2v5m6-5v5M5 7h14m-13 0v4a6 6 0 0 0 12 0V7M12 17v5',
  read: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  write: 'M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5',
  clear: 'M3 13 14 2l8 8-11 11H8l-5-5q-1.5-1.5 0-3Zm4-4 8 8m-4 4h11',
  resources: 'M3 20V10h4v10zM10 20V4h4v16zM17 20v-7h4v7z',
  wiring: 'M3 3h6v6H3zM15 15h6v6h-6zM6 9v6q0 3 3 3h6M9 6h6q3 0 3 3v1',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3',
  down: 'M6 9l6 6 6-6',
};

export function icon(name, size = 18) {
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
