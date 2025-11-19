import { api } from "../../../services/apiClient";
import type { SesionDto } from "../../../types/sesion";
import type { ResultadoOperacion } from "../../../types/resultado";

export async function listarSesiones(): Promise<SesionDto[]> {
    const r = await api.get<ResultadoOperacion<SesionDto[]>>("/sesion/listar");
    if (!r.data.exito) throw new Error(r.data.mensaje);
    return r.data.datos;
}

export async function obtenerSesion(id: number): Promise<SesionDto> {
    const r = await api.get<ResultadoOperacion<SesionDto>>(`/sesion/${id}`);
    if (!r.data.exito) throw new Error(r.data.mensaje);
    return r.data.datos;
}

export async function crearSesion(dto: SesionDto): Promise<SesionDto> {
    const r = await api.post<ResultadoOperacion<SesionDto>>("/sesion", dto);
    if (!r.data.exito) throw new Error(r.data.mensaje);
    return r.data.datos;
}

export async function actualizarSesion(id: number, dto: SesionDto): Promise<SesionDto> {
    const r = await api.put<ResultadoOperacion<SesionDto>>(`/sesion/${id}`, dto);
    if (!r.data.exito) throw new Error(r.data.mensaje);
    return r.data.datos;
}

export async function eliminarSesion(id: number): Promise<boolean> {
    const r = await api.delete<ResultadoOperacion<boolean>>(`/sesion/${id}`);
    if (!r.data.exito) throw new Error(r.data.mensaje);
    return r.data.datos;
}
