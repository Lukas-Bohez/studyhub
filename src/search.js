import { courses, exams } from './data.js'
import { matchesAll } from './format.js'
import { paths } from './router.js'

export function getSearchResults(query, tasks, messages) {
  const q = query.trim()
  if (!q) return { groups: [], total: 0 }

  const groups = [
    {
      id: 'vakken',
      title: 'Vakken',
      items: courses
        .filter((course) => matchesAll(q, course.name, course.teacher))
        .map((course) => ({
          id: course.id,
          to: paths.vak(course.id),
          title: course.name,
          text: `${course.teacher} · ${course.moment}`,
        })),
    },
    {
      id: 'opdrachten',
      title: 'Opdrachten',
      items: tasks
        .filter((task) => matchesAll(q, task.title, task.course))
        .map((task) => ({
          id: task.id,
          to: paths.opdracht(task.id),
          title: task.title,
          text: `${task.course} · ${task.due}`,
          status: task.status,
        })),
    },
    {
      id: 'berichten',
      title: 'Berichten',
      items: messages
        .filter((message) => matchesAll(q, message.subject, message.sender, message.body.join(' ')))
        .map((message) => ({
          id: message.id,
          to: paths.bericht(message.id),
          title: message.subject,
          text: `${message.sender} · ${message.when}`,
        })),
    },
    {
      id: 'examens',
      title: 'Examens',
      items: exams
        .filter((exam) => matchesAll(q, exam.title, exam.meta))
        .map((exam) => ({
          id: exam.id,
          to: '/examens',
          title: exam.title,
          text: `${exam.day} ${exam.month} · ${exam.meta}`,
        })),
    },
  ]

  return { groups, total: groups.reduce((sum, group) => sum + group.items.length, 0) }
}
