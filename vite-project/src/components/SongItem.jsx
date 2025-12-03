import React,{ useContext } from 'react'
import { PlayerContext } from '../context/PlayerContext.jsx';

const SongItem = ({name,image,desc,id}) => {
//in this file , playwithId function is used for in sidebar which song is clicked then that song will show in sidebar
  const {playWithId} = useContext(PlayerContext);
  return (
    <div onClick={() => playWithId(id)} className='min-w-[180px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]'>

        <img className='rounded' src={image} alt=''/>
        <p className='font-bold mt-2 mb-1'>{name}</p>
        <p className='text-slate-200 text-sm' >{desc}</p>
      
    </div>
  )
}

export default SongItem
