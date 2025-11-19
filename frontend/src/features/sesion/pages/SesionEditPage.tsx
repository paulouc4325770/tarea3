// src/features/sesiones/pages/SesionEditPage.tsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSesionDetail, useActualizarSesion } from "../hooks/useSesions";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { SesionDto } from "../../../types/sesion";

type SesionFormValues = {
  unidadId: number;
  titulo: string;
  fecha: string;      // date input
  proposito: string;
};

export function SesionEditPage() {
  const { id } = useParams();
  const sesionId = Number(id);

  const { data, isLoading, error } = useSesionDetail(sesionId);
  const { mutateAsync } = useActualizarSesion(sesionId);
  const nav = useNavigate();

  const { register, handleSubmit, reset } = useForm<SesionFormValues>();

  useEffect(() => {
    if (data) {
      reset({
        unidadId: data.unidadId,
        titulo: data.titulo,
        fecha: data.fecha.split("T")[0],
        proposito: data.proposito,
      });
    }
  }, [data, reset]);

  if (isLoading) return <p>Cargando sesión...</p>;
  if (error) return <p>Error: {(error as Error).message}</p>;
  if (!data) return <p>No se encontró la sesión.</p>;

  async function onSubmit(values: SesionFormValues) {
    const dto: SesionDto = {
      sesionId,
      ...values,
    };

    await mutateAsync(dto);
    nav("/sesiones");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Editar Sesión #{sesionId}</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          maxWidth: 380,
        }}
      >
        <label>Unidad Didáctica ID</label>
        <input type="number" {...register("unidadId")} />

        <label>Título</label>
        <input {...register("titulo")} />

        <label>Fecha</label>
        <input type="date" {...register("fecha")} />

        <label>Propósito</label>
        <textarea {...register("proposito")} />

        <button type="submit">Guardar cambios</button>
        <Link to="/sesiones">Cancelar</Link>
      </form>
    </div>
  );
}
