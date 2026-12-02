import { useEffect, useRef } from 'react'
import './Fields.css'

const SHOW_MS = 4000

// Een korte bevestiging na een actie ("Opdracht toegevoegd"). Twee delen:
// 1. een onzichtbaar live-gebied (role="status"), zodat een schermlezer de melding voorleest;
// 2. een popover voor het oog: hij staat in de top layer, boven alles, en verdwijnt na vier seconden.
// De visuele kopie is voor schermlezers verborgen, zodat de tekst niet dubbel klinkt.
export default function Toast({ message, onDone }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!message || !element) return undefined
    if (element.showPopover && !element.matches(':popover-open')) element.showPopover()
    const timer = window.setTimeout(() => {
      if (element.hidePopover && element.matches(':popover-open')) element.hidePopover()
      onDone()
    }, SHOW_MS)
    return () => window.clearTimeout(timer)
  }, [message, onDone])

  return (
    <>
      <p className="sr-only" role="status">
        {message}
      </p>
      <div ref={ref} className="toast" popover="manual" aria-hidden="true">
        {message}
      </div>
    </>
  )
}
