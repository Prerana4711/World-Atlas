import React from 'react'
import { TiArrowRightThick } from "react-icons/ti";
import { Link } from 'react-router-dom';
const HeroSection = () => {
  return (
     <main className='hero-section main'>
          <div className='container grid grid-two-cols'>
            <div className='hero-content'>
              <h1 className='heading-xl'>Explore the World</h1>
              <p className='paragraph'>
                Discover the history, culture and beauty of every nation. Search, sort and filter 250 countries and territories to find the details you need.
              </p>
              <Link to="/country" className='btn btn-darken btn-inline bg-white-box hero-cta'>
                Start Exploring <TiArrowRightThick aria-hidden='true' />
              </Link>

            </div>
            <div className='hero-image'>
              <img src="/world.jpg" alt='A globe showing the continents' className='banner-image'/>
            </div>
          </div>
    
        </main>
  )
}

export default HeroSection
