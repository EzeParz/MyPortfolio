import {
  SiBootstrap,
  SiCss,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiUnity,
  SiWordpress,
} from 'react-icons/si'
import { TbApi, TbBrandCSharp } from 'react-icons/tb'
import './myStyles.css'

const tecnologias = [
  { nombre: 'HTML', Icono: SiHtml5, color: '#f06529' },
  { nombre: 'CSS', Icono: SiCss, color: '#a487f4' },
  { nombre: 'JavaScript', Icono: SiJavascript, color: '#f7df1e' },
  { nombre: 'React', Icono: SiReact, color: '#61dafb' },
  { nombre: 'Firebase', Icono: SiFirebase, color: '#ffca28', mostrarNombre: true },
  { nombre: 'APIs REST', Icono: TbApi, color: 'var(--acento)', mostrarNombre: true },
  { nombre: 'Bootstrap', Icono: SiBootstrap, color: '#af84ff' },
  { nombre: 'Git', Icono: SiGit, color: '#f46b54' },
  { nombre: 'GitHub', Icono: SiGithub, color: 'var(--texto)' },
  { nombre: 'Unity 2D', Icono: SiUnity, color: 'var(--texto)', mostrarNombre: true },
  { nombre: 'WordPress', Icono: SiWordpress, color: '#70b7e0', mostrarNombre: true },
  { nombre: 'C#', Icono: TbBrandCSharp, color: '#be91ff' },
]

function Tecnologias() {
  return (
    <section id='proyectos' className="franjaTecnologias" aria-labelledby="titulo-tecnologias">
      <div className="franjaTecnologiasContenido">

        <ul>
          <h2 id="titulo-tecnologias">Tecnologías</h2>
          {tecnologias.map(({ nombre, Icono, color, mostrarNombre }) => (
            <li key={nombre} title={mostrarNombre ? undefined : nombre}>
              <Icono className="iconoTecnologia" color={color} aria-hidden="true" />
              <span className={mostrarNombre ? undefined : 'nombreTecnologiaOculto'}>
                {nombre}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Tecnologias
