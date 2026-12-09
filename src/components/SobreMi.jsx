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
            Soy de Lanús y me gusta aprender haciendo. MangaZeco nació de mis ganas
            de armar un sitio donde pudiera explorar mangas. Con TuttoQui me propuse
            un desafío distinto: hacer una tienda con carrito y un panel para gestionar
            los productos.
          </p>
          <p>
            En mi trabajo administrativo aprendí a organizar información, prestar
            atención a los detalles y coordinar con otras personas. Hoy busco mi primera
            oportunidad como desarrollador Front-End Jr., donde pueda aportar esa forma
            de trabajar y seguir aprendiendo en equipo.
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
