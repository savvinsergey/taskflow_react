import './login-page.css';
import { useState } from 'react';
import { Brand } from '../layouts/brand';
import { getSafeReturnUrl } from "../utils/get-safe-return-url";
import {useForm} from "react-hook-form";
import {useNavigate, useSearchParams} from "react-router";
import {loginFormSchema, LoginFormValues} from "./login-form.schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {login} from "../api/auth-api";

const getLoginErrorMessage = (error: unknown): string => {
  if (error instanceof Response) {
    switch (error.status) {
      case 401:
        return 'Неверный email или пароль';
      case 500:
        return 'Ошибка сервера';
      default:
        return 'Не удалось выполнить вход';
    }
  }

  return 'Не удалось подключиться к серверу';
}

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const submitForm = handleSubmit(
    async (values) => {
      if (isSubmitting) return;

      try {
        await login(values);

        const returnTo = getSafeReturnUrl(
          searchParams.get('returnTo')
        );

        await navigate(returnTo, { replace: true });
      } catch(error) {
        setError('root.server', {
          type: 'server',
          message: getLoginErrorMessage(error),
        });
      }
    }
  )

  return (
    <main className="login-page">
      <div className="login-page__content">
        <Brand />
        <form className="login-form" noValidate onSubmit={submitForm} aria-busy={isSubmitting}>
          <h1 className="login-form__heading">Вход в систему</h1>
          {errors.root?.server && (
            <p className="shell__alert login-form__alert" role="alert">
              {errors.root.server.message}
            </p>
          )}
          <div className="login-form__field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              className="login-form__input"
              placeholder="name@example.com"
              autoComplete="username"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              {...register('email')}
            />
            {errors.email && (
              <span className="login-form__error" id="login-email-error">{errors.email.message}</span>
            )}
          </div>
          <div className="login-form__field">
            <label htmlFor="login-password">Пароль</label>
            <div className="login-form__password">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="login-form__input"
                placeholder="Введите пароль"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
                {...register('password')}
              />
              <button type="button" className="login-form__reveal"
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                onClick={() => setShowPassword(previous => !previous)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  {showPassword && <path d="M4 4l16 16" />}
                </svg>
              </button>
            </div>
            {errors.password && (
              <span className="login-form__error" id="login-password-error">{errors.password.message}</span>
            )}
          </div>
          <button type="submit" className="login-form__submit" disabled={isSubmitting}>
            {isSubmitting ? 'Входим…' : 'Войти'}
          </button>
        </form>
      </div>
    </main>
  );
}
