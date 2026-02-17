import React from 'react'
import Navbar from './src/components/Navbar.jsx'
import Products from './src/components/Products.jsx'
import Carts from './src/components/Carts.jsx'
import { Route, Routes } from 'react-router-dom'



const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/product" element={<Products/>} />
        <Route path="/cart" element={<Carts/>} />
      </Routes>
    </>
    
  )
}

export default App