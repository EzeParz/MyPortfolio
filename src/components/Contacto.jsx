function Contacto() {
  return (
    <section id="contacto" className="seccionPortfolio" aria-labelledby="titulo-contacto">
      <div className="panelPortfolio contactoPanel">
        <h2 id="titulo-contacto" className="tituloSeccionPortfolio">Contacto</h2>
        <p>¿Tenés un proyecto en mente o querés charlar sobre una oportunidad? Dale, Charlemos.</p>
        <div className="buttonHeader contactoAcciones">
          <a className="buttonProyectos" href="mailto:parzialeezequiel@gmail.com">
            <i className="bi bi-envelope" aria-hidden="true" />
            Correo
          </a>
          <a className="buttonCv" href="https://wa.me/5491130573900" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-whatsapp" aria-hidden="true" />
            WhatsApp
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
