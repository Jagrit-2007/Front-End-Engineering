import React from 'react'
import {Link} from "react-router-dom"
export default function Navbar(props) {
  return (
    <div>
      <>
      <nav className='mainNav'>
        <span>Home</span>
        <span>About-us</span>
        <span>Contact-us</span>
        <span>Users-list</span>
        <Link to="/greet">Greet-user</Link>
      </nav>
      </>
    </div>
  )
}
