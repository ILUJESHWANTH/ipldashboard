import { useState, useEffect } from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

const TeamMatches = props => {
  const [isLoading, setIsLoading] = useState(true)
  const [teamData, setTeamData] = useState({})

  const { match } = props
  const { id } = match.params

  useEffect(() => {
    const getTeamMatches = async () => {
      const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
      const data = await response.json()

      const formattedData = {
        bannerUrl: data.team_banner_url,
        latestMatch: {
          umpires: data.latest_match_details.umpires,
          result: data.latest_match_details.result,
          manOfTheMatch: data.latest_match_details.man_of_the_match,
          date: data.latest_match_details.date,
          venue: data.latest_match_details.venue,
          competingTeam: data.latest_match_details.competing_team,
          competingTeamLogo: data.latest_match_details.competing_team_logo,
          firstInnings: data.latest_match_details.first_innings,
          secondInnings: data.latest_match_details.second_innings,
        },
        recentMatches: data.recent_matches.map(each => ({
          id: each.id,
          competingTeam: each.competing_team,
          competingTeamLogo: each.competing_team_logo,
          result: each.result,
          matchStatus: each.match_status,
        })),
      }

      setTeamData(formattedData)
      setIsLoading(false)
    }
    getTeamMatches()
  }, [id])

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="Oval" color="#38bdf8" height={50} width={50} />
    </div>
  )

  const renderContent = () => (
    <div className="team-matches-content">
      <img src={teamData.bannerUrl} alt="team banner" className="team-banner" />
      <h2 className="section-title gradient-text">Latest Match</h2>
      <LatestMatch matchDetails={teamData.latestMatch} />
      <h2 className="section-title gradient-text">Recent Matches</h2>
      <ul className="recent-matches-list">
        {teamData.recentMatches.map(eachMatch => (
          <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
        ))}
      </ul>
    </div>
  )

  return (
    <div className={`team-matches-container team-${id}-theme`}>
      {isLoading ? renderLoader() : renderContent()}
    </div>
  )
}

export default TeamMatches
