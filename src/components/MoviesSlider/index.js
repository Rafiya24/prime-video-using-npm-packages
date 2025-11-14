// Write your code here
import Slider from 'react-slick'
import MovieItem from '../MovieItem'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import './index.css'

const MoviesSlider = props => {
  const {actionMoviesList, comedyMovieList} = props
  console.log(actionMoviesList, comedyMovieList)

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    arrows: true,
  }

  return (
    <div className="btm-container">
      <h1 className="heading">Action Movies</h1>
      <div className="container">
        <Slider {...settings} className="slider-container">
          {actionMoviesList.map(each => (
            <div>
              <MovieItem item={each} />
            </div>
          ))}
        </Slider>
      </div>
      <h1 className="heading">Comedy Movies</h1>
      <div className="container">
        <Slider {...settings} className="slider-container">
          {comedyMovieList.map(each => (
            <div>
              <MovieItem item={each} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  )
}

export default MoviesSlider
