import React from 'react'
import Navbar from './conponents/Navbar/Navbar'
import Sidebar from './conponents/Sidebar/Sidebar'

const App = () => {
  return (
    <div>
      <Navbar/>
      <hr/>
      <div className="app-content">
        <Sidebar/>
      </div>
    </div>
  )
}

export default App