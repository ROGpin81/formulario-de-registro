import { useState } from 'react';
import type { FieldName, FormErrors, FormValues } from '../types/form';
import { validateUsername, validateEmail, validatePassword } from '../utils/validators';

const initialValues: FormValues = {
  username: '',
  email: '',
  password: '',
};

export function useRegisterForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    username: false, email: false, password: false,
  });
  const [successMessage, setSuccessMessage] = useState<string>('');

  function validateField(name: FieldName, value: string): string | undefined {
    switch (name) {
      case 'username': return validateUsername(value);
      case 'email': return validateEmail(value);
      case 'password': return validatePassword(value);
    }
  }

  function handleChange(name: FieldName, value: string) {
    setValues(prev => ({ ...prev, [name]: value }));
    // validación en tiempo real
    const err = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: err }));
  }

  function handleBlur(name: FieldName) {
    setTouched(prev => ({ ...prev, [name]: true }));
    const err = validateField(name, values[name]);
    setErrors(prev => ({ ...prev, [name]: err }));
  }

  const isValid =
    !validateUsername(values.username) &&
    !validateEmail(values.email) &&
    !validatePassword(values.password);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // toca todos para mostrar errores si hay
    setTouched({ username: true, email: true, password: true });

    if (!isValid) return;

    // Simulación de “registro exitoso”
    setSuccessMessage('');
    await new Promise(r => setTimeout(r, 500));
    setSuccessMessage(`¡Registro exitoso! ¡Bienvenido, ${values.username}!`);

    // limpiar formulario:
    // setValues
  }

  return {
    values, errors, touched,
    isValid, successMessage,
    handleChange, handleBlur, handleSubmit,
  };
}
