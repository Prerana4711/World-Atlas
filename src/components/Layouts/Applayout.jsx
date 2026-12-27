import React from 'react'
import Header from '../UI/Header'
import Footer from '../UI/Footer'
import { Outlet, ScrollRestoration } from 'react-router-dom'
const Applayout = () => {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
      {/* New pages start at the top; Back returns to where you were. */}
      <ScrollRestoration/>
    </div>
  )
}

export default Applayout
