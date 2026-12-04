import { deadlineStatusLabel } from '../../../data.js'

// Het statusicoon is een tweede signaal naast de tekst: cirkel, vinkje of driehoek.
export default function StatusChip({ status }) {
  return (
    <span className="chip" data-status={status}>
      {status === 'todo' ? (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="5" />
        </svg>
      ) : status === 'done' ? (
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
      ) : (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 2 L14.5 13.5 L1.5 13.5 Z" />
        </svg>
      )}
      {deadlineStatusLabel[status]}
    </span>
  )
}
