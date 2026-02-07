import { Link } from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const { team } = props
  const { id, name, teamImageUrl } = team

  return (
    <li className="team-card-item">
      <Link to={`/team-matches/${id}`} className="team-link glass-card">
        <div className="team-logo-container">
          <img src={teamImageUrl} alt={name} className="team-logo" />
        </div>
        <p className="team-name">{name}</p>
      </Link>
    </li>
  )
}

export default TeamCard
