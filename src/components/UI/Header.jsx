import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/country', label: 'Country' },
  { to: '/contact', label: 'Contact' },
]

const Header = () => {
  const [show, setShow] = useState(false)

  return (
    <header>
      <div className='container'>
        <div className='navbar-grid'>
          <div className='logo'>
            <NavLink to='/' onClick={() => setShow(false)}><h1>WorldAtlas</h1></NavLink>
          </div>

          <nav id='main-nav' className={show ? 'show' : ''} aria-label='Main'>
            <ul>
              {LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end} onClick={() => setShow(false)}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type='button'
            className='hamburger'
            aria-label={show ? 'Close menu' : 'Open menu'}
            aria-expanded={show}
            aria-controls='main-nav'
            onClick={() => setShow((s) => !s)}
          >
            <div></div>
            <div></div>
            <div></div>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
