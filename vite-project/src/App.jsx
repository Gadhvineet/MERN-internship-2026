import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'

import { footercomponent } from './Components/footercomponent'
import { Navbar } from './Components/Navbar'
import { Form1 } from './Forms/Form1'
import { Route, Routes } from 'react-router-dom'
function App() {
  

  return (
    <>
      <div>
        <Navbar></Navbar>
      <Routes>
        <Route path='/Form1' element = {<Form1/>}></Route>
      </Routes>
      </div>
  
    </>
  )
}

export default App
