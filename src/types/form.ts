export type FieldName = 'username' | 'email' | 'password';

export interface FormValues {
  username: string;
  email: string;
  password: string;
}

export interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
}
