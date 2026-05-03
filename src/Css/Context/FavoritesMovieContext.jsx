import { useState,createContext,useContext,useEffect } from "react";

const MovieContext=createContext()

export const useMovieContext=()=>useContext(MovieContext)


export const MovieProvider=({children})=>{

    const [favorites, setFavorites] = useState([])

    useEffect(() => {
        const storedFavs=localStorage.getItem("favorites")
        if (storedFavs) {
            setFavorites(JSON.parse(storedFavs))
            
        }
     
    }, [])

    useEffect(() => {
        localStorage.setItem("favorites",JSON.stringify(favorites))

      
    }, [favorites])

    const addToFavorites=(movie)=>{
        setFavorites(prev=>[...prev,movie])

    }


    const removeFromFavorites=(movId)=>{
        setFavorites(prev=>prev.filter(movie=>movie.id!==movId))
    }
    
    const isFavorite=(movId)=>{
        return favorites.some(movie=> movie.id===movId)
    }
    const value={
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
        
    }

    return <MovieContext.Provider value={value}>
       {children} 
    </MovieContext.Provider>
 }

