// src/components/Navbar.tsx
import { NavLink } from "react-router-dom";

export function Navbar() {
    return (
        <header className="bg-emerald-700 text-white sticky top-0 z-10">
            <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
                {/* Logo / título */}
                <div>
                    <h1 className="text-xl font-semibold">
                        Sistema de gestión docente
                    </h1>
                    <p className="text-xs text-emerald-100">
                        Bitácora y control académico
                    </p>
                </div>

                {/* Menú */}
                <ul className="flex gap-6 text-sm">
                    <li>
                        <NavLink
                            to="/planificacion"
                            className={({ isActive }) =>
                            `pb-1 border-b-2 ${
                                isActive
                                    ? "border-white font-semibold"
                                    : "border-transparent hover:border-emerald-200"
                                }`
                            }
                        >
                            Planificación
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/estudiantes"
                            className={({ isActive }) =>
                            `pb-1 border-b-2 ${
                                isActive
                                    ? "border-white font-semibold"
                                    : "border-transparent hover:border-emerald-200"
                                }`
                            }
                        >
                            Estudiantes
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/catalogo"
                            className={({ isActive }) =>
                            `pb-1 border-b-2 ${
                                isActive
                                    ? "border-white font-semibold"
                                    : "border-transparent hover:border-emerald-200"
                                }`
                            }
                        >
                            Catálogo
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}