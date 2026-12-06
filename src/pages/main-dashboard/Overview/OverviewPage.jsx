import { courses, exams, scores, stats } from '../../../data.js'
import StatTile from '../../../components/dashboard/StatTile/StatTile.jsx'
import CourseSection from '../../../components/dashboard/CourseSection/CourseSection.jsx'
import AgendaCard from '../../../components/dashboard/AgendaCard/AgendaCard.jsx'
import DeadlinesCard from '../../../components/dashboard/DeadlinesCard/DeadlinesCard.jsx'
import ScoreChart from '../../../components/charts/ScoreChart/ScoreChart.jsx'
import MessagesCard from '../../../components/dashboard/MessagesCard/MessagesCard.jsx'
import ExamsCard from '../../../components/dashboard/ExamsCard/ExamsCard.jsx'
import GoalsCard from '../../../components/dashboard/GoalsCard/GoalsCard.jsx'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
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
