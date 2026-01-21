import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function HomePage() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const goRegister = () => navigate("/register");
  const goLogin = () => navigate("/login");
  const goPrivate = () => navigate("/zona-privada");

  return (
    <section className="card">
      <h1>Bienvenido a GestionPadel</h1>

      {!usuario && (
        <>
          <p>
            Como usuario anónimo puedes registrarte en la aplicación o acceder con tus credenciales.
          </p>

          <div className="home-actions">
            <button type="button" className="btn btn-primary" onClick={goRegister}>
              Registrarse
            </button>

            <button type="button" className="btn" onClick={goLogin}>
              Iniciar sesión
            </button>
          </div>
        </>
      )}

      {usuario && (
        <>
          <p>
            Has iniciado sesión como{" "}
            <strong>
              {usuario.nombre} ({usuario.tipoUsuario})
            </strong>
            .
          </p>

          <div className="home-actions">
            <button type="button" className="btn btn-primary" onClick={goPrivate}>
              Ir a zona privada
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default HomePage;
