import React, { useContext } from 'react'
import Navbar from './Navbar.jsx'
// import { albumsData } from '../assets/frontend-assets/assets.js'
import AlbumItem from './AlbumItem.jsx'
// import { songsData } from '../assets/frontend-assets/assets.js'
import SongItem from './SongItem.jsx'
import { PlayerContext } from '../context/PlayerContext.jsx'

const DisplayHome = () => {
//
  const {songsData,albumsData} = useContext(PlayerContext)
  //
  return (
    <>
      <Navbar/>
      <div className='mb-4'>

        <h1 className='my-5 font-bold text-2xl'>Featured Charts</h1>

        <div className='flex overflow-auto'>
{/* use to display all images in line 22*/}
          {albumsData.map((item,index)=>(<AlbumItem key={index} name={item.name} desc={item.desc} id={item._id} image={item.image}
          
        />
        ))}

        </div>
      </div>



      <div className='mb-4'>

        <h1 className='my-5 font-bold text-2xl'>Today's biggest hits</h1>

        <div className='flex overflow-auto'>
{/* neecha wala songs ka liyee */}
          {songsData.map((item,index)=>(<SongItem key={index} name={item.name} desc={item.desc} id={item._id} image={item.image}
        />
        ))}

        </div>
      </div>
    </>
  )
}

export default DisplayHome
