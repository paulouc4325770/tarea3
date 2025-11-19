import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUnidades, crearUnidad } from '../api/unidadDidactica.api';
// RUTA CORREGIDA: Subimos 3 niveles (../../..) para llegar a src/types/
import type { UnidadDidactica, UnidadDidacticaCreacion } from '../../../types/unidadDidactica';

// Claves de consulta para caché (sin cambios)
const UNIDAD_KEYS = {
  all: ['unidadesDidacticas'] as const,
  lists: () => [...UNIDAD_KEYS.all, 'list'] as const,
};

/**
 * Hook para obtener todas las Unidades Didácticas.
 */
export const useUnidadesDidacticas = () => {
  return useQuery<UnidadDidactica[], Error>({
    queryKey: UNIDAD_KEYS.lists(),
    queryFn: getUnidades,
  });
};

/**
 * Hook para crear una nueva Unidad Didáctica.
 */
export const useCrearUnidad = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UnidadDidacticaCreacion) => crearUnidad(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: UNIDAD_KEYS.lists() });
    },
  });
};