import React, { createContext, useState } from 'react'
import Approutes from '../../routes/Approutes'

export const userlogin = createContext()

function AuthContext() {
    const [login,setLogin] = useState(false)
    
  return (
    <div>
      <userlogin.Provider value={{login, setLogin}}>
        <Approutes/>
      </userlogin.Provider>
    </div>
  )
}

export default AuthContext
