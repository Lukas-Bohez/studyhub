import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { matchPath, resolvePath, useLocation, useNavigate, useSearchParams } from 'react-router'

// De routing zelf doet React Router (<BrowserRouter> in main.jsx, <Routes> in App.jsx).
// Deze tabel is de enige plek waar de schermen staan: App.jsx maakt er de <Route>'s van
// en usePageRoute() gebruikt dezelfde tabel om te weten welk scherm open staat.
//
// id: naam van het scherm. path: het URL-patroon (":id" is een scherm dat bij één ding hoort,
// zoals één vak of één opdracht). nav: welk menu-item actief is (null = geen).
export const SCREENS = [
  { id: 'overzicht', path: '/', nav: 'overzicht' },
  { id: 'vakken', path: '/vakken', nav: 'vakken' },
  { id: 'vak', path: '/vakken/:id', nav: 'vakken' },
  { id: 'agenda', path: '/agenda', nav: 'agenda' },
  { id: 'agenda-nieuw', path: '/agenda/nieuw', nav: 'agenda' },
  { id: 'opdrachten', path: '/opdrachten', nav: 'opdrachten' },
  { id: 'opdracht-nieuw', path: '/opdrachten/nieuw', nav: 'opdrachten' },
  { id: 'opdracht', path: '/opdrachten/:id', nav: 'opdrachten' },
  { id: 'resultaten', path: '/resultaten', nav: 'resultaten' },
  { id: 'berichten', path: '/berichten', nav: 'berichten' },
  { id: 'bericht-nieuw', path: '/berichten/nieuw', nav: 'berichten' },
  { id: 'planning', path: '/planning', nav: 'planning' },
  { id: 'examens', path: '/examens', nav: 'overzicht' },
  { id: 'meldingen', path: '/meldingen', nav: null },
  { id: 'profiel', path: '/profiel', nav: null },
  { id: 'zoeken', path: '/zoeken', nav: null },
  { id: 'help', path: '/help', nav: 'help' },
  { id: 'instellingen', path: '/instellingen', nav: 'instellingen' },
  { id: 'uitgelogd', path: '/uitgelogd', nav: null },
]

// Alle paden op één plek, zodat een link nooit met de hand getypt wordt.
export const paths = {
  home: '/',
  van: (id) => (id === 'overzicht' ? '/' : `/${id}`),
  vak: (id) => `/vakken/${id}`,
  opdracht: (id) => `/opdrachten/${id}`,
  bericht: (id) => `/berichten?open=${id}`,
  antwoord: (id) => `/berichten/nieuw?antwoord=${id}`,
  zoek: (q) => `/zoeken?q=${encodeURIComponent(q)}`,
}

// Welk scherm staat er open? Geeft id, het actieve menu-item, de :params en de ?query terug.
// "nieuw" staat in de tabel vóór ":id", zodat "/opdrachten/nieuw" niet als opdracht "nieuw" telt.
export function usePageRoute() {
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const query = Object.fromEntries(searchParams)
  for (const screen of SCREENS) {
    const match = matchPath({ path: screen.path, end: true }, pathname)
    if (match) return { id: screen.id, nav: screen.nav, params: match.params, query }
  }
  return { id: 'niet-gevonden', nav: null, params: {}, query }
}

function canAnimateView() {
  return Boolean(
    document.visibilityState === 'visible' &&
    document.startViewTransition &&
    document.documentElement.dataset.motion !== 'reduced' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
}

// Tijdens de React-update voor de native opname. Browser-terug gebruikt de CSS-ingang.
let updatingNativeView = false
export const inNativeViewUpdate = () => updatingNativeView

export function updateView(update, type = 'navigation', prepareCapture) {
  const typed = CSS.supports('selector(:active-view-transition-type(theme))')
  if (!canAnimateView() || (!typed && type !== 'navigation')) {
    update(false)
    return
  }

  const cleanCapture = prepareCapture?.()
  const commit = () => {
    updatingNativeView = true
    try {
      flushSync(() => update(true))
    } finally {
      updatingNativeView = false
      cleanCapture?.()
    }
  }
  const transition = document.startViewTransition(typed ? { update: commit, types: [type] } : commit)
  transition.ready.catch(() => {})
  return transition
}

// Gewone navigatie van React Router, maar met een view transition: snapshot van de oude pagina,
// nieuwe pagina in de DOM (flushSync), en de browser doet de overgang. Bestaat de API niet
// (of kiest de gebruiker voor minder beweging via CSS), dan wisselen we direct.
export function useViewNavigate() {
  const navigate = useNavigate()
  const { pathname, search, hash } = useLocation()
  return useCallback(
    (to, { prepareCapture, update } = {}) => {
      const target = resolvePath(to, pathname)
      const sameUrl = target.pathname === pathname && target.search === search && target.hash === hash
      if (sameUrl && !update) return
      updateView(() => {
        update?.()
        if (!sameUrl) navigate(to)
      }, 'navigation', prepareCapture)
    },
    [navigate, pathname, search, hash],
  )
}

// Een paneelwissel houdt de laatste keuze bij, ook als de browser de opname uitstelt.
export function useViewState(initial, type = 'content') {
  const [value, setValue] = useState(initial)
  const requested = useRef(initial)
  const select = (next, update) => {
    if (Object.is(next, requested.current) && !update) return
    requested.current = next
    updateView(() => {
      if (!Object.is(next, requested.current)) return
      setValue(next)
      update?.()
    }, type)
  }
  return [value, select]
}
