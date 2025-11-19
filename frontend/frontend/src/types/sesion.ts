export interface Sesion {
  id: number;
  unidadDidacticaId: number;
  unidadDidacticaTitulo?: string; // Opcional para mostrar en tabla
  titulo: string;
  fecha: string; // ISO Date
  horasDuracion: number;
  estado: 'Realizada' | 'Pendiente' | 'Cancelada';
  contenido?: string;
}

export interface SesionCreacion {
  unidadDidacticaId: number;
  titulo: string;
  fecha: string;
  horasDuracion: number;
  contenido: string;
}