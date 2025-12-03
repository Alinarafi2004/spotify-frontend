import React, { useContext } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Player from './components/Player.jsx'
import Display from './components/Display.jsx'
import { PlayerContext } from './context/PlayerContext.jsx'


const App = () => {
  // to access that Context
  const {audioRef,track,songsData} = useContext(PlayerContext)
  return (
    //background colour
    <div className='h-screen bg-black'>
      {
        songsData.length !== 0
        ? <>
        <div className='h-[90%] flex'>
        <Sidebar />
        <Display/>
      </div>

      <Player/>
        </>
        : null
      }
      <audio ref={audioRef} src={track ? track.file :""} preload='auto'></audio>
      

      
    </div>
  )
}

export default App

//S
//s
//x
//X