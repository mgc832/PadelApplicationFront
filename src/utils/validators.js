export function isEmailStrict(value) {
  const email = value.trim();

  // Reglas "más exigentes" pero razonables:
  // - un solo '@'
  // - sin espacios
  // - parte local: letras/números y ._%+- (sin empezar/terminar con punto y sin ..)
  // - dominio: etiquetas separadas por puntos
  // - TLD 2..24 letras
  const re =
    /^[A-Za-z0-9](?:[A-Za-z0-9._%+-]{0,62}[A-Za-z0-9])?@(?:[A-Za-z0-9-]{1,63}\.)+[A-Za-z]{2,24}$/;

  if (!re.test(email)) return false;
  if (email.includes("..")) return false;
  if (email.startsWith(".") || email.endsWith(".")) return false;

  const parts = email.split("@");
  if (parts.length !== 2) return false;

  const [local, domain] = parts;
  if (!local || !domain) return false;

  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (domain.startsWith("-") || domain.endsWith("-")) return false;

  return true;
}

export function isEmail(value) {
  return isEmailStrict(value);
}

export function normalizeEmail(value) {
  return value.trim().toLowerCase();
}

export function isSpanishDni(value) {
  const dni = value.trim().toUpperCase();
  if (!/^\d{8}[A-Z]$/.test(dni)) return false;

  const number = parseInt(dni.slice(0, 8), 10);
  const letter = dni.slice(8);
  const letters = "TRWAGMYFPDXBNJZSQVHLCKE";

  return letters[number % 23] === letter;
}

export function isPhoneES(value) {
  const cleaned = value.replace(/[\s-]/g, "").trim();
  return /^\d{9}$/.test(cleaned);
}

export function minLength(value, n) {
  return value.trim().length >= n;
}

export function strongPassword(value) {
  // Más exigente pero razonable:
  // - 10+ chars
  // - 1 mayúscula, 1 minúscula, 1 número
  const v = value.trim();
  if (v.length < 10) return false;
  if (!/[A-Z]/.test(v)) return false;
  if (!/[a-z]/.test(v)) return false;
  if (!/\d/.test(v)) return false;
  return true;
}
