import React from 'react'
import tuttoquiinicio from '../../src/assets/img/tuttoqui.png'
import mangazeco from '../../src/assets/img/mangazeco.png'
import ofiuko from '../../src/assets/img/ofiuko.png'

function Proyectos() {
  return (
    <div className='containerProyectos'>
      <h2 className='tituloSeccionPortfolio'>Proyectos</h2>
      <div className='containerProyectos1'>
        <div className='containerProyectos2'>
          <a className="capturaProyecto" href="https://tutto-qui.vercel.app/" aria-label="Ver proyecto TuttoQui">
            <img src={tuttoquiinicio} alt="" />
            <span aria-hidden="true">Ver proyecto</span>
          </a>
          <div>
            <h3>TuttoQui</h3>
            <p>Tienda de productos congelados, frutas y verduras</p>
            <span className='etiTec'>HTML - CSS - JS - React - Firebase</span>
            <div className='accionesProyecto'>
              <a className="accionDemo" href="https://tutto-qui.vercel.app/" target="_blank" rel="noopener noreferrer">
                Sitio Web
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
              </a>
              <a href="https://github.com/EzeParz/TuttoQui" target="_blank" rel="noopener noreferrer">
                GitHub
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className='containerProyectos2'>
          <a className="capturaProyecto" href="https://mangas-red.vercel.app/" aria-label="Ver proyecto Manga Zeco">
            <img src={mangazeco} alt="" />
            <span aria-hidden="true">Ver proyecto</span>
          </a>
          <div>
            <h3>Manga Zeco</h3>
            <p>Explorador de Mangas</p>
            <span className='etiTec'>HTML - CSS - JS - Bootstrap</span>
            <div className='accionesProyecto'>
              <a className="accionDemo" href="https://mangas-red.vercel.app/" target="_blank" rel="noopener noreferrer">
                Sitio Web
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
              </a>
              <a href="https://github.com/EzeParz/Mangas" target="_blank" rel="noopener noreferrer">
                GitHub
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className='containerProyectos2'>
          <a className="capturaProyecto" href="https://new-ofiuko.vercel.app/" aria-label="Ver proyecto Ofiuko">
            <img src={ofiuko} alt="Foto de Inicio de Ofiuko" />
            <span aria-hidden="true">Ver proyecto</span>
          </a>
          <div>
            <h3>Ofiuko SRL</h3>
            <p>Sitio web para empresa de electromedicina. Aun en proceso...</p>
            <span className='etiTec'>HTML - CSS - JS</span>
            <div className='accionesProyecto'>
              <a className="accionDemo" href="https://new-ofiuko.vercel.app/" target="_blank" rel="noopener noreferrer">
                Sitio Web
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Proyectos