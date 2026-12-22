import {
  type RouteObject,
  Navigate,
} from 'react-router';
import {AnalyticsPage} from "../pages/analytics-page";
import {NotFoundPage} from "../pages/not-found-page";
import {AppLayout} from "../layouts/app-layout";
import {projectLoader} from "../loaders/project-loader";
import {ProjectErrorPage} from "../pages/project-error-page";
import {LoginPage} from "../pages/login-page";
import {authLoader} from "../loaders/auth-loader";

export const routes: RouteObject[] = [
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    id: 'protected',
    path: '/',
    loader: authLoader,
    element: <AppLayout />,
    hydrateFallbackElement: <div role="status" className="shell__loading">Загрузка…</div>,
    children: [
      {
        index: true,
        element: <Navigate to="/analytics" replace />,
      },
      {
        path: 'analytics',
        element: <AnalyticsPage />,
      },
      {
        path: 'projects/:id',
        loader: projectLoader,
        errorElement: <ProjectErrorPage />,
        lazy: async () => {
          const { ProjectDetailsPage } = await import(
            '../pages/project-details-page'
            );

          return {
            Component: ProjectDetailsPage,
          };
        },
      },
      {
        path: 'projects',
        lazy: async () => {
          const { ProjectsPage } = await import(
            '../pages/projects-page'
            );

          return {
            Component: ProjectsPage,
          };
        },
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
];
