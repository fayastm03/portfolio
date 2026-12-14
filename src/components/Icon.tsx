const paths = {
  northeast: 'M5 15 15 5M6 5h9v9',
  down: 'M10 3v14m-6-6 6 6 6-6',
  download: 'M10 2v10m-4-4 4 4 4-4M3 14v3h14v-3',
  close: 'm5 5 10 10M15 5 5 15',
  menu: 'M2 7h16M2 13h16',
  copy: 'M7 7h10v10H7zM4 13H3V3h10v1',
  globe: 'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM2 10h16m-8-8c-4 4-4 12 0 16 4-4 4-12 0-16Z',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
