// Subimos dos niveles
import { api} from "../../../services/apiClient";
// Subimos dos niveles
import type { Sesion, SesionCreacion } from "../../../types/sesion";

export const getSesiones = async (): Promise<Sesion[]> => {
  const response = await api.get<Sesion[]>("/sesion");
  return response.data;
};

export const getSesionesPorUnidad = async (unidadId: number): Promise<Sesion[]> => {
  const response = await api.get<Sesion[]>(`/sesion/unidad/${unidadId}`);
  return response.data;
};

export const crearSesion = async (data: SesionCreacion): Promise<Sesion> => {
  const response = await api.post<Sesion>("/sesion", data);
  return response.data;
};