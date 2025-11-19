import { useSesiones } from '../hooks/useSesiones'; // <-- Importamos el hook

const SesionPage = () => {
  // Usamos el hook para manejar el estado de la data
  const { data: sesiones, isLoading, isError, error } = useSesiones();

  if (isLoading) return <div className="p-8">Cargando sesiones...</div>;
  if (isError) return <div className="p-8 text-red-600">Error al cargar: {error.message}</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Sesiones de Aprendizaje</h1>
          <p className="text-gray-500 text-sm">Gestión de clases diarias y contenidos</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 shadow">
          + Planificar Sesión
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {/* ... (encabezados de tabla) ... */}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sesiones?.map((sesion) => (
              <tr key={sesion.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Date(sesion.fecha).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{sesion.titulo}</div>
                  <div className="text-sm text-gray-500">{sesion.unidadDidacticaTitulo || `Unidad ID: ${sesion.unidadDidacticaId}`}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {sesion.horasDuracion} hrs
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${sesion.estado === 'Realizada' ? 'bg-green-100 text-green-800' : 
                      sesion.estado === 'Pendiente' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                    {sesion.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900 mr-4">Editar</button>
                  <button className="text-red-600 hover:text-red-900">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SesionPage;