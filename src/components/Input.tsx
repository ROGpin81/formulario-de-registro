import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
}

export default function Input({ label, name, error, ...rest }: InputProps) {
  const id = `input-${name}`;
  const hasError = Boolean(error);

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-800">
        {label}
      </label>

      <input
        id={id}
        name={name}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
        className={`rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500
          ${hasError ? 'border-red-400' : 'border-gray-300'}`}
        {...rest}
      />

      {hasError && (
        <p id={`${id}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
