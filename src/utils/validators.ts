export function validateUsername(value: string): string | undefined {
  if (!value || value.trim().length === 0) return 'El nombre de usuario es requerido.';
  if (value.trim().length < 3) return 'Debe tener al menos 3 caracteres.';
}

export function validateEmail(value: string): string | undefined {
  if (!value || value.trim().length === 0) return 'El correo es requerido.';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) return 'Formato de correo inválido.';
}

export function validatePassword(value: string): string | undefined {
  if (!value || value.trim().length === 0) return 'La contraseña es requerida.';
  if (value.length < 6) return 'Debe tener al menos 6 caracteres.';
  if (!/[A-Z]/.test(value)) return 'Debe incluir al menos una letra mayúscula.';
  if (!/[0-9]/.test(value)) return 'Debe incluir al menos un número.';
}
