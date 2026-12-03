import Badge from '../atoms/Badge'
import './Header.css'

interface HeaderProps {
  pending: number
}

export default function Header({ pending }: HeaderProps) {
  return (
    <div className="header">
      <h1 className="header__title">My tasks</h1>

      <div className="header__pending">
        <span>Pending Tasks</span>
        <Badge count={pending} />
      </div>
    </div>
  )
}