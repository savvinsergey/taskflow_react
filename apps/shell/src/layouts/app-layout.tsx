import { Brand } from './brand';
import {NavLink, Outlet, useLoaderData, useNavigate, useNavigation} from "react-router";
import {authLoader} from "../loaders/auth-loader";
import {useState} from "react";
import {logout} from "../api/auth-api";
import {useProjectsSocket} from "../hooks/use-projects-socket";
import {ConnectionIndicator} from "../components/connection-indicator";

export function AppLayout() {
  const navigation = useNavigation();
  const navigate = useNavigate()
  const user = useLoaderData<typeof authLoader>();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const { status, attempt, reconnect } = useProjectsSocket();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      await logout();

      await navigate('/login', { replace: true })
    } catch(error: unknown) {
      setLogoutError("Не удалось завершить сессию. Попробуйте ещё раз");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return <main className="shell">
    <header className="shell__header">
      <h1 className="shell__title"><Brand /></h1>
      <nav className="shell__nav" aria-label="Основная навигация">
        <NavLink to="projects">Проекты</NavLink>
        <NavLink to="analytics">Аналитика</NavLink>
      </nav>
      <div className="shell__user">
        <span className="shell__avatar" aria-hidden="true">
          {user.name.trim().slice(0, 1).toUpperCase()}
        </span>
        <span className="shell__username" title={user.name}>
          {user.name}
        </span>
        <ConnectionIndicator
          attempt={attempt}
          status={status}
          onReconnect={reconnect}
        />
        <button className="shell__logout" type="button" disabled={isLoggingOut}
          aria-busy={isLoggingOut} onClick={handleLogout}>
          {!isLoggingOut && (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 4H4v16h6M10 12h11m-5-5 5 5-5 5" />
            </svg>
          )}
          {isLoggingOut ? 'Выходим…' : 'Выйти'}
        </button>
      </div>
    </header>

    {navigation.state === 'loading' && (
      <div role="status" className="shell__loading">
        Загрузка…
      </div>
    )}
    {logoutError !== null && (
      <div role="alert" className="shell__alert shell__alert--logout">
        {logoutError}
      </div>
    )}

    <Outlet/>

  </main>;
}
