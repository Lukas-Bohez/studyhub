import { useEffect, useId, useRef } from 'react'
import './ConfirmDialog.css'

// Een bevestiging voor iets dat je niet zomaar terugdraait. Een echt <dialog>: showModal() zet het in de
// top layer, houdt het toetsenbord in het venster, laat Escape het sluiten en maakt de rest van de pagina
// onbereikbaar. De eerste knop (Annuleren) krijgt de focus, want de veilige keuze hoort voorop.
export default function ConfirmDialog({ open, title, text, confirmLabel, onConfirm, onCancel }) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="dialog" aria-labelledby={titleId} onClose={onCancel}>
      <h2 id={titleId} className="dialog__title">
        {title}
      </h2>
      <p className="dialog__text">{text}</p>
      <div className="dialog__actions">
        <button type="button" className="button" onClick={onCancel}>
          Annuleren
        </button>
        <button type="button" className="button button--danger" onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
