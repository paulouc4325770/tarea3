import { useUnidadesDidacticas } from '../hooks/useUnidadesDidacticas'; // <-- Importamos el hook

const UnidadDidacticaPage = () => {
  // Usamos el hook para manejar el estado de la data
  const { data: unidades, isLoading, isError, error } = useUnidadesDidacticas();

  if (isLoading) return <div className="p-8">Cargando unidades...</div>;
  if (isError) return <div className="p-8 text-red-600">Error al cargar: {error.message}</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Unidades Didácticas</h1>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 shadow">
          + Nueva Unidad
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {unidades?.map((u) => (
          <div key={u.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{u.titulo}</h3>
                <span className="text-xs text-gray-500 uppercase tracking-wider">{u.periodo || 'Periodo 2025-I'}</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                u.estado === 'Finalizada' ? 'bg-gray-100 text-gray-600' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {u.estado || 'En Curso'}
              </span>
            </div>
            <p className="text-gray-600 mb-4 text-sm line-clamp-2">
              {u.descripcion || 'Sin descripción registrada para esta unidad didáctica.'}
            </p>
            <div className="flex gap-2 border-t pt-4">
               <button className="flex-1 bg-gray-50 text-gray-700 py-2 rounded text-sm font-medium hover:bg-gray-100 border">
                 Ver Sesiones
               </button>
               <button className="flex-1 bg-emerald-50 text-emerald-700 py-2 rounded text-sm font-medium hover:bg-emerald-100 border border-transparent">
                 Editar
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UnidadDidacticaPage;