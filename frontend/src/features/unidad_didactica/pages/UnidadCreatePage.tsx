// src/features/unidades/pages/UnidadCreatePage.tsx
import { useForm } from "react-hook-form";
import { useCrearUnidad } from "../hooks/useUnidadDidactica";
import { Link, useNavigate } from "react-router-dom";
import type { UnidadDidacticaDto } from "../../../types/unidadDidactica";

type UnidadFormValues = {
  planificacionId: number;
  titulo: string;
  proposito: string;
  inicio: string;
  fin: string;
};

export function UnidadCreatePage() {
  const { mutateAsync } = useCrearUnidad();
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UnidadFormValues>({
    defaultValues: {
      planificacionId: 0,
      titulo: "",
      proposito: "",
      inicio: new Date().toISOString().split("T")[0],
      fin: new Date().toISOString().split("T")[0],
    },
  });

  async function onSubmit(values: UnidadFormValues) {
    const dto: UnidadDidacticaDto = {
      unidadDidacticaId: 0,
      ...values,
    };

    await mutateAsync(dto);
    nav("/unidades");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Nueva Unidad Didáctica</h1>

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
          <label>Planificación ID</label>
          <input
            type="number"
            {...register("planificacionId", { required: true })}
          />
          {errors.planificacionId && (
            <p style={{ color: "red" }}>Ingresa el ID de planificación</p>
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
          <textarea
            placeholder="Propósito"
            {...register("proposito", { required: true })}
          />
          {errors.proposito && (
            <p style={{ color: "red" }}>Ingresa el propósito</p>
          )}
        </div>

        <div>
          <label>Fecha de inicio</label>
          <input type="date" {...register("inicio", { required: true })} />
          {errors.inicio && (
            <p style={{ color: "red" }}>Selecciona una fecha de inicio</p>
          )}
        </div>

        <div>
          <label>Fecha de fin</label>
          <input type="date" {...register("fin", { required: true })} />
          {errors.fin && (
            <p style={{ color: "red" }}>Selecciona una fecha de fin</p>
          )}
        </div>

        <button type="submit">Guardar</button>
        <Link to="/unidades">Cancelar</Link>
      </form>
    </div>
  );
}
