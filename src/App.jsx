import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'
import Bestseller from './components/BestSeller'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Products/>
        <Bestseller/>
      </main>
      <Footer/>
    </>
  )
}

export default App