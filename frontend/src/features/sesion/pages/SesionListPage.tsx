import { Link } from "react-router-dom";
import { useSesionesList, useEliminarSesion } from "../hooks/useSesions";

export function SesionListPage() {
  const { data, isLoading, error } = useSesionesList();
  const eliminar = useEliminarSesion();

  if (isLoading) return <p>Cargando sesiones…</p>;
  if (error) return <p>Error: {(error as Error).message}</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Sesiones</h1>

      <Link to="/sesiones/nuevo">➕ Nueva sesión</Link>

      <table border={1} cellPadding={5} style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Unidad</th>
            <th>Título</th>
            <th>Fecha</th>
            <th>Propósito</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {data?.map((s) => (
            <tr key={s.sesionId}>
              <td>{s.sesionId}</td>
              <td>{s.unidadId}</td>
              <td>{s.titulo}</td>
              <td>{s.fecha.split("T")[0]}</td>
              <td>{s.proposito}</td>
              <td>
                <Link to={`/sesiones/${s.sesionId}`}>Editar</Link>{" "}
                <button onClick={() => eliminar.mutate(s.sesionId)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}

          {data && data.length === 0 && (
            <tr>
              <td colSpan={6}>No hay sesiones registradas.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
