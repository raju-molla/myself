import React from 'react'
import type { Metadata } from 'next'
import Navbar from './navbar/page'
import Hero from './hero-section/page'
import PortfolioSections from './component/PortfolioSections'
import Footer from './component/Footer'

// /east shows the same content as the home page, so point search engines there.
export const metadata: Metadata = { alternates: { canonical: '/' } }

function TampleteOne() {
  return (
    <div className="portfolio-theme">
     <Navbar/>
     <Hero />
     <PortfolioSections />
     <Footer />
    </div>

  )
}

export default TampleteOne
