using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BitacoraDocente.Intercambio.Dto
{
    public class PlanificacionDto
    {
        public int PlanificacionId { get; set; }
        public int AreaCurricularId { get; set; }
        public DateOnly AnioEscolar { get; set; }
        public string Proposito { get; set; } = string.Empty;
        public DateTime FechaCreacion { get; set; }
        public string SeccionGrado { get; set; } = string.Empty;
    }
}
