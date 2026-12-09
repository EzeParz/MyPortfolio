import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Header from './components/Header'
import Tecnologias from './components/Tecnologias'
import Proyectos from './components/Proyectos'
import SobreMi from './components/SobreMi'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

function App() {

  return (
     <>
      <Navbar />
      <main>
        <Header />
        <Tecnologias />
        <Proyectos />
        <SobreMi />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App
