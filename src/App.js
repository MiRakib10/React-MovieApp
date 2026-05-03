import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Favorites from './Pages/Favorites'
import { MovieProvider } from './Css/Context/FavoritesMovieContext'


export default function App() {
  return (
    <BrowserRouter>
    <MovieProvider>
      <div>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
      </MovieProvider>
    </BrowserRouter>
  )
}