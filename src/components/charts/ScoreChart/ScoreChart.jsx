import { useEffect, useId, useRef, useState } from 'react'
import { rangeOptions } from '../../../data.js'
import { ScoreTargetField, ScoreTargetLine } from '../ScoreTarget/ScoreTarget.jsx'
import Panel from '../../layout/Panel/Panel.jsx'
import './ScoreChart.css'

// Afmetingen in pixels, overgenomen uit Figma. De SVG tekent op 1 op 1 (zijn viewBox is zo breed als
// hij zelf is), zodat de tekst nooit meeschaalt: 12 px blijft 12 px. Een viewBox met vaste breedte
// schaalde de tekst op Resultaten naar 25 px, tegen 14 px in het ontwerp.
//
// compact = de kaart op Overzicht (Figma: Dashboard / Punten per vak): staaf 40 × 120, tekst 12 px,
//   een doorlopende doellijn met label.
// groot = de kaart op Resultaten (Figma: Resultaten · Week): staaf 72 × 220, tekst 14 px,
//   een doorlopende doellijn met label.
const GEOMETRY = {
  compact: { bar: 40, track: 120, text: 18, gap: 8, fallbackWidth: 307 },
  groot: { bar: 72, track: 220, text: 21, gap: 8, fallbackWidth: 686 },
}

// Micro-interactie 2: Week/Semester.
// Trigger: een klik op een segmentknop. Regel: de gekozen reeks wordt de actieve.
// Feedback: elke vulling groeit of krimpt met een transitie op transform (CSS, ScoreChart.css),
// de cijfers wisselen, en de beschrijving voor schermlezers wordt bijgewerkt.
export default function ScoreChart({
  scores,
  range: selectedRange,
  onRangeChange,
  showPeriodInTitle = false,
  variant = 'compact',
  target,
  onTargetChange,
}) {
  const [localRange, setLocalRange] = useState('week')
  const range = selectedRange ?? localRange
  const setRange = onRangeChange ?? setLocalRange
  const uid = useId()
  const active = rangeOptions.find((option) => option.id === range)
  const geometry = GEOMETRY[variant]
  const large = variant === 'groot'

  // De breedte van de SVG: gemeten, zodat de staven netjes over de beschikbare ruimte verdeeld worden.
  const svgRef = useRef(null)
  const labelRef = useRef(null)
  const [width, setWidth] = useState(geometry.fallbackWidth)
  const [labelWidth, setLabelWidth] = useState(80)
  useEffect(() => {
    const svg = svgRef.current
    const label = labelRef.current
    const measure = () => {
      setWidth(svg.getBoundingClientRect().width || geometry.fallbackWidth)
      setLabelWidth(label.getBoundingClientRect().width)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(svg)
    observer.observe(label)
    return () => observer.disconnect()
  }, [geometry.fallbackWidth])

  const values = scores.map((score) => ({ ...score, value: score[range] }))
  const average = Math.round(values.reduce((sum, item) => sum + item.value, 0) / values.length)
  const lowest = values.reduce((min, item) => (item.value < min.value ? item : min))
  const gap = target - lowest.value

  const description = `${active.caption}: ${values
    .map((item) => `${item.label} ${item.value} procent`)
    .join(', ')}. Gemiddeld ${average} procent, doel ${target} procent.`

  // Het doellabel krijgt zo nodig extra ruimte tussen de middelste staven.
  const { track, text, gap: space } = geometry
  const normalSlot = width / values.length
  const normalBar = Math.min(geometry.bar, normalSlot * 0.66)
  const middleGap = Math.max(0, labelWidth + 4 - (normalSlot - normalBar)) / (1 - 1 / values.length)
  const slot = (width - middleGap) / values.length
  const bar = Math.max(1, Math.min(geometry.bar, slot * 0.66))
  const edge = slot / 2
  const lineInset = edge - bar / 2
  const trackTop = text + space
  const labelY = trackTop + track + space + text / 2
  const height = trackTop + track + space + text

  return (
    <Panel
      id="resultaten"
      title={
        showPeriodInTitle ? `Punten per vak · ${active.caption.toLowerCase()}` : 'Punten per vak'
      }
      aside={
        <div className="segments" role="group" aria-label="Periode voor punten per vak">
          {rangeOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className="segment"
              aria-pressed={option.id === range}
              onClick={() => setRange(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="score-plot">
        <svg
          ref={svgRef}
          className="bars"
          data-variant={variant}
          viewBox={`0 0 ${width} ${height}`}
          height={height}
          role="img"
          aria-labelledby={`${uid}-title ${uid}-desc`}
        >
          <title id={`${uid}-title`}>Gemiddelde punten per vak</title>
          <desc id={`${uid}-desc`}>{description}</desc>

          {values.map((item, index) => {
            const cx = edge + index * slot + (index >= values.length / 2 ? middleGap : 0)
            const x = cx - bar / 2
            return (
              <g key={item.id}>
                <clipPath id={`${uid}-clip-${item.id}`}>
                  <rect x={x} y={trackTop} width={bar} height={track} rx="8" />
                </clipPath>
                <rect
                  className="bars__track"
                  x={x}
                  y={trackTop}
                  width={bar}
                  height={track}
                  rx="8"
                />
                <g clipPath={`url(#${uid}-clip-${item.id})`}>
                  <g
                    className="bars__fill"
                    data-series={item.series}
                    style={{ '--v': item.value / 100 }}
                  >
                    <rect x={x} y={trackTop} width={bar} height={track} />
                    <line
                      className="bars__boundary"
                      x1={x}
                      x2={x + bar}
                      y1={trackTop}
                      y2={trackTop}
                    />
                  </g>
                </g>
                <text
                  className="bars__value"
                  x={cx}
                  y={text / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {item.value}%
                </text>
                <text
                  className="bars__label"
                  x={cx}
                  y={labelY}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {slot < 59 ? (item.shortLabel ?? item.label) : item.label}
                </text>
              </g>
            )
          })}
        </svg>
        <ScoreTargetLine
          value={target}
          onChange={onTargetChange}
          top={trackTop}
          height={track}
          labelRef={labelRef}
          inset={lineInset}
        />
      </div>

      <div className="chart-footer">
        <p className="chart-caption" role="status">
          {active.caption} · gemiddeld {average}%
        </p>
        <ScoreTargetField value={target} onChange={onTargetChange} />
      </div>

      {large ? null : gap > 0 ? (
        <p className="insight" data-tone="warning">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 1.5 L15 14 L1 14 Z" />
          </svg>
          <span>
            {lowest.label} staat {gap} {gap === 1 ? 'procentpunt' : 'procentpunten'} onder je doel.
            Bekijk de feedback op de laatste oefening.
          </span>
        </p>
      ) : (
        <p className="insight" data-tone="success">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8.5 L6.5 12 L13 4.5" />
          </svg>
          <span>Alle vakken halen je doel van {target}%.</span>
        </p>
      )}
    </Panel>
  )
}
