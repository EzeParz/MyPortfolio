const cursos = [
  { nombre: 'React JS', institucion: 'Talento Tech', certificado: 'certificados/React.pdf' },
  { nombre: 'Unity 2D', institucion: 'Talento Tech', certificado: 'certificados/Unity.pdf' },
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
          <h3>Hola, soy Eze</h3>
          <p>
            ¿Te cuento algunas cosas sobre mi?
          </p>
          <p>
            Soy un fanático de los Mangas, Pelis y Series, un papa perruno que disfruta compartir tiempo con su bebe, se llama Luna por si te lo preguntabas... 😂😂😂
          </p>
          <p>
            Pero también soy alguien que disfruta aprender sobre tecnología, sobre nuevas habilidades. Por eso me entusiasma la idea de sumarme a un equipo, compartir conocimientos y mejorar dia a dia.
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
