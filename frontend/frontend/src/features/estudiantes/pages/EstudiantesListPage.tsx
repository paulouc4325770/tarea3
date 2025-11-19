import { Link } from "react-router-dom";
import { useEstudiantesList, useEliminarEstudiante } from "../hooks/useEstudiantes";

export function EstudiantesListPage() {
	const { data, isLoading, error } = useEstudiantesList();
	const eliminar = useEliminarEstudiante();

	if (isLoading) {
		return (
			<div className="h-full flex flex-col justify-center text-center items-center">
				<p className="text-gray-600 flex items-center gap-2">
					<span>
						<svg className="w-6 h-6 animate-spin text-gray-500" viewBox="0 0 50 50">
							<circle cx="25" cy="25" r="20" fill="none" 
									stroke="currentColor" stroke-width="5" 
									stroke-linecap="round"
									stroke-dasharray="31.4 31.4"></circle>
						</svg>

					</span>
					Cargando estudiantes…
				</p>
			</div>
		);
	}

	if (error) {
		return (
			<div className="h-full flex flex-col justify-center text-center items-center">
				<p className="text-gray-600 flex items-center gap-2">
					<span>
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
							<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
						</svg>


					</span>
					Error: {(error as Error).message}
				</p>
			</div>
		);
	}

	return (
		<div style={{ padding: "1rem" }} className="max-w-6xl mx-auto">
			<div className="flex justify-between mt-7 mb-5">
				<h1 className="font-serif text-3xl">Gestionar estudiantes</h1>
				
				<Link to="/estudiantes/nuevo" 
					className="bg-teal-600 hover:bg-teal-700 p-2 rounded-xl text-white duration-300 inline-flex">
					<span>
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
							<path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
						</svg>
					</span>
				</Link>
			</div>

			<div className="overflow-x-auto rounded-xl shadow-lg">
				<table border={1} cellPadding={5} style={{ marginTop: "1rem" }} className="min-w-full text-sm text-left text-gray-700">
					<thead>
						<tr className="bg-medium-sea-green text-white">
							<th className="px-6 py-3 font-semibold">ID</th>
							<th className="px-6 py-3 font-semibold">Nombre completo</th>
							<th className="px-6 py-3 font-semibold">Documento</th>
							<th className="px-6 py-3 font-semibold">Género</th>
							<th className="px-6 py-3 font-semibold">Tutor</th>
							<th className="px-6 py-3 font-semibold">Activo</th>
							<th className="px-6 py-3"></th>
						</tr>
					</thead>
					<tbody>
						{data?.map((e) => (
							<tr key={e.estudianteId} className="border-b bg-teal-50 hover:bg-teal-100 transition duration-200">
								<td className="px-6 py-4">{e.estudianteId}</td>
								<td className="px-6 py-4">{e.apellidoPaterno} {e.apellidoMaterno} {e.nombre}</td>
								<td className="px-6 py-4">{e.tipoDocumentoDto?.nombre} {e.numeroDocumento}</td>
								<td className="px-6 py-4">{e.genero?.nombre}</td>
								<td className="px-6 py-4">{e.nombreTutor}</td>
								<td className="px-6 py-4">{e.estaActivo ? "Sí" : "No"}</td>
								<td>
									<Link to={`/estudiantes/${e.estudianteId}`} 
										className="px-3 py-1 rounded-lg bg-amber-500 text-white hover:bg-amber-600 inline-flex duration-300">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
											<path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
											<path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
										</svg>
									</Link>{" "}

									<button onClick={() => eliminar.mutate(e.estudianteId)} 
										className="px-3 py-1 rounded-lg bg-red-500 text-white hover:bg-red-600 inline-flex duration-300">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
											<path fill-rule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
										</svg>
									</button>
								</td>
							</tr>
						))}

						{data && data.length === 0 && (
							<tr>
								<td colSpan={7}>No hay estudiantes.</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}