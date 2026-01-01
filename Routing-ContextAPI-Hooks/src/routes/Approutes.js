import React from 'react'
import Header from '../components/common/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../components/pages/Home'
import Shop from '../components/pages/Shop'
import Footer from '../components/common/Footer'
import Login from '../components/Auth/Login'
import Register from '../components/Auth/Register'
import Aboutus from '../components/pages/Aboutus'
import Service from '../components/pages/Service'
import Blog from '../components/pages/Blog'
import Contact from '../components/pages/Contact'


function Approutes() {
  return (
    <div>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="shop" element={<Shop/>}></Route>
        <Route path="aboutus" element={<Aboutus/>}></Route>
        <Route path="service" element={<Service/>}></Route>
        <Route path="blog" element={<Blog/>}></Route>
        <Route path="contactus" element={<Contact/>}></Route>
        <Route path="login" element= {<Login/>}></Route>
        <Route path="register" element={<Register/>}></Route>
      </Routes>
      <Footer/>
      </BrowserRouter>
      
    </div>
  )
}

export default Approutes
