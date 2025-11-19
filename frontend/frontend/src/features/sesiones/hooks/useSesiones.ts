import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSesiones, crearSesion } from '../api/sesion.api';
// RUTA CORREGIDA: Subimos 3 niveles (../../..) para llegar a src/types/
import type { Sesion, SesionCreacion } from '../../../types/sesion';

// Claves de consulta para caché (sin cambios)
const SESION_KEYS = {
  all: ['sesiones'] as const,
  lists: () => [...SESION_KEYS.all, 'list'] as const,
  detail: (id: number) => [...SESION_KEYS.all, id] as const,
};

/**
 * Hook para obtener todas las Sesiones de Aprendizaje.
 */
export const useSesiones = () => {
  return useQuery<Sesion[], Error>({
    queryKey: SESION_KEYS.lists(),
    queryFn: getSesiones,
    staleTime: 10 * 60 * 1000, 
  });
};

/**
 * Hook para crear una nueva Sesión de Aprendizaje.
 */
export const useCrearSesion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SesionCreacion) => crearSesion(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SESION_KEYS.lists() });
    },
  });
};