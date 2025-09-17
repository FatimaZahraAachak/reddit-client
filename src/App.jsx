import React from 'react'
import './App.css'
import Post from './features/Posts/Posts'

function App() {
  

  return (
    <main style={{maxWidth:720,margin:"40px auto",padding:"0 16px"}}>
      <h1> Best posts </h1>
      <Post/>
    </main>
  )
}

export default App
