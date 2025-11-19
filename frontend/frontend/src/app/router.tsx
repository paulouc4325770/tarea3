import { createBrowserRouter } from "react-router-dom";
import { EstudiantesListPage } from "../features/estudiantes/pages/EstudiantesListPage";
import { EstudianteCreatePage } from "../features/estudiantes/pages/EstudianteCreatePage";
import { EstudianteEditPage } from "../features/estudiantes/pages/EstudianteEditPage";
import { MainLayout } from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";
import UnidadDidacticaPage from "../features/unidadDidactica/pages/UnidadDidacticaPage";
import SesionPage from "../features/sesiones/pages/SesionPage";

/* export const router = createBrowserRouter([
  { path: "/", element: <EstudiantesListPage /> },
  { path: "/estudiantes", element: <EstudiantesListPage /> },
  { path: "/estudiantes/nuevo", element: <EstudianteCreatePage /> },
  { path: "/estudiantes/:id", element: <EstudianteEditPage /> },
]); */

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/estudiantes",
        element: <EstudiantesListPage />,
      },
      {
        path: "/estudiantes/nuevo",
        element: <EstudianteCreatePage />,
      },
      {
        path: "/estudiantes/:id",
        element: <EstudianteEditPage />
      },
      { path: "/unidadDidactica", element: <UnidadDidacticaPage /> },
      { path: "/sesiones", element: <SesionPage /> }, // La URL sigue siendo plural (/sesiones), lo cual es una buena práctica.
    ],
  },
]);