import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'
import './index.css'

const teamsApiUrl = 'https://apis.ccbp.in/ipl'

const Home = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [teams, setTeams] = useState([])

  useEffect(() => {
    const getTeams = async () => {
      const response = await fetch(teamsApiUrl)
      const data = await response.json()

      const formattedTeams = data.teams.map(team => ({
        id: team.id,
        name: team.name,
        teamImageUrl: team.team_image_url,
      }))

      setTeams(formattedTeams)
      setIsLoading(false)
    }
    getTeams()
  }, [])

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="Oval" color="#38bdf8" height={50} width={50} />
    </div>
  )

  const renderTeams = () => (
    <ul className="teams-list">
      {teams.map(team => (
        <TeamCard key={team.id} team={team} />
      ))}
    </ul>
  )

  return (
    <div className="home-container">
      <div className="home-content">
        <header className="home-header">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="ipl-logo"
          />
          <h1 className="home-heading gradient-text">IPL Dashboard</h1>
        </header>
        {isLoading ? renderLoader() : renderTeams()}
      </div>
    </div>
  )
}

export default Home
