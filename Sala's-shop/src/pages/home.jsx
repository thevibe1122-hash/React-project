import React from 'react'
import { Link } from 'react-router-dom'


export default function Home() {
  return (
    <div className='home-container'>
    <h1>Welcome to Gym suppliment store</h1>
      <div className='home'>
        <img src="src\assets\20250712_144243.jpg"  />
        <Link to="/product">
       <button className='View'> View all products</button>
        </Link>

      </div> 
    </div>
  )
}
