import React from 'react'
import Header from '../Components/Header'
import CategoryMenu from '../Components/CategoryMenu'
import TopUsers from '../Components/TopUsers'
import Banner from '../Components/Banner'

const Home = () => {
  return (
    <div>
      <Header/>
      <CategoryMenu/>
      <TopUsers/>
      <Banner/>
    </div>
  )
}

export default Home
