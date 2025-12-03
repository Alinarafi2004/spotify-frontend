import { createContext, useEffect, useRef , useState} from "react";
// import { songsData } from "../assets/frontend-assets/assets.js";
import axios from 'axios'

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
//we have access it in App.jsx component
    const audioRef = useRef();
    const seekBg = useRef();
    const seekBar = useRef();
//use to add admin panel
    const url = 'http://localhost:4000'
    
    //it will store data that will coming from the api

    const [songsData,setSongsData] = useState([])
    const [albumsData,setAlbumsData] = useState([])
//index no. 0 that is our first song
    const [track,setTrack] = useState(songsData[0]);
    const [playStatus,setPlayStatus] = useState(false);//whenever our project will get loaded then the state will be false so it will be paue
    const [time,setTime] = useState({
        currentTime:{
            second:0,
            minute:0

        },
        totalTime:{
            second:0,
            minute:0
        }
    })

    const play = ()=>{
        audioRef.current.play();
        setPlayStatus(true);
    }

    const pause = ()=>{
        audioRef.current.pause();
        setPlayStatus(false);
    }
//when inside the album song start playing then generate any id

const playWithId = async(id)=>{
    await songsData.map((item)=>{
        if (id === item._id) {
            setTrack(item)
        }
    })
    await audioRef.current.play();
    setPlayStatus(true);
}
//when inside the album song start playing then generate any id end

//previous song button functionality
const previous = async()=>{
   songsData.map(async(item,index)=>{
    if (track._id === item._id && index > 0) {
        await setTrack(songsData[index-1]);
        await audioRef.current.play();
        setPlayStatus(true)
    }
   })
}
//previous song button functionality end



//next song button functionality
const next = async()=>{
    songsData.map(async(item,index)=>{
    if (track._id === item._id && index < songsData.length){
        await setTrack(songsData[index+1]);
        await audioRef.current.play();
        setPlayStatus(true)
    }
   })
}
//next song button functionality end



//song ko seekbar sa thora aga ya thora peecha krna wali functionality 
const seekSong = async(e)=>{
    audioRef.current.currentTime = (e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration;
// e.nativeEvent.offsetX = mouse click ki position
// seekBg.current.offsetWidth = total width of seek bar
// audioRef.current.duration = total duration of song
    await audioRef.current.play();
    setPlayStatus(true);    
}
//song ko seekbar sa thora aga ya thora peecha krna wali functionality end

//backened link
const getSongsData = async() =>{
    try {
        const response = await axios.get(`${url}/api/song/list`)
        setSongsData(response.data.songs)
        setTrack(response.data.songs[0]);
    } catch (error) {
        
    }

}

const getAlbumsData = async () =>{
    try {
        const response = await axios.get(`${url}/api/album/list`)
        setAlbumsData(response.data.albums)
    } catch (error) {
        
    }
}
//backened link end

    useEffect(()=>{
        setTimeout(()=> {

            audioRef.current.ontimeupdate = ()=>{
                //play song seek bar moving every second
                seekBar.current.style.width = (Math.floor(audioRef.current.currentTime/audioRef.current.duration* 100)) + "%"; //suppose 1 min song hai aur 30 sec play ho chuka hai to 30/60*100=50% to seek bar ka width 50% ho jayega. + mean concat ,"%" mean one string and add percentage sign
                //End play song seek bar moving every second


                setTime({
                   currentTime:{
                   second:Math.floor(audioRef.current.currentTime%60) //we need time in seconds then use %60
                   ,
                   minute:Math.floor(audioRef.current.currentTime/60) //we need time in minutes then use /60
        },
        totalTime:{
            second:Math.floor(audioRef.current.duration%60),
            minute:Math.floor(audioRef.current.duration/60)
        }
    })
            }

        }, 1000)

    },[audioRef])



//link for backened
    useEffect(()=>{
        getSongsData();
        getAlbumsData();

    },[])

    //link for backened end


    const contextValue = {
        audioRef,
        seekBg,
        seekBar,
        track,setTrack,
        playStatus,setPlayStatus,
        time,setTime,
        play,pause,
        playWithId,
        previous,next,
        seekSong,
        songsData,
        albumsData

 

    }
  return(
    <PlayerContext.Provider value={contextValue}>
        {props.children}
        </PlayerContext.Provider>
  )
};


export default PlayerContextProvider;