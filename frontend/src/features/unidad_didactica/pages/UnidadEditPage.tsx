// src/features/unidades/pages/UnidadEditPage.tsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useUnidadDetail, useActualizarUnidad } from "../hooks/useUnidadDidactica";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { UnidadDidacticaDto } from "../../../types/unidadDidactica";

type UnidadFormValues = {
  planificacionId: number;
  titulo: string;
  proposito: string;
  inicio: string; // date input
  fin: string;    // date input
};

export function UnidadEditPage() {
  const { id } = useParams();
  const unidadId = Number(id);

  const { data, isLoading, error } = useUnidadDetail(unidadId);
  const { mutateAsync } = useActualizarUnidad(unidadId);
  const nav = useNavigate();

  const { register, handleSubmit, reset } = useForm<UnidadFormValues>();

  useEffect(() => {
    if (data) {
      reset({
        planificacionId: data.planificacionId,
        titulo: data.titulo,
        proposito: data.proposito,
        inicio: data.inicio.split("T")[0],
        fin: data.fin.split("T")[0],
      });
    }
  }, [data, reset]);

  if (isLoading) return <p>Cargando unidad...</p>;
  if (error) return <p>Error: {(error as Error).message}</p>;
  if (!data) return <p>No se encontró la unidad didáctica.</p>;

  async function onSubmit(values: UnidadFormValues) {
    const dto: UnidadDidacticaDto = {
      unidadDidacticaId: unidadId,
      ...values,
    };

    await mutateAsync(dto);
    nav("/unidades");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Editar Unidad Didáctica #{unidadId}</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          maxWidth: 380,
        }}
      >
        <label>Planificación ID</label>
        <input type="number" {...register("planificacionId")} />

        <label>Título</label>
        <input {...register("titulo")} />

        <label>Propósito</label>
        <textarea {...register("proposito")} />

        <label>Fecha de inicio</label>
        <input type="date" {...register("inicio")} />

        <label>Fecha de fin</label>
        <input type="date" {...register("fin")} />

        <button type="submit">Guardar cambios</button>
        <Link to="/unidades">Cancelar</Link>
      </form>
    </div>
  );
}
