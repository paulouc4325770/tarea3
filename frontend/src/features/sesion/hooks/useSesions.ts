import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listarSesiones,
  obtenerSesion,
  crearSesion,
  actualizarSesion,
  eliminarSesion,
} from "../api/sesion.api";
import { sesionKeys } from "../api/sesion.keys";
import type { SesionDto } from "../../../types/sesion";

export function useSesionesList() {
  return useQuery({
    queryKey: sesionKeys.list(),
    queryFn: listarSesiones,
  });
}

export function useSesionDetail(id: number) {
  return useQuery({
    queryKey: sesionKeys.detail(id),
    queryFn: () => obtenerSesion(id),
    enabled: !!id,
  });
}

export function useCrearSesion() {
  const qc = useQueryClient();
  return useMutation<SesionDto, Error, SesionDto>({
    mutationFn: (dto) => crearSesion(dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: sesionKeys.all });
    },
  });
}

export function useActualizarSesion(id: number) {
  const qc = useQueryClient();
  return useMutation<SesionDto, Error, SesionDto>({
    mutationFn: (dto) => actualizarSesion(id, dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: sesionKeys.all });
      qc.invalidateQueries({ queryKey: sesionKeys.detail(id) });
    },
  });
}

export function useEliminarSesion() {
  const qc = useQueryClient();
  return useMutation<boolean, Error, number>({
    mutationFn: (id) => eliminarSesion(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: sesionKeys.all });
    },
  });
}
