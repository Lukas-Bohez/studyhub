import { courses, exams, scores, stats } from '../data.js'
import StatTile from '../components/StatTile.jsx'
import CourseSection from '../components/CourseSection.jsx'
import AgendaCard from '../components/AgendaCard.jsx'
import DeadlinesCard from '../components/DeadlinesCard.jsx'
import ScoreChart from '../components/ScoreChart.jsx'
import MessagesCard from '../components/MessagesCard.jsx'
import ExamsCard from '../components/ExamsCard.jsx'
import GoalsCard from '../components/GoalsCard.jsx'
import AppLink from '../components/AppLink.jsx'
import './OverviewPage.css'

export default function OverviewPage({
  query,
  matches,
  agenda,
  tasks,
  goals,
  onToggleGoal,
  messages,
  unread,
  openCount,
  lateCount,
  scoreTarget,
  onScoreTargetChange,
}) {
  const visibleAgenda = agenda.filter((item) => matches(query, item.title, item.place, item.type))
  const featured = tasks.filter((task) => task.featured)
  const firstUnread = messages.find((message) => !message.read)

  return (
    <div className="overview">
      <section className="grid-stats" aria-label="Samenvatting">
        <StatTile
          accent="brand"
          icon="chart"
          to="/resultaten"
          label="Studiepunten"
          value={`${stats.credits.earned} / ${stats.credits.total}`}
          hint="ECTS dit academiejaar"
        />
        <StatTile
          accent="orange"
          icon="tasks"
          to="/opdrachten"
          label="Open deadlines"
          value={String(openCount)}
          hint={lateCount ? `waarvan ${lateCount} te laat` : 'alles op schema'}
        />
        <StatTile
          accent="teal"
          icon="message"
          to="/berichten?filter=unread"
          label="Ongelezen berichten"
          value={String(unread)}
          hint={firstUnread?.sender ?? 'Alles gelezen'}
        />
        <StatTile
          accent="green"
          icon="calendar"
          to="/agenda"
          label="Aanwezigheid"
          value={`${stats.attendance.percent}%`}
          hint={`${stats.attendance.excused} gewettigde afwezigheden`}
        />
      </section>

      <div className="overview__priority">
        <AgendaCard items={visibleAgenda} />
        <DeadlinesCard deadlines={featured} courses={courses} query={query} matches={matches} />
        <ScoreChart scores={scores} target={scoreTarget} onTargetChange={onScoreTargetChange} />
      </div>

      <CourseSection courses={courses} query={query} matches={matches} />

      <div className="grid-panels overview__secondary">
        <MessagesCard items={messages.slice(0, 4)} unread={unread} />
        <ExamsCard exams={exams} />
        <GoalsCard
          goals={goals}
          onToggle={onToggleGoal}
          aside={
            <AppLink to="/planning" className="panel__link">
              Naar planning
            </AppLink>
          }
        />
      </div>
    </div>
  )
}
