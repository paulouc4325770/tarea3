import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listarUnidadesDidacticas,
  obtenerUnidadDidactica,
  crearUnidadDidactica,
  actualizarUnidadDidactica,
  eliminarUnidadDidactica,
} from "../api/unidadDidactica.api";
import { unidadDidacticaKeys } from "../api/unidadDidactica.keys";
import type { UnidadDidacticaDto } from "../../../types/unidadDidactica";

export function useUnidadesList() {
  return useQuery({
    queryKey: unidadDidacticaKeys.list(),
    queryFn: listarUnidadesDidacticas,
  });
}

export function useUnidadDetail(id: number) {
  return useQuery({
    queryKey: unidadDidacticaKeys.detail(id),
    queryFn: () => obtenerUnidadDidactica(id),
    enabled: !!id,
  });
}

export function useCrearUnidad() {
  const qc = useQueryClient();
  return useMutation<UnidadDidacticaDto, Error, UnidadDidacticaDto>({
    mutationFn: (dto) => crearUnidadDidactica(dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: unidadDidacticaKeys.all });
    },
  });
}

export function useActualizarUnidad(id: number) {
  const qc = useQueryClient();
  return useMutation<UnidadDidacticaDto, Error, UnidadDidacticaDto>({
    mutationFn: (dto) => actualizarUnidadDidactica(id, dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: unidadDidacticaKeys.all });
      qc.invalidateQueries({ queryKey: unidadDidacticaKeys.detail(id) });
    },
  });
}

export function useEliminarUnidad() {
  const qc = useQueryClient();
  return useMutation<boolean, Error, number>({
    mutationFn: (id) => eliminarUnidadDidactica(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: unidadDidacticaKeys.all });
    },
  });
}
