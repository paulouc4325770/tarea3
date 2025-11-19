import { useForm } from "react-hook-form";
import { useCrearEstudiante } from "../hooks/useEstudiantes";
import { Link, useNavigate } from "react-router-dom";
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

export function EstudianteCreatePage() {
  const { mutateAsync } = useCrearEstudiante();
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EstudianteFormValues>({
    defaultValues: {
      tipoDocumentoId: "",
      generoId: "",
      estaActivo: true,
      fechaNacimiento: new Date().toISOString().split("T")[0],
      numeroDocumento: "",
      apellidoPaterno: "",
      apellidoMaterno: "",
      nombre: "",
      nombreTutor: "",
      telefonoTutor: "",
    },
  });

  async function onSubmit(values: EstudianteFormValues) {
    const tipoDoc =
      TIPOS_DOCUMENTO.find((t) => t.id === Number(values.tipoDocumentoId)) ??
      null;

    const genero =
      GENEROS.find((g) => g.id === Number(values.generoId)) ?? null;

    const dto: EstudianteDto = {
      estudianteId: 0,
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
      <h1>Nuevo estudiante</h1>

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
          <select {...register("tipoDocumentoId", { required: true })}>
            <option value="">-- Selecciona --</option>
            {TIPOS_DOCUMENTO.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nombre}
              </option>
            ))}
          </select>
          {errors.tipoDocumentoId && (
            <p style={{ color: "red" }}>Selecciona un tipo de documento</p>
          )}
        </div>

        {/* Género */}
        <div>
          <label>Género</label>
          <select {...register("generoId", { required: true })}>
            <option value="">-- Selecciona --</option>
            {GENEROS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nombre}
              </option>
            ))}
          </select>
          {errors.generoId && (
            <p style={{ color: "red" }}>Selecciona un género</p>
          )}
        </div>

        <div>
          <input
            placeholder="Número de documento"
            {...register("numeroDocumento", { required: true })}
          />
          {errors.numeroDocumento && (
            <p style={{ color: "red" }}>Ingresa el número de documento</p>
          )}
        </div>

        <div>
          <input
            placeholder="Apellido paterno"
            {...register("apellidoPaterno", { required: true })}
          />
          {errors.apellidoPaterno && (
            <p style={{ color: "red" }}>Ingresa el apellido paterno</p>
          )}
        </div>

        <div>
          <input
            placeholder="Apellido materno"
            {...register("apellidoMaterno", { required: true })}
          />
          {errors.apellidoMaterno && (
            <p style={{ color: "red" }}>Ingresa el apellido materno</p>
          )}
        </div>

        <div>
          <input
            placeholder="Nombre"
            {...register("nombre", { required: true })}
          />
          {errors.nombre && (
            <p style={{ color: "red" }}>Ingresa el nombre</p>
          )}
        </div>

        <div>
          <label>Fecha de nacimiento</label>
          <input
            type="date"
            {...register("fechaNacimiento", { required: true })}
          />
          {errors.fechaNacimiento && (
            <p style={{ color: "red" }}>
              Selecciona la fecha de nacimiento
            </p>
          )}
        </div>

        <div>
          <input
            placeholder="Nombre del tutor"
            {...register("nombreTutor", { required: true })}
          />
          {errors.nombreTutor && (
            <p style={{ color: "red" }}>Ingresa el nombre del tutor</p>
          )}
        </div>

        <div>
          <input
            placeholder="Teléfono del tutor"
            {...register("telefonoTutor", { required: true })}
          />
          {errors.telefonoTutor && (
            <p style={{ color: "red" }}>Ingresa el teléfono del tutor</p>
          )}
        </div>

        <label>
          <input type="checkbox" {...register("estaActivo")} /> Activo
        </label>

        <button type="submit">Guardar</button>
        <Link to="/estudiantes">Cancelar</Link>
      </form>
    </div>
  );
}