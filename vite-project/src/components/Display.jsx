import React, { useEffect, useRef } from 'react'
import { Route,Routes, useLocation } from 'react-router-dom'
import DisplayHome from './DisplayHome.jsx'
import DisplayAlbum from './DisplayAlbum.jsx'
// import { albumsData } from '../assets/frontend-assets/assets.js'
import { useContext } from 'react'
import { PlayerContext } from '../context/PlayerContext.jsx'

const Display = () => {

  //
  const {albumsData} = useContext(PlayerContext)


  //
// useRef use to change color of any album background 
  const displayRef = useRef()
  const location = useLocation();

  // when isAlbum true then show album page
  const isAlbum = location.pathname.includes('album')
  // use ternary operator
 //when we open the album page and album page is not open then simply provide the empty string 
  const albumId = isAlbum ? location.pathname.split('/').pop() : "";
    //when we open the album page then get the bg colour also
  const bgColor = isAlbum && albumsData.length > 0 ? albumsData.find((x)=>(x._id == albumId)).bgColor : "#121212"
  //useEffect album ka andr ka background colour change krna ka liyee use howa hae
  useEffect(()=>{
    if(isAlbum){
      displayRef.current.style.background = `linear-gradient(${bgColor},#121212)`

    }
    else{
       displayRef.current.style.background = `#121212`
    }
  })

  return (
    //
    <div ref={displayRef} className='w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto lg:w-[75%] lg:w-[75%] lg:ml-0'>

      {
        albumsData.length > 0
        ?
        <Routes>
        <Route path='/' element={<DisplayHome />} />
        <Route path='/album/:id' element={<DisplayAlbum album={albumsData.find((x)=>(x._id == albumId))}/>} />
      </Routes>
      : null

      }

      
    </div>
  )
}

export default Display
