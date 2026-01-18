import React, { useRef } from 'react'
import './VideoPlayer.css'
import video_1 from '../../assets/circular-designs.mp4'
const VideoPlayer = ({playState, setPlayState}) => {
    const player = useRef(null);
    const stopPlayer = (e) =>{
        if(e.target === player.current) {
            setPlayState(false)
        }
    }
  return (
    <div className={`video-player ${playState? '': 'hide'}`} ref={player} onClick={stopPlayer}>
        <video src={video_1} autoPlay muted  controls></video>
    </div>
  )
}

export default VideoPlayer