import React from 'react'
import './App.css'
import Post from './features/posts/post'
import SearchBox from './components/SearchBox'
function App() {
  

  return (
    <main className="container">
      <h1> Best posts </h1>
       <SearchBox />
      <Post/>
    </main>
  )
}

export default App
