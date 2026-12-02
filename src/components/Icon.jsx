// Eén set monotone SVG-iconen op een raster van 24 × 24, dezelfde streepdikte.
// Dezelfde namen als de Icon-component in Figma (Name=Home, Vakken, ...).
// Decoratief (aria-hidden): het label staat altijd ernaast in tekst.
const PATHS = {
  home: 'M3 11 L12 3 L21 11 M5 9.5 L5 20 L10 20 L10 14 L14 14 L14 20 L19 20 L19 9.5',
  book: 'M4 5 C4 4 5 3.5 6 3.5 L19 3.5 L19 18.5 L6 18.5 C5 18.5 4 19 4 20 C4 21 5 21 6 21 L19 21 M4 5 L4 20',
  calendar: 'M4 6 L20 6 L20 20 L4 20 Z M4 10.5 L20 10.5 M8 3 L8 7 M16 3 L16 7',
  tasks: 'M4 7 L6 9 L9 5 M12 7 L20 7 M4 16 L6 18 L9 14 M12 16 L20 16',
  chart: 'M4 20 L20 20 M7 17 L7 11 M12 17 L12 5 M17 17 L17 13',
  message: 'M4 5 L20 5 L20 17 L10 17 L5.5 21 L5.5 17 L4 17 Z',
  clock:
    'M12 3 C16.97 3 21 7.03 21 12 C21 16.97 16.97 21 12 21 C7.03 21 3 16.97 3 12 C3 7.03 7.03 3 12 3 Z M12 7 L12 12 L16 14',
  settings: 'M4 7 L20 7 M4 17 L20 17 M9 4 L9 10 M15 14 L15 20',
  bell: 'M6 17 L6 11 C6 7.5 8.5 5 12 5 C15.5 5 18 7.5 18 11 L18 17 L20 18 L4 18 Z M10 21 L14 21',
  search:
    'M11 4 C14.9 4 18 7.1 18 11 C18 14.9 14.9 18 11 18 C7.1 18 4 14.9 4 11 C4 7.1 7.1 4 11 4 Z M16 16 L20.5 20.5',
  sun: 'M12 8 C14.2 8 16 9.8 16 12 C16 14.2 14.2 16 12 16 C9.8 16 8 14.2 8 12 C8 9.8 9.8 8 12 8 Z M12 2.5 L12 4.5 M12 19.5 L12 21.5 M2.5 12 L4.5 12 M19.5 12 L21.5 12 M5.3 5.3 L6.7 6.7 M17.3 17.3 L18.7 18.7 M5.3 18.7 L6.7 17.3 M17.3 6.7 L18.7 5.3',
  moon: 'M20 14 C19 14.5 18 14.7 17 14.7 C13.4 14.7 10.5 11.8 10.5 8.2 C10.5 7.2 10.7 6.2 11.2 5.3 C7.5 6 5 9 5 12.7 C5 16.8 8.2 20 12.3 20 C15.7 20 18.9 17.5 20 14 Z',
  chevron: 'M6 9 L12 15 L18 9',
  pin: 'M12 21 L6 12 C4.5 9 6 4.5 12 4.5 C18 4.5 19.5 9 18 12 Z M12 8.5 L12 10',
  alert: 'M12 4 L21 20 L3 20 Z M12 10 L12 14.5 M12 17 L12 17.01',
  'arrow-left': 'M19 12 L5 12 M11 6 L5 12 L11 18',
  'grip-vertical': 'M8 5h.1 M16 5h.1 M8 12h.1 M16 12h.1 M8 19h.1 M16 19h.1',
  plus: 'M12 5 L12 19 M5 12 L19 12',
  check: 'M5 12.5 L10 17.5 L19 7',
  x: 'M6 6 L18 18 M18 6 L6 18',
  user: 'M12 4 C14.2 4 16 5.8 16 8 C16 10.2 14.2 12 12 12 C9.8 12 8 10.2 8 8 C8 5.8 9.8 4 12 4 Z M4.5 20 C4.5 16.5 7.5 14.5 12 14.5 C16.5 14.5 19.5 16.5 19.5 20',
  paperclip:
    'M18 11 L11 18 C9.3 19.7 6.7 19.7 5 18 C3.3 16.3 3.3 13.7 5 12 L13 4 C14.1 2.9 15.9 2.9 17 4 C18.1 5.1 18.1 6.9 17 8 L9 16 C8.4 16.6 7.6 16.6 7 16 C6.4 15.4 6.4 14.6 7 14 L14 7',
  help: 'M12 3 C16.97 3 21 7.03 21 12 C21 16.97 16.97 21 12 21 C7.03 21 3 16.97 3 12 C3 7.03 7.03 3 12 3 Z M9.5 9.5 C9.5 8.1 10.6 7 12 7 C13.4 7 14.5 8 14.5 9.3 C14.5 10.8 12 11.2 12 13 M12 16.5 L12 16.51',
  logout: 'M10 4 L5 4 L5 20 L10 20 M10 12 L20 12 M16 8 L20 12 L16 16',
  trash:
    'M5 7 L19 7 M10 7 L10 4 L14 4 L14 7 M7 7 L8 20 L16 20 L17 7 M10.5 11 L10.5 16 M13.5 11 L13.5 16',
  send: 'M4 12 L20 4 L14 20 L11.5 13 Z M11.5 13 L20 4',
  edit: 'M4 20 L4 16 L16 4 L20 8 L8 20 Z M13.5 6.5 L17.5 10.5',
  download: 'M12 4 L12 15 M7 11 L12 16 L17 11 M5 20 L19 20',
}

export default function Icon({ name, size = 24, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
