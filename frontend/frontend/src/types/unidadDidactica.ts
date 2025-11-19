export interface UnidadDidactica {
  id: number;
  titulo: string;
  descripcion?: string;
  // Agregamos campos comunes en gestión docente
  periodo?: string; 
  estado?: 'En Curso' | 'Finalizada' | 'Planificada';
}

export interface UnidadDidacticaCreacion {
  planificacionId: number; // Asumiendo que pertenece a una planificación
  titulo: string;
  descripcion: string;
}