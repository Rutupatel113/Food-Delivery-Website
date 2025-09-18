import React, { useState } from 'react'
import Header from '../Components/Header'
import ExploreMenu from '../Components/ExploreMenu'
import FoodDisply from '../Components/FoodDisply';
import AppDownload from '../Components/AppDownload';

const Home = () => {

    const [category, setCategory] = useState("All");

  return (
    <div className='px-[8%]'>
        <Header />
        <ExploreMenu category={category} setCategory={setCategory}/>
        <FoodDisply category={category} />
        <AppDownload/>
    </div>
  )
}

export default Home