import React from 'react'
import './App.css'
import Post from './features/posts/post'
import SearchBox from './components/SearchBox'
import { FaReddit } from "react-icons/fa"

function App() {


  return (
    <div>
      {/* HEADER */}
      <header className="app-header">
        {/* Logo + titre */}
        <div className="brand">
          <FaReddit size={32} color="#ff4500" />
          <h1>Reddit Minimal</h1>
        </div>

        {/* Barre de recherche */}
        <SearchBox />
      </header>
      
      {/* CONTENU PRINCIPAL */}
      <main className="container">
       
        <Post />
      </main>
    </div>
  )
}

export default App
