import React from 'react'
import { useLocation } from 'react-router-dom'
import countryData from '../api/countryData.json'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatNumber } from '../utils/format'

const About = () => {
  const { pathname } = useLocation()
  // About also appears at the bottom of Home; only name the tab on its own page.
  usePageTitle(pathname === '/about' ? 'About' : '')

  return (
    <section className='section-about container'>
      <h2 className='container-title'>
        Interesting facts
        <br />
        we're proud of
      </h2>
      <div className='gradient-cards'>
        {countryData.map(({ id, countryName, capital, population, interestingFact }) => (
          <div className='card' key={id}>
            <div className='container-card bg-blue-box'>
              <p className='card-title'>{countryName}</p>
              <p><span className='card-description'>Capital:</span>{capital}</p>
              <p><span className='card-description'>Population:</span>{formatNumber(population)}</p>
              <p><span className='card-description'>Interesting Facts:</span>{interestingFact}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
