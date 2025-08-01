import React from 'react'
import { NavLink } from 'react-router-dom'
import './nav.css'

function Nav() {
  return (
    <div className='nv1'>
      <nav>
        <NavLink to={"/"}><li>Home</li></NavLink>
        <NavLink to={"/cart"}><li>Cart</li></NavLink>

      </nav>
    </div>
  )
}

export default Nav
