// Subimos dos niveles
import { api} from "../../../services/apiClient";
// Subimos dos niveles
import type { UnidadDidactica, UnidadDidacticaCreacion } from "../../../types/unidadDidactica";

export const getUnidades = async (): Promise<UnidadDidactica[]> => {
  const response = await api.get<UnidadDidactica[]>("/unidadDidactica");
  return response.data;
};

export const crearUnidad = async (data: UnidadDidacticaCreacion): Promise<UnidadDidactica> => {
  const response = await api.post<UnidadDidactica>("/unidadDidactica", data);
  return response.data;
};