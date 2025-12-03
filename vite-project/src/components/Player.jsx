import React , {useContext} from 'react'
import { assets } from '../assets/frontend-assets/assets.js'
import { PlayerContext } from '../context/PlayerContext.jsx';
// import {assets} from "../assets/assets.js"
// import {shuffle_icon} from '../assets/frontend-assets/assets.js'
// import { prev_icon } from '../assets/frontend-assets/assets.js'

const Player = () => {
  const { track , seekBg, seekBar,playStatus ,play,pause ,time,previous,next,seekSong } = useContext(PlayerContext);
  return track ?  (
    //which song is play show in sidebar 
    <div className='h-[10%] bg-black flex justify-between items-center text-white px-4'>
        <div className='hidden lg:flex items-center gap-4'>
            <img className='w-12' src={track.image} alt=""/>
            <div>
                <p>{track.name}</p>
                <p>{track.desc.slice(0,12)}</p>
            </div>
        </div>
        {/* which song is play show in sidebar end */}

        {/* it is use for seekbar */}

        <div className='flex flex-col items-center gap-1 m-auto'>
          <div className='flex gap-4'>
            <img className='w-4 cursor-pointer' src={assets.shuffle_icon} alt=''/>

            <img onClick={previous} className='w-4 cursor-pointer' src={assets.prev_icon} alt=''/>
{/* if playStatus false then show play icon */}
            {
              playStatus ? <img onClick={pause} className='w-4 cursor-pointer' src={assets.pause_icon} alt=''/> :
              <img onClick={play} className='w-4 cursor-pointer' src={assets.play_icon} alt=''/>
            }

            <img onClick={next} className='w-4 cursor-pointer' src={assets.next_icon} alt=''/>
            
            <img className='w-4 cursor-pointer' src={assets.loop_icon} alt=''/>

          </div>
          {/* it is use for seekbar end */}

          {/* it is for total kitna minutes or kitna minute hae */}

          <div className='flex items-center gap-5'>
            <p>{time.currentTime.minute} : {time.currentTime.second}</p>
            <div ref={seekBg} onClick={seekSong} className='w-[60vw] max-w-[500px] bg-gray-300 rounded-full cursor-pointer'>
              {/* This handles seek bar */}
              <hr ref={seekBar} className='h-1 border-none w-0 bg-green-800 rounded-full'/>


            </div>

            {/* it is for total kitna minutes or kitna minute hae end */}
            {/* it is for kitna minutes reh gaa or kitna minute hae */}
            <p>{time.totalTime.minute} : {time.totalTime.second}</p>
            {/* it is for kitna minutes reh gaa or kitna minute hae end */}

          </div>

        </div>
{/* right side icons */}
        <div className='hidden lg:flex items-center gap-2 opacity-75'>
          <img className='w-4' src={assets.plays_icon} alt=''/>

          <img className='w-4' src={assets.mic_icon} alt=''/>

          <img className='w-4' src={assets.queue_icon} alt=''/>

          <img className='w-4' src={assets.speaker_icon} alt=''/>

          <img className='w-4' src={assets.volume_icon} alt=''/>

          <div className='w-20 bg-slate-50 h-1 rounded'>

          </div>

          <img className='w-4' src={assets.mini_player_icon} alt=''/>

          <img className='w-4' src={assets.zoom_icon} alt=''/>

        </div>
      
    </div> 
  ) : null
}

export default Player
