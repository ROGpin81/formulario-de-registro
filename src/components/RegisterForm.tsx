import React from 'react';
import Input from './Input';
import Alert from './Alert';
import { useRegisterForm } from '../hooks/useRegisterForm';

export default function RegisterForm() {
  const {
    values, errors, touched,
    isValid, successMessage,
    handleChange, handleBlur, handleSubmit,
  } = useRegisterForm();

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col gap-5"
      >
        <h1 className="text-2xl font-semibold tracking-tight">Crear cuenta</h1>
        <p className="text-sm text-gray-500">Completa tus datos para registrarte.</p>

        {/* Usuario */}
        <Input
          label="Nombre de usuario"
          name="username"
          placeholder="p. ej. roger_pm"
          value={values.username}
          onChange={(e) => handleChange('username', e.target.value)}
          onBlur={() => handleBlur('username')}
          error={touched.username ? errors.username : undefined}
        />

        {/* Email */}
        <Input
          label="Correo electrónico"
          name="email"
          type="email"
          placeholder="tu@correo.com"
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          error={touched.email ? errors.email : undefined}
        />

        {/* Password */}
        <Input
          label="Contraseña"
          name="password"
          type="password"
          placeholder="Mín. 6, 1 mayúscula y 1 número"
          value={values.password}
          onChange={(e) => handleChange('password', e.target.value)}
          onBlur={() => handleBlur('password')}
          error={touched.password ? errors.password : undefined}
        />

        <button
          type="submit"
          disabled={!isValid}
          className={`rounded-lg px-4 py-2 font-medium transition
            ${isValid
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
        >
          Registrar
        </button>

        {successMessage && (
          <Alert variant="success" className="mt-2">
            {successMessage}
          </Alert>
        )}

        <div className="text-xs text-gray-400">
          * El botón se habilita cuando todos los campos son válidos.
        </div>
      </form>
    </div>
  );
}
