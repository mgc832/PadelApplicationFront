import React, { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUsuario } from "../api/authApi.js";
import {
  isEmailStrict,
  normalizeEmail,
  isSpanishDni,
  isPhoneES,
  minLength,
  strongPassword
} from "../utils/validators.js";

function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    email: "",
    dni: "",
    telefono: "",
    tipoUsuario: "JUGADOR",
    password: ""
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // refs para hacer focus en el primer error
  const refs = useRef({
    nombre: null,
    apellidos: null,
    email: null,
    dni: null,
    telefono: null,
    tipoUsuario: null,
    password: null
  });

  const setRef = (name) => (el) => {
    refs.current[name] = el;
  };

  const emailNormalized = useMemo(() => normalizeEmail(form.email), [form.email]);

  const validate = () => {
    const errors = {};

    if (!minLength(form.nombre, 2)) errors.nombre = "Nombre demasiado corto (mín. 2)";
    if (!minLength(form.apellidos, 2)) errors.apellidos = "Apellidos demasiado cortos (mín. 2)";

    if (!isEmailStrict(emailNormalized)) {
      errors.email = "Email no válido (ej. nombre@dominio.com)";
    }

    if (!isSpanishDni(form.dni)) errors.dni = "DNI no válido (formato o letra)";
    if (!isPhoneES(form.telefono)) errors.telefono = "Teléfono no válido (9 dígitos)";

    if (!["JUGADOR", "PROPIETARIO"].includes(form.tipoUsuario)) {
      errors.tipoUsuario = "Tipo de usuario no válido";
    }

    if (!strongPassword(form.password)) {
      errors.password = "Contraseña: mín. 10 caracteres, 1 mayúscula, 1 minúscula y 1 número";
    }

    setFieldErrors(errors);

    // focus al primer campo con error
    const firstKey = Object.keys(errors)[0];
    if (firstKey && refs.current[firstKey]) {
      refs.current[firstKey].focus();
    }

    return Object.keys(errors).length === 0;
  };

  const clearFieldError = (name) => {
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    // al tocar un campo, limpiamos su error visual
    clearFieldError(name);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validate()) {
      setError("Revisa los campos marcados.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...form,
        email: emailNormalized
      };

      await registerUsuario(payload);
      navigate("/login");
    } catch (err) {
      setError(err.message || "Error al registrar el usuario");
    } finally {
      setLoading(false);
    }
  };

  const invalid = (name) => (fieldErrors[name] ? "invalid" : "");

  return (
    <main className="main">
      <div className="card">
        <h1>Registro de usuario</h1>
        <p>Crea tu cuenta para acceder a la plataforma.</p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label>Nombre</label>
            <input
              ref={setRef("nombre")}
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className={invalid("nombre")}
              placeholder="Ej. Miguel"
            />
            {fieldErrors.nombre && <span className="field-error">{fieldErrors.nombre}</span>}
          </div>

          <div className="form-row">
            <label>Apellidos</label>
            <input
              ref={setRef("apellidos")}
              name="apellidos"
              value={form.apellidos}
              onChange={handleChange}
              className={invalid("apellidos")}
              placeholder="Ej. García Conde"
            />
            {fieldErrors.apellidos && <span className="field-error">{fieldErrors.apellidos}</span>}
          </div>

          <div className="form-row">
            <label>Email</label>
            <input
              ref={setRef("email")}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={invalid("email")}
              placeholder="nombre@dominio.com"
              autoComplete="email"
            />
            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
          </div>

          <div className="form-row">
            <label>DNI</label>
            <input
              ref={setRef("dni")}
              name="dni"
              value={form.dni}
              onChange={handleChange}
              className={invalid("dni")}
              placeholder="12345678Z"
            />
            {fieldErrors.dni && <span className="field-error">{fieldErrors.dni}</span>}
          </div>

          <div className="form-row">
            <label>Teléfono</label>
            <input
              ref={setRef("telefono")}
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              className={invalid("telefono")}
              placeholder="600123456"
              autoComplete="tel"
            />
            {fieldErrors.telefono && <span className="field-error">{fieldErrors.telefono}</span>}
          </div>

          <div className="form-row">
            <label>Tipo de usuario</label>
            <select
              ref={setRef("tipoUsuario")}
              name="tipoUsuario"
              value={form.tipoUsuario}
              onChange={handleChange}
              className={invalid("tipoUsuario")}
            >
              <option value="JUGADOR">Jugador</option>
              <option value="PROPIETARIO">Propietario</option>
            </select>
            {fieldErrors.tipoUsuario && <span className="field-error">{fieldErrors.tipoUsuario}</span>}
          </div>

          <div className="form-row">
            <label>Contraseña</label>
            <input
              ref={setRef("password")}
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className={invalid("password")}
              placeholder="Mín. 10 caracteres"
              autoComplete="new-password"
            />
            {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
          </div>

          {error && <p className="error">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Registrando..." : "Registrarse"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default RegisterPage;
