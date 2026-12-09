function Contacto() {
  return (
    <section id="contacto" className="seccionPortfolio" aria-labelledby="titulo-contacto">
      <div className="panelPortfolio">
        <h2 id="titulo-contacto" className="tituloSeccionPortfolio">Contacto</h2>
        <p>¿Tenés un proyecto o una oportunidad? Me encantaría conversar.</p>
        <div className="buttonHeader contactoAcciones">
          <a className="buttonProyectos" href="mailto:parzialeezequiel@gmail.com">
            <i className="bi bi-envelope" aria-hidden="true" />
            Enviar correo
          </a>
          <a className="buttonCv" href="https://www.linkedin.com/in/ezequiel-parziale-400238b2/" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-linkedin" aria-hidden="true" />
            LinkedIn
          </a>
          <a className="buttonCv" href="https://github.com/EzeParz" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-github" aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contacto
