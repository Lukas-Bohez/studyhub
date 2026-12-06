import { useState } from 'react'
import { courses } from '../../../data.js'
import { paths } from '../../../router.js'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import BackLink from '../../../components/navigation/BackLink/BackLink.jsx'
import ConfirmDialog from '../../../components/feedback/ConfirmDialog/ConfirmDialog.jsx'
import { CheckField, TextAreaField } from '../../../components/forms/Fields/Fields.jsx'
import Icon from '../../../components/ui/Icon/Icon.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import StatusChip from '../../../components/ui/StatusChip/StatusChip.jsx'
import NotFoundPage from '../../support/NotFound/NotFoundPage.jsx'
import '../../../styles/screens.css'

// Eén opdracht: wat er gevraagd wordt, de stappen om af te vinken, je eigen notities en de knoppen om
// hem in te dienen of te verwijderen. Een afgevinkte stap blijft bewaard zolang de pagina open is.
export default function AssignmentDetailPage({ task, onStatus, onStep, onNotes, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  if (!task) {
    return (
      <NotFoundPage what="Deze opdracht" backTo="/opdrachten" backLabel="Naar alle opdrachten" />
    )
  }

  const course = courses.find((item) => item.id === task.courseId)
  const doneSteps = task.steps.filter((step) => step.done).length
  const isDone = task.status === 'done'

  return (
    <div className="screen">
      <BackLink to="/opdrachten">Alle opdrachten</BackLink>

      <div className="detail">
        <div className="detail__main">
          <Panel
            id="opdracht-wat"
            title="Wat wordt er gevraagd?"
            aside={<StatusChip status={task.status} />}
          >
            <p className="prose">{task.description}</p>
          </Panel>

          <Panel
            id="opdracht-stappen"
            title="Stappen"
            aside={
              <span className="panel__meta" aria-live="polite">
                {doneSteps} van {task.steps.length} gedaan
              </span>
            }
          >
            <ul className="step-list">
              {task.steps.map((step) => (
                <li key={step.id}>
                  <CheckField
                    label={step.text}
                    checked={step.done}
                    onChange={() => onStep(task.id, step.id)}
                  />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel id="opdracht-notities" title="Notities">
            <TextAreaField
              label="Je eigen notities bij deze opdracht"
              hint="Ze blijven bewaard zolang je StudyHub open hebt."
              value={task.notes}
              onChange={(event) => onNotes(task.id, event.target.value)}
              rows={5}
            />
          </Panel>
        </div>

        <div className="detail__side">
          <Panel id="opdracht-gegevens" title="Gegevens">
            <dl className="facts">
              <dt>Vak</dt>
              <dd>
                {course ? <AppLink to={paths.vak(course.id)}>{course.name}</AppLink> : task.course}
              </dd>
              <dt>Deadline</dt>
              <dd>{task.due}</dd>
              <dt>Geschatte tijd</dt>
              <dd>{task.effort} uur</dd>
              {task.priority ? (
                <>
                  <dt>Prioriteit</dt>
                  <dd>{task.priority === 'hoog' ? 'Hoog' : 'Normaal'}</dd>
                </>
              ) : null}
            </dl>
            <div className="page-actions">
              {isDone ? (
                <button type="button" className="button" onClick={() => onStatus(task.id, 'todo')}>
                  Zet weer open
                </button>
              ) : (
                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => onStatus(task.id, 'done')}
                >
                  <Icon name="check" size={20} />
                  Markeer als ingediend
                </button>
              )}
              <button type="button" className="button" onClick={() => setConfirming(true)}>
                <Icon name="trash" size={20} />
                Verwijderen
              </button>
            </div>
          </Panel>
        </div>
      </div>

      <ConfirmDialog
        open={confirming}
        title="Opdracht verwijderen?"
        text={`“${task.title}” verdwijnt uit je lijst. Dit kan je niet ongedaan maken.`}
        confirmLabel="Verwijderen"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false)
          onDelete(task.id)
        }}
      />
    </div>
  )
}
