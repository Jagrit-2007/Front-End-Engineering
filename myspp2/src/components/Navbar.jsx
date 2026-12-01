import React from 'react'
import {Link} from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      <>
      <nav classname="main-nav">
        <Link to="/">Home</Link> <br></br>
        <Link to="/About">About Us</Link> <br></br>
        <Link to="/Contact">Contact</Link> <br></br>
      </nav>
      </>
    </div>
  )
}
