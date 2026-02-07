import './index.css'

const LatestMatch = props => {
  const { matchDetails } = props
  const {
    competingTeam,
    date,
    venue,
    result,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = matchDetails

  return (
    <div className="latest-match-card glass-card">
      <div className="match-info">
        <h3 className="competing-team-name">{competingTeam}</h3>
        <p className="match-date">{date}</p>
        <p className="match-venue">{venue}</p>
        <p className="match-result">{result}</p>
      </div>

      <div className="match-logo-container">
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-match-logo"
        />
      </div>

      <div className="match-stats">
        <div className="stat-group">
          <p className="stat-label">First Innings</p>
          <p className="stat-value">{firstInnings}</p>
        </div>
        <div className="stat-group">
          <p className="stat-label">Second Innings</p>
          <p className="stat-value">{secondInnings}</p>
        </div>
        <div className="stat-group">
          <p className="stat-label">Man Of The Match</p>
          <p className="stat-value">{manOfTheMatch}</p>
        </div>
        <div className="stat-group">
          <p className="stat-label">Umpires</p>
          <p className="stat-value">{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
