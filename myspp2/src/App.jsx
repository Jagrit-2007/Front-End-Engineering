import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'

{/* 1. npm install --save react-router-dom => here --save is not complusory 
    2. import { BrowserRouter, Routes, Route } from "react-router-dom" 
    3. list all packages installed : npm list
    4. all package version goes in : package.json
    5. all packages are installed in : node_modules folder*/}

function App() {

  return (
    <> 
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
