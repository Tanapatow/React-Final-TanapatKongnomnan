import { createBrowserRouter, Outlet } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import HealthRecordListPage from '../pages/HealthRecordListPage';
import CreateHealthRecordPage from '../pages/CreateHealthRecordPage';
import EditHealthRecordPage from '../pages/EditHealthRecordPage';
import PrivateRoute from '../components/PrivateRoute';
import { loadHealth } from '../loaders/healt.loader';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'auth',
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
        ],
      },
      {
        path: 'health-records',
        element: (
          <PrivateRoute>
            <Outlet />
          </PrivateRoute>
        ),
        children: [
          {
            index: true,
            loader: loadHealth,
            element: <HealthRecordListPage />,
          },
          { path: 'create', element: <CreateHealthRecordPage /> },
          { path: ':id/edit', element: <EditHealthRecordPage /> },
        ],
      },
    ],
  },
]);
