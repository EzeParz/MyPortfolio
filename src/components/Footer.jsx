function Footer() {
  return (
    <footer className="footerPortfolio">
      <div>
        <small>© {new Date().getFullYear()} Ezequiel Parziale</small>
        <a href="#">
          Volver arriba <i className="bi bi-arrow-up" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
