// Het opzet van een formulierscherm: het formulier links, een smalle kolom met hulp of
// context rechts. Zo staat een kort formulier nooit alleen in een brede lege pagina.
// Op een smal scherm komt de zijkolom onder het formulier (zie .detail in Screens.css).
export default function FormLayout({ side, children }) {
  return (
    <div className="detail form-layout">
      <div className="detail__main">{children}</div>
      <div className="detail__side">{side}</div>
    </div>
  )
}
