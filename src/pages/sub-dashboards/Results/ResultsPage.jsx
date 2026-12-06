import { useState } from 'react'
import { courses, rangeOptions, scores, stats } from '../../../data.js'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import Ring from '../../../components/charts/Ring/Ring.jsx'
import ScoreChart from '../../../components/charts/ScoreChart/ScoreChart.jsx'
import './ResultsPage.css'

const gapText = (value, target) => {
  const gap = value - target
  if (gap === 0) return 'precies op je doel'
  const unit = Math.abs(gap) === 1 ? 'procentpunt' : 'procentpunten'
  return gap > 0 ? `${gap} ${unit} boven je doel` : `${-gap} ${unit} onder je doel`
}

const trendText = (trend) => (trend >= 0 ? `Stijgt: +${trend}` : `Daalt: −${-trend}`)

export default function ResultsPage({ scoreTarget, onScoreTargetChange }) {
  const [range, setRange] = useState('week')
  const period = rangeOptions.find((option) => option.id === range)
  const { earned, total } = stats.credits
  const rows = scores.map((score) => ({
    ...score,
    value: score[range],
    course: courses.find((course) => course.id === score.id),
  }))

  return (
    <>
      <div className="results-row">
        <ScoreChart
          scores={scores}
          range={range}
          onRangeChange={setRange}
          target={scoreTarget}
          onTargetChange={onScoreTargetChange}
          showPeriodInTitle
          variant="groot"
        />

        <Panel id="studiepunten" title="Studiepunten">
          <div className="credits">
            <Ring fraction={earned / total} size={176} stroke={8}>
              <span className="credits__value">{earned}</span>
              <span className="credits__of">van {total} ECTS</span>
            </Ring>
            <p className="credits__text">
              {Math.round((earned / total) * 100)}% van je studiepunten dit academiejaar zijn
              behaald. Nog {total - earned} te halen in semester 2.
            </p>
          </div>
        </Panel>
      </div>

      <section className="results-table" aria-labelledby="results-title">
        <h2 id="results-title" className="results-table__title">
          Resultaten per vak · {period.label}
        </h2>
        <div className="table-card">
          <table className="table">
            <caption className="sr-only">
              {period.caption}: punten per vak ten opzichte van je doel
            </caption>
            <thead>
              <tr>
                <th scope="col">Vak</th>
                <th scope="col">Punten</th>
                <th scope="col">Ten opzichte van doel</th>
                <th scope="col">Studiepunten</th>
                <th scope="col">Trend deze week</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <th scope="row" className="table__title">
                    {row.course.name}
                  </th>
                  <td data-label="Punten">{row.value}%</td>
                  <td data-label="Ten opzichte van doel" data-below={row.value < scoreTarget}>
                    {gapText(row.value, scoreTarget)}
                  </td>
                  <td data-label="Studiepunten">{row.course.ects} ECTS</td>
                  <td data-label="Trend deze week">{trendText(row.trend)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
