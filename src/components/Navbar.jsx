import React from 'react'
import './myStyles.css'

function Navbar() {
  return (
    <div className='containerNav'>
      <a className='logo' href="/">Ezequiel Parziale</a>
      
      <ul>
        <li>
          <a href="#proyectos">Proyectos</a>
          </li>
        <li>
          <a href="#sobremi">Sobre mi</a>
          </li>
        <li>
          <a href="#contacto">Contacto</a>
          </li>
      </ul>
        
    </div>
  )
}

export default Navbar