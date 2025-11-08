import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Search from '../components/Search'
import Category from '../components/Category'
import About from '../components/About'
import Testimonial from '../components/Testimonial'

import Client from '../components/Client'
import Team from '../components/Team'
import Mee from '../components/Mee'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Search/>
        <Category/>
        <About/>
        <Testimonial/>
        <Client/>
        <Team/>
        <Mee/>
        <Footer/>


        
    </div>
  )
}

export default Home