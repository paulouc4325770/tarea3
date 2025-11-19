// src/features/estudiantes/pages/EstudianteEditPage.tsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useEstudianteDetail, useActualizarEstudiante } from "../hooks/useEstudiantes";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { EstudianteDto } from "../../../types/estudiante";
import { TIPOS_DOCUMENTO, GENEROS } from "../../../data/catalogos";

type EstudianteFormValues = {
  tipoDocumentoId: string;
  generoId: string;
  numeroDocumento: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  nombre: string;
  fechaNacimiento: string;
  nombreTutor: string;
  telefonoTutor: string;
  estaActivo: boolean;
};

export function EstudianteEditPage() {
  const { id } = useParams();
  const estudianteId = Number(id);

  const { data, isLoading, error } = useEstudianteDetail(estudianteId);
  const { mutateAsync } = useActualizarEstudiante(estudianteId);
  const nav = useNavigate();

  const { register, handleSubmit, reset } = useForm<EstudianteFormValues>();

  useEffect(() => {
    if (data) {
      const fecha = data.fechaNacimiento
        ? new Date(data.fechaNacimiento).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0];

      reset({
        tipoDocumentoId: data.tipoDocumentoDto
          ? String(data.tipoDocumentoDto.id)
          : "",
        generoId: data.genero ? String(data.genero.id) : "",
        numeroDocumento: data.numeroDocumento,
        apellidoPaterno: data.apellidoPaterno,
        apellidoMaterno: data.apellidoMaterno,
        nombre: data.nombre,
        fechaNacimiento: fecha,
        nombreTutor: data.nombreTutor,
        telefonoTutor: data.telefonoTutor,
        estaActivo: data.estaActivo,
      });
    }
  }, [data, reset]);

  if (isLoading) return <p>Cargando estudiante…</p>;
  if (error) return <p>Error: {(error as Error).message}</p>;
  if (!data) return <p>No se encontró el estudiante.</p>;

  async function onSubmit(values: EstudianteFormValues) {
    if (!data) return;

    const tipoDoc = TIPOS_DOCUMENTO.find(
      (t) => t.id === Number(values.tipoDocumentoId)
    ) ?? null;

    const genero = GENEROS.find(
      (g) => g.id === Number(values.generoId)
    ) ?? null;

    const dto: EstudianteDto = {
      estudianteId,
      tipoDocumentoDto: tipoDoc,
      genero,
      numeroDocumento: values.numeroDocumento,
      apellidoPaterno: values.apellidoPaterno,
      apellidoMaterno: values.apellidoMaterno,
      nombre: values.nombre,
      fechaNacimiento: values.fechaNacimiento,
      nombreTutor: values.nombreTutor,
      telefonoTutor: values.telefonoTutor,
      estaActivo: values.estaActivo,
    };

    await mutateAsync(dto);
    nav("/estudiantes");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Editar estudiante #{estudianteId}</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          maxWidth: 380,
        }}
      >
        {/* Tipo de documento */}
        <div>
          <label>Tipo de documento</label>
          <select {...register("tipoDocumentoId")}>
            <option value="">-- Selecciona --</option>
            {TIPOS_DOCUMENTO.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nombre}
              </option>
            ))}
          </select>
        </div>

        {/* Género */}
        <div>
          <label>Género</label>
          <select {...register("generoId")}>
            <option value="">-- Selecciona --</option>
            {GENEROS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nombre}
              </option>
            ))}
          </select>
        </div>

        <input placeholder="Número de documento" {...register("numeroDocumento")} />
        <input placeholder="Apellido paterno" {...register("apellidoPaterno")} />
        <input placeholder="Apellido materno" {...register("apellidoMaterno")} />
        <input placeholder="Nombre" {...register("nombre")} />

        <label>Fecha de nacimiento</label>
        <input type="date" {...register("fechaNacimiento")} />

        <input placeholder="Nombre tutor" {...register("nombreTutor")} />
        <input placeholder="Teléfono tutor" {...register("telefonoTutor")} />

        <label>
          <input type="checkbox" {...register("estaActivo")} /> Activo
        </label>

        <button type="submit">Guardar cambios</button>
        <Link to="/estudiantes">Cancelar</Link>
      </form>
    </div>
  );
}