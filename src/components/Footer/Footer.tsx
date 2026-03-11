import "./Footer.scss";

function Footer() {
  return (
    <footer className="app-footer">
      <div className="app-footer__content">
        <div className="app-footer__brand">
          <h3>Minha Aplicação</h3>
          <p>Gestão de Usuários</p>
        </div>
      </div>

      <div className="app-footer__bottom">
        © {new Date().getFullYear()} Minha Aplicação. Todos os direitos
        reservados.
      </div>
    </footer>
  );
}

export default Footer;
