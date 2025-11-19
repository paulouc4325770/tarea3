using BitacoraDocente.Dominio.Modelo;
using BitacoraDocente.Intercambio.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BitacoraDocente.Dominio.Extensiones
{
    public static class PlanificacionExtension
    {
        public static PlanificacionDto toDto(this Planificacion entidad)
        {
            PlanificacionDto dto = new PlanificacionDto();

            dto.PlanificacionId = entidad.PlanificacionId;
            dto.AreaCurricularId = entidad.AreaCurricularId;
            dto.AnioEscolar = entidad.AnioEscolar;
            dto.Proposito = entidad.Proposito;
            dto.FechaCreacion = entidad.FechaCreacion;
            dto.SeccionGrado = entidad.SeccionGrado;

            return dto;
        }

        public static Planificacion toEntidad(this PlanificacionDto dto)
        {
            var entidad = new Planificacion();

            entidad.PlanificacionId = dto.PlanificacionId;
            entidad.AreaCurricularId = dto.AreaCurricularId;
            entidad.AnioEscolar = dto.AnioEscolar;
            entidad.Proposito = dto.Proposito;
            entidad.FechaCreacion = dto.FechaCreacion;
            entidad.SeccionGrado = dto.SeccionGrado;

            return entidad;
        }

        public static Planificacion toEntidadEnModificacion(this PlanificacionDto dto, Planificacion entidad)
        {
            entidad.AreaCurricularId = dto.AreaCurricularId;
            entidad.AnioEscolar = dto.AnioEscolar;
            entidad.Proposito = dto.Proposito;
            entidad.FechaCreacion = dto.FechaCreacion;
            entidad.SeccionGrado = dto.SeccionGrado;

            return entidad;
        }
    }
}
