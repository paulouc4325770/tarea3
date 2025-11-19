// src/features/sesiones/pages/SesionCreatePage.tsx
import { useForm } from "react-hook-form";
import { useCrearSesion } from "../hooks/useSesions";
import { Link, useNavigate } from "react-router-dom";
import type { SesionDto } from "../../../types/sesion";

type SesionFormValues = {
  unidadId: number;
  titulo: string;
  fecha: string;
  proposito: string;
};

export function SesionCreatePage() {
  const { mutateAsync } = useCrearSesion();
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SesionFormValues>({
    defaultValues: {
      unidadId: 0,
      titulo: "",
      proposito: "",
      fecha: new Date().toISOString().split("T")[0],
    },
  });

  async function onSubmit(values: SesionFormValues) {
    const dto: SesionDto = {
      sesionId: 0,
      ...values,
    };

    await mutateAsync(dto);
    nav("/sesiones");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Nueva Sesión</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          maxWidth: 380,
        }}
      >
        <div>
          <label>Unidad Didáctica ID</label>
          <input
            type="number"
            {...register("unidadId", { required: true })}
          />
          {errors.unidadId && (
            <p style={{ color: "red" }}>Ingresa la Unidad Didáctica</p>
          )}
        </div>

        <div>
          <input
            placeholder="Título"
            {...register("titulo", { required: true })}
          />
          {errors.titulo && (
            <p style={{ color: "red" }}>Ingresa el título</p>
          )}
        </div>

        <div>
          <label>Fecha</label>
          <input type="date" {...register("fecha", { required: true })} />
          {errors.fecha && (
            <p style={{ color: "red" }}>Selecciona una fecha</p>
          )}
        </div>

        <div>
          <textarea
            placeholder="Propósito"
            {...register("proposito", { required: true })}
          />
          {errors.proposito && (
            <p style={{ color: "red" }}>Ingresa el propósito</p>
          )}
        </div>

        <button type="submit">Guardar</button>
        <Link to="/sesiones">Cancelar</Link>
      </form>
    </div>
  );
}
