import React, { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'

function App() {
  const { theme, toggleTheme} = useContext(ThemeContext)
  return (
    <div>
      <button onClick={toggleTheme}>
        {theme}
      </button>
      App
    </div>
  )
}

export default App