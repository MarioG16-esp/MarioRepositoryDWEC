import './Badge.css'

interface BadgeProps {
  count: number
}

export default function Badge({ count }: BadgeProps) {
  return (
    <span className="badge" aria-label={`${count} tareas pendientes`}>
      {count}
    </span>
  )
}