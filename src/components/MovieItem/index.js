// Write your code here
import Popup from 'reactjs-popup'
import {IoMdClose} from 'react-icons/io'
import ReactPlayer from 'react-player'
import './index.css'

const MovieItem = props => {
  const {item} = props
  const {thumbnailUrl, videoUrl} = item

  return (
    <>
      <Popup
        modal
        trigger={
          <button className="trigger-btn">
            <img src={thumbnailUrl} alt="thumbnail" className="thumbnail" />
          </button>
        }
      >
        {close => (
          <div className="popup-container">
            <button
              data-testid="closeButton"
              className="close-btn"
              onClick={() => close()}
            >
              <IoMdClose />
            </button>
            <div className="video">
              <ReactPlayer url={videoUrl} />
            </div>
          </div>
        )}
      </Popup>
    </>
  )
}

export default MovieItem
