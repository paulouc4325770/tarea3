import { createBrowserRouter } from "react-router-dom";
import { EstudiantesListPage } from "../features/estudiantes/pages/EstudiantesListPage";
import { EstudianteCreatePage } from "../features/estudiantes/pages/EstudianteCreatePage";
import { EstudianteEditPage } from "../features/estudiantes/pages/EstudianteEditPage";
import { MainLayout } from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";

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
      }
    ],
  },
]);