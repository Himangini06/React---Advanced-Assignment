import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { userlogin } from '../Auth/AuthContext'
import { themecont } from './Context/Themecontext'
import { FaMoon, FaSun } from 'react-icons/fa'

function Header() {
  const {login,setLogin} = useContext(userlogin)
  const {theme, toggleTheme} = useContext(themecont)

  const handlelogout = ()=>{
    setLogin(false)
    alert("Logged out successfully!")
  }
  return (
    <div>
     <nav className="custom-navbar navbar navbar navbar-expand-md navbar-dark bg-dark" arial-label="Furni navigation bar">
  <div className="container">
    <a className="navbar-brand" href="index.html">Furni<span>.</span></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsFurni" aria-controls="navbarsFurni" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarsFurni">
      <ul className="custom-navbar-nav navbar-nav ms-auto mb-2 mb-md-0">

        <li>
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li><Link to="shop" className="nav-link">Shop</Link></li>
        <li><Link to="aboutus" className="nav-link">About us</Link></li>
        <li><Link to="service" className="nav-link">Services</Link></li>
        <li><Link to="blog" className="nav-link">Blog</Link></li>
        <li><Link to="contactus" className="nav-link">Contact us</Link></li>
      </ul>
      <ul className="custom-navbar-cta navbar-nav mb-2 mb-md-0 ms-5">
        {/* <li><Link to="login"><img src="images/user.svg" title="Login" /></Link></li> */}
    
        {
          (login)
          ?
          <button className="btn btn-secondary me-2" onClick={handlelogout}>Logout</button>
          :
          <>
          <li><a className="nav-link" href="cart.html"><img src="images/cart.svg" /></a></li>
          <li><Link className="btn btn-primary" to="Register">Register</Link></li>
          <li><Link className="btn btn-secondary me-4" to="login">Login</Link></li>
          </>
          
        }
      </ul>

      <div
          onClick={toggleTheme}
          style={{ cursor: "pointer", fontSize: "21px", color : "white" }}
        >
          {theme === "light" ? <FaMoon /> : <FaSun/>}
        </div>
    </div>
  </div>
</nav>

    </div>
  )
}

export default Header
