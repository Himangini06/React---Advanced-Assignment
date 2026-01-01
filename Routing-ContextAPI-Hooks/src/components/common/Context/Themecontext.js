import React, { createContext, useState } from 'react'

export const themecont = createContext();

function Themecontext({children}) {
    const[theme,setTheme] = useState("light")

    const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <div>
      <themecont.Provider value ={{theme, toggleTheme}}>
        {children}
      </themecont.Provider>
    </div>
  )
}

export default Themecontext
