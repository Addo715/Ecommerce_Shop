import React from 'react'
import MainBanner from '../Components/MainBanner'
import Catergories from '../Components/Catergories'
import BestSeller from '../Components/BestSeller'
import BottomBanner from '../Components/BottomBanner'
import NewsLetter from '../Components/NewsLetter'
// import Footer from '../Components/Footer'

const Home = () => {
  return (
    <div className='mt-10'>
        <MainBanner/>
        <Catergories/>
        <BestSeller/>
        <BottomBanner/>
        <NewsLetter/>
        {/* <Footer/> */}
        
    </div>
  )
}

export default Home