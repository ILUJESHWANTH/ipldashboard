import './index.css'

const MatchCard = props => {
  const { matchDetails } = props
  const { competingTeam, competingTeamLogo, result, matchStatus } = matchDetails

  const statusClass = matchStatus === 'Won' ? 'match-won-text' : 'match-lost-text'

  return (
    <li className="match-card-item glass-card">
      <div className="match-card-logo-container">
        <img
          src={competingTeamLogo}
          alt={`competing team ${competingTeam}`}
          className="match-card-logo"
        />
      </div>
      <p className="match-card-team-name">{competingTeam}</p>
      <p className="match-card-result">{result}</p>
      <p className={`match-card-status ${statusClass}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
