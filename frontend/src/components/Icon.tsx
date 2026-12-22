// Rounded line icons, one stroke style for the whole app.
const PATHS: Record<string, string> = {
  home: 'M4 11.5 12 4.5l8 7M6.5 10v9.5h4V15h3v4.5h4V10',
  book: 'M12 6.5C10 5 7 4.8 3.8 5v13c3.200-.2 6.200 0 8.200 1.500 2-1.500 5-1.700 8.200-1.500V5C17 4.800 14 5 12 6.500Zm0 0v13',
  chart: 'M5 19v-6M10 19V9M15 19v-8M20 19V5',
  gift: 'M4 10h16v3H4zM5.500 13v7h13v-7M12 10v10M12 10C8 10 6.500 8.500 7 6.500S11 5 12 10Zm0 0c4 0 5.500-1.500 5-3.500S13 5 12 10Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20c.7-4 3.700-5.500 7.500-5.500s6.800 1.500 7.500 5.500',
  headphones: 'M5 15v-3a7 7 0 0 1 14 0v3M5 14h3v6H6a1 1 0 0 1-1-1zM19 14h-3v6h2a1 1 0 0 0 1-1z',
  chat: 'M12 5c-5 0-8.500 2.800-8.500 6.500 0 2 1 3.700 2.800 4.900L5.500 20l4-1.900c.8.2 1.600.2 2.500.2 5 0 8.500-2.800 8.500-6.500S17 5 12 5ZM8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01',
  pencil: 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3',
  check: 'M6 12.500l4 4 8-9',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  close: 'M7 7l10 10M17 7L7 17',
  heart: 'M12 19.500C5 15 3.500 11.500 4 8.800 4.600 6 8.500 4.500 12 8.500 15.500 4.500 19.400 6 20 8.800c.5 2.700-1 6.200-8 10.700Z',
  flame: 'M12.500 2.800c.4 3.600 5.900 6 5.900 11.300a6.400 6.400 0 0 1-12.800 0c0-2.600 1.300-4.300 2.700-5.700.2 1.600.8 2.500 1.700 3 .1-3.200.8-6.300 2.500-8.600Z',
  play: 'M9 6.500l8.500 5.500L9 17.500z',
  sliders: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M9 14v4',
}
export default function Icon({ name, size = 24, fill = false }: { name: string; size?: number; fill?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>
}
