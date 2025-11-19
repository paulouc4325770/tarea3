import { Link } from "react-router-dom";
import { useUnidadesList, useEliminarUnidad } from "../hooks/useUnidadDidactica";

export function UnidadListPage() {
  const { data, isLoading, error } = useUnidadesList();
  const eliminar = useEliminarUnidad();

  if (isLoading) return <p>Cargando unidades didácticas…</p>;
  if (error) return <p>Error: {(error as Error).message}</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Unidades Didácticas</h1>

      <Link to="/unidades/nuevo">➕ Nueva unidad</Link>

      <table border={1} cellPadding={5} style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Planificación</th>
            <th>Título</th>
            <th>Propósito</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {data?.map((u) => (
            <tr key={u.unidadDidacticaId}>
              <td>{u.unidadDidacticaId}</td>
              <td>{u.planificacionId}</td>
              <td>{u.titulo}</td>
              <td>{u.proposito}</td>
              <td>{u.inicio.split("T")[0]}</td>
              <td>{u.fin.split("T")[0]}</td>
              <td>
                <Link to={`/unidades/${u.unidadDidacticaId}`}>Editar</Link>{" "}
                <button onClick={() => eliminar.mutate(u.unidadDidacticaId)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}

          {data && data.length === 0 && (
            <tr>
              <td colSpan={7}>No hay unidades registradas.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
