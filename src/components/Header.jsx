import React from 'react'
import HeaderTutto from '../assets/img/HeaderTutto.png'
import Perfil from '../assets/img/Perfil.png'
import './myStyles.css'


function Header() {
  return (
    <div className='containerHeader'>

      <div className='descriptionPerfil'>
        <div className='fotoypuesto'>
          <div className='containerPerfil'>
            <img className='perfil' src={Perfil} alt="" />
          </div>
          <div className='containerPuesto'>
            <h2>Front-End<br />Developer Jr.</h2>
          </div>
        </div>

        
        <div className='tecnologiasPrincipales'>
          <h3>HTML | CSS | JS | React | Firebase</h3>
          <div className='buttonHeader'>
            <a className="buttonProyectos" href='#proyectos'>
              Ver Proyectos 
              <i className="bi bi-briefcase"></i>
              </a>
            <a className="buttonCv" href={import.meta.env.BASE_URL + 'CV-Ezequiel-Parziale-Frontend-Portfolio.pdf'} target="_blank" rel="noopener noreferrer">
              Ver Cv
              <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
            </a>
          </div>
          
        </div>
      </div>

      <div className='headerTutto'>
        <img src={HeaderTutto} alt="Header con foto de TuttoQui" />
      </div>

    </div>
  )
}

export default Header