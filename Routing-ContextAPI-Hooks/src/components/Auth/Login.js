import React, { useContext, useEffect, useState } from 'react'
import { userlogin } from './AuthContext'
import { useNavigate } from 'react-router-dom'

function Login() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [age, setAge] = useState("")
  const [user, setUser] = useState([])

  const { login, setLogin } = useContext(userlogin)
  const nav = useNavigate();

  useEffect(() => {
    fetch("http://localhost:2345/users")
      .then(res => res.json())
      .then(data => setUser(data))
  }, [])

  const handlelogin = (e) => {
    e.preventDefault();
    const existeduser = user.find(i => i.password == password && i.email == email)

    if (!existeduser) {
      alert("user not found")
      return;
    }
  
    alert("Login Successfull")
    setLogin(true)
    nav("/")



  }

  return (
    <div>
      <div className="container ">
        <div className="row justify-content-center">
          <div className="col-lg-10 mt-5">
            <div className='py-5'>
              <h2 className="text-center mb-4 pt-5">Get in Touch</h2>

              <form action="forms/contact.php" method="post" className="php-email-form" onSubmit={handlelogin}>
                <div className="row g-3 justify-content-center">

                  <div className='row g-3 justify-content-center'>
                    <div className="col-md-4">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-envelope" />
                          <input type="email" className="form-control" placeholder="Email Address" value={email} onChange={(e) => { setEmail(e.target.value) }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='row g-3 justify-content-center'>
                    <div className="col-md-4">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-text-left" />
                          <input type="password" className="form-control" placeholder="Set Password" value={password} onChange={(e) => { setPassword(e.target.value) }} />
                        </div>
                      </div>
                    </div>
                  </div>


                  <div className="col-12 text-center">
                    <button type="submit" className="btn btn-secondary me-2">Login</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




export default Login
