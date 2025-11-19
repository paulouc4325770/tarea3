import { Link } from "react-router-dom";
import { useEstudiantesList, useEliminarEstudiante } from "../hooks/useEstudiantes";

export function EstudiantesListPage() {
  const { data, isLoading, error } = useEstudiantesList();
  const eliminar = useEliminarEstudiante();

  if (isLoading) return <p>Cargando estudiantes…</p>;
  if (error) return <p>Error: {(error as Error).message}</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Estudiantes</h1>

      <Link to="/estudiantes/nuevo">➕ Nuevo estudiante</Link>

      <table border={1} cellPadding={5} style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre completo</th>
            <th>Documento</th>
            <th>Género</th>
            <th>Tutor</th>
            <th>Activo</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data?.map((e) => (
            <tr key={e.estudianteId}>
              <td>{e.estudianteId}</td>
              <td>{e.apellidoPaterno} {e.apellidoMaterno} {e.nombre}</td>
              <td>{e.tipoDocumentoDto?.nombre} {e.numeroDocumento}</td>
              <td>{e.genero?.nombre}</td>
              <td>{e.nombreTutor}</td>
              <td>{e.estaActivo ? "Sí" : "No"}</td>
              <td>
                <Link to={`/estudiantes/${e.estudianteId}`}>Editar</Link>{" "}
                <button onClick={() => eliminar.mutate(e.estudianteId)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
          {data && data.length === 0 && (
            <tr>
              <td colSpan={7}>No hay estudiantes.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}