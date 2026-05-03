import React from 'react'
import "../Css/Favorites.css";
import { useMovieContext } from '../Css/Context/FavoritesMovieContext';
import MovieCard from '../Components/MovieCard';
export default function Favorites() {
  const {favorites}=useMovieContext();
  if(favorites){
     return (
      <div className="favorites">
        <h2 className='fav-tax'>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }
else{
  return (
    <div className="favorites-empty">
      <h2>No Favorites Movies yet</h2>
      <p>Start adding to your favorites and they will appear</p>
    </div>
  )
}
  
}
