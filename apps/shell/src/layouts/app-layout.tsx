import {NavLink, Outlet, useNavigation} from "react-router";

export function AppLayout() {
  const navigation = useNavigation();

  return <main className="shell">
      <header className="shell__header">
        <h1 className="shell__brand">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <rect width="34" height="34" rx="10" fill="#6156d8" />
            <path d="M9 17l5 5 11-11" fill="none" stroke="white"
                  strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          TaskFlow
        </h1>
        <nav aria-label="Основная навигация">
          <NavLink to="projects">Проекты</NavLink>
          <NavLink to="analytics">Аналитика</NavLink>
        </nav>
      </header>

      {navigation.state === 'loading' && (
        <div role="status" className="shell__loading">
          Загрузка…
        </div>
      )}

      <Outlet />

    </main>;
}
