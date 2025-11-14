// Write your code here
import {Component} from 'react'
import MoviesSlider from '../MoviesSlider'
import './index.css'

class PrimeVideo extends Component {
  state = {actionMoviesList: [], comedyMovieList: []}

  componentDidMount = () => {
    this.renderList()
  }

  renderList = () => {
    const {moviesList} = this.props

    return moviesList.map(each => {
      if (each.categoryId === 'ACTION') {
        this.setState(prevState => ({
          actionMoviesList: [...prevState.actionMoviesList, each],
        }))
      } else
        this.setState(prevState => ({
          comedyMovieList: [...prevState.comedyMovieList, each],
        }))
    })
  }

  render() {
    const {actionMoviesList, comedyMovieList} = this.state

    return (
      <div className="bg-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
          alt="prime video"
          className="prime"
        />

        <MoviesSlider
          actionMoviesList={actionMoviesList}
          comedyMovieList={comedyMovieList}
        />
      </div>
    )
  }
}

export default PrimeVideo
