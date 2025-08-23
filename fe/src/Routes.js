import { createBrowserRouter } from 'react-router-dom';

// Importando com os caminhos completos e corretos
import Layout from './pages/Layout/index.js';
import Home from './pages/Home/index.js';
import SalasPage from './pages/Salas/index.js';
import UsuariosPage from './pages/Usuarios/index.js';
import ReservasPage from './pages/Reservas/index.js';
import StatusPage from './pages/Status/index.js';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/salas', element: <SalasPage /> },
      { path: '/usuarios', element: <UsuariosPage /> },
      { path: '/reservas', element: <ReservasPage /> },
      { path: '/status', element: <StatusPage /> },
    ],
  },
]);

export default router;