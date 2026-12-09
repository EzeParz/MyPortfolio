const cursos = [
  { nombre: 'React JS', institucion: 'Talento Tech', certificado: 'certificados/React.pdf'},
  { nombre: 'Desarrollo de Videojuegos en Unity 2D', institucion: 'Talento Tech', certificado: 'certificados/Unity.pdf' },
  { nombre: 'WordPress', institucion: 'CoderHouse', certificado: 'certificados/Wordpress.pdf' },
  { nombre: 'JavaScript', institucion: 'CoderHouse', certificado: 'certificados/Javascript.pdf' },
  { nombre: 'Desarrollo Web', institucion: 'CoderHouse', certificado: 'certificados/Desarrolloweb.pdf' },
]

function SobreMi() {
  return (
    <section id="sobremi" className="seccionPortfolio" aria-labelledby="titulo-sobremi">
      <h2 id="titulo-sobremi" className="tituloSeccionPortfolio">Sobre mí</h2>
      <div className="sobreMiContenido">
        <div className="panelPortfolio presentacionPortfolio">
          <h3>Hola, soy Ezequiel</h3>
          <p>
            Soy desarrollador Front-End Jr. y aprendo haciendo. Con MangaZeco pude juntar
            dos cosas que disfruto, el manga y el desarrollo web. Con TuttoQui me metí
            en un desafío distinto y armé una tienda con carrito y gestión de productos.
          </p>
          <p>
            Me gusta esa parte en la que una idea empieza a tomar forma en la pantalla.
            Estoy buscando mi primera oportunidad en front-end para seguir aprendiendo
            y construir en equipo.
          </p>
        </div>
        <div className="panelPortfolio">
          <h3>Formación</h3>
          <ul className="listaCursos">
            {cursos.map(({ nombre, institucion, certificado }) => (
              <li key={nombre}>
                <div>
                  <strong>{nombre}</strong>
                  <span>{institucion}</span>
                </div>
                <div className="buttonHeader">
                  <a
                    className="buttonCv"
                    href={import.meta.env.BASE_URL + certificado}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver certificado de ${nombre}`}
                  >
                    Certificado <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                  </a>

                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default SobreMi
