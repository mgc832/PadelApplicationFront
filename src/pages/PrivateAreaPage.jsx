import React from "react";
import { useAuth } from "../context/AuthContext.jsx";

function PrivateAreaPage() {
  const { usuario } = useAuth();

  return (
    <main className="main">
      <div className="card">
        <h1>Zona privada</h1>
        <p>
          Has accedido correctamente. {usuario ? (
            <>
              Sesión iniciada como <strong>{usuario.nombre}</strong> ({usuario.tipoUsuario}).
            </>
          ) : (
            "Sesión iniciada."
          )}
        </p>

        <p style={{ opacity: 0.8 }}>
          Aquí irán las funcionalidades privadas (p. ej., añadir club, gestionar clubes, etc.).
        </p>
      </div>
    </main>
  );
}

export default PrivateAreaPage;
