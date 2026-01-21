import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">GestionPadel</span>
        </Link>

        <nav className="nav">
          {!usuario && (
            <>
              <Link to="/register" className="nav-link">
                Registro
              </Link>
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            </>
          )}

          {usuario && (
            <>
              <span className="nav-user">
                {usuario.nombre} ({usuario.tipoUsuario})
              </span>
              <Link to="/zona-privada" className="nav-link">
                Zona privada
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost">
                Cerrar sesión
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
