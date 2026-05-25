// // import cuadros from "../assets/cuadros.png"
// import { signOut } from "../services/authServices"
// import { NavLink, useNavigate } from "react-router-dom"
// import { supabase } from "../services/supabaseClient"
// import { useEffect, useState } from "react"
// import { getUsuarioByCorreo } from "../services/usuarios/usuariosRepository"
// import { getTrabajoById } from "../services/trabajos/trabajosRepository"
// import { getFichajesByUserId } from "../services/fichajes/fichajesRepository"
// import { getNotificacionesByUserId } from "../services/notificaciones/notificacionesRepository"
// // import { getHorariosByTrabajoId } from "../services/horarios/horariosRepository"

// export default function Perfil() {

//     const navigate = useNavigate()
//     const [usuario, setUsuario] = useState(null)
//     const [trabajo, setTrabajo] = useState(null)
//     const [fichajes, setFichajes] = useState(null)
//     const [notificaciones, setNotificaciones] = useState(null)
//     // const [horarios, setHorarios] = useState(null)

//     useEffect(() => {
//         async function load() {
//             const { data, error } = await supabase.auth.getUser();
//             if(error) throw error

//             const user = data.user
//             if(!user) throw new Error("No hay usuario autenticado")
//             const usuarioData = await getUsuarioByCorreo(user.email)
//             if (usuarioData) setUsuario(usuarioData)
//             const notificacionesData = await getNotificacionesByUserId(user.id)
//             if (notificacionesData) setNotificaciones(notificacionesData)
//             const trabajoData = await getTrabajoById(usuarioData.trabajoId)
//             if (trabajoData) setTrabajo(trabajoData)
//             if (usuarioData.rol === "trabajador") {
                
//             // const horariosData = await getHorariosByTrabajoId(usuarioData.trabajoId)
//             // if (horariosData) setHorarios(horariosData)
//                 const fichajesData = await getFichajesByUserId(user.id)
//                 if (fichajesData) setFichajes(fichajesData)
//             }
            
//         }

//         load()
//     }, [])

//     const obtenerTipoJornada = () => {
//         if (trabajo.esjornadaFlexible) return "Flexible"
//         if (trabajo.esJornadaContinua) return "Continua"
//         return "Partida"
//     }

//     if (!usuario) return (<p>Cargando perfil...</p>)
    
//     return(
//         <div className="p-10">
//             <div className="mb-5">
//                 <h2 className="text-2xl font-bold text-slate-800 mb-3">Información personal</h2>
//                 <div className="rounded-2xl border border-slate-200 shadow-sm">
//                     <div className="bg-white p-4">
//                         <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Nombre</p>
//                         <p className="text-slate-700 leading-relaxed">{usuario.nombre}</p>
//                     </div>
//                     <div className="bg-white p-4">
//                         <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Correo</p>
//                         <p className="text-slate-700 leading-relaxed">{usuario.correo}</p>
//                     </div>
//                     <div className="bg-white p-4">
//                         <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Rol</p>
//                         <p className="text-slate-700 leading-relaxed">{usuario.rol}</p>
//                     </div>
//                 </div>
//             </div>
//             {trabajo && (
//                 <div className="mb-5">
//                     <h2 className="text-2xl font-bold text-slate-800 my-3">Información a cerca del trabajo</h2>
//                     <div className="rounded-2xl border border-slate-200 shadow-sm">
//                         <div className="bg-white p-4">
//                             <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Cargo</p>
//                             <p className="text-slate-700 leading-relaxed">{trabajo.cargo}</p>
//                         </div>
//                         <div className="bg-white p-4">
//                             <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Jornada</p>
//                             <p className="text-slate-700 leading-relaxed">{obtenerTipoJornada()}</p>
//                         </div>
//                         <div className="bg-white p-4">
//                             <NavLink className="text-sm text-blue-400 font-semibold tracking-wider mb-1" to={"/trabajo/" + trabajo.id}>Obtener más detalles</NavLink>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {fichajes && (
//                 <div className="mb-5">
//                     <h2 className="text-2xl font-bold text-slate-800 my-3">Información a cerca de los fichajes</h2>
//                     <div className="rounded-2xl border border-slate-200 shadow-sm">
//                         <div className="bg-white p-4">
//                             <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Fichajes</p>
//                             <p className="text-slate-700 leading-relaxed">{fichajes.length} fichajes registrados</p>
//                         </div>
//                         <div className="bg-white p-4">
//                             <NavLink className="text-sm text-blue-400 font-semibold tracking-wider mb-1" to="/historial/">Consultar historial</NavLink>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {notificaciones && (
//                 <div className="mb-5">
//                     <h2 className="text-2xl font-bold text-slate-800 my-3">Notificaciones</h2>
//                     <div className="rounded-2xl border border-slate-200 shadow-sm">
//                         <div className="bg-white p-4">
//                             <NavLink className="text-sm text-blue-400 font-semibold tracking-wider mb-1" to="/notificaciones/">Consultar notificaciones ({notificaciones.length})</NavLink>
//                         </div>
//                     </div>
//                 </div>
//             )}
            
//             <button
//                 className="mt-3 h-10 w-40 font-semibold rounded-xl bg-red-500 border border-slate-900"
//                 onClick={() => {
//                     signOut()
//                     navigate("/signIn")
//                 }}
//             >Cerrar sesión
//             </button>
//         </div>
//     )
// }

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

import { signOut } from "../services/authServices"
import { NavLink, useNavigate, useParams } from "react-router-dom" // Importamos useParams
import { supabase } from "../services/supabaseClient"
import { useEffect, useState } from "react"
import { getUsuarioById } from "../services/usuarios/usuariosRepository" // Usamos búsqueda por ID
import { getTrabajoById } from "../services/trabajos/trabajosRepository"
import { getFichajesByUserId } from "../services/fichajes/fichajesRepository"
import { getNotificacionesByUserId } from "../services/notificaciones/notificacionesRepository"

export default function Perfil() {
    const { id: perfilId } = useParams() // Captura el ID desde la URL (ej: /perfil/:id)
    const navigate = useNavigate()
    
    const [usuario, setUsuario] = useState(null)
    const [trabajo, setTrabajo] = useState(null)
    const [fichajes, setFichajes] = useState(null)
    const [notificaciones, setNotificaciones] = useState(null)
    const [esPerfilPropio, setEsPerfilPropio] = useState(false)

    useEffect(() => {
        async function load() {
            try {
                // 1. Obtener el usuario actualmente autenticado en la app
                const { data: { user: authUser }, error } = await supabase.auth.getUser();
                if (error) throw error

                // 2. Definir de quién vamos a mostrar la información
                // Si hay un ID en la URL, cargamos ese perfil. Si no lo hay, cargamos el propio.
                const targetId = perfilId || authUser?.id;
                if (!targetId) throw new Error("No se especificó ningún ID de usuario");

                // 3. Traer los datos del usuario destino
                const usuarioData = await getUsuarioById(targetId); 
                if (!usuarioData) return;

                setUsuario(usuarioData);
                
                // Guardamos si el usuario autenticado coincide con el perfil que está mirando
                setEsPerfilPropio(authUser?.id === usuarioData.id);

                // 4. Cargar datos relacionados de forma paralela para mejorar rendimiento
                const [notificacionesData, trabajoData] = await Promise.all([
                    getNotificacionesByUserId(usuarioData.id),
                    getTrabajoById(usuarioData.trabajoId)
                ]);

                if (notificacionesData) setNotificaciones(notificacionesData);
                if (trabajoData) setTrabajo(trabajoData);

                // Solo cargamos el historial de fichajes si el perfil pertenece a un trabajador
                if (usuarioData.rol === "trabajador") {
                    const fichajesData = await getFichajesByUserId(usuarioData.id);
                    if (fichajesData) setFichajes(fichajesData);
                }
            } catch (error) {
                console.error("Error cargando el perfil:", error.message);
            }
        }

        load();
    }, [perfilId]); // Se vuelve a ejecutar si el ID de la URL cambia

    const obtenerTipoJornada = () => {
        if (!trabajo) return "";
        if (trabajo.esjornadaFlexible) return "Flexible";
        if (trabajo.esJornadaContinua) return "Continua";
        return "Partida";
    }

    if (!usuario) {
        return <p className="p-10 text-slate-500 italic">Cargando información del perfil...</p>;
    }
    
    return (
        <div className="p-10">
            {/* Sección: Información Personal */}
            <div className="mb-5">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-2xl font-bold text-slate-800">Información personal</h2>
                    {esPerfilPropio && (
                        <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                            Tu Perfil
                        </span>
                    )}
                </div>
                <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="bg-white p-4 border-b border-slate-100">
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Nombre</p>
                        <p className="text-slate-700 leading-relaxed">{usuario.nombre}</p>
                    </div>
                    <div className="bg-white p-4 border-b border-slate-100">
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Correo</p>
                        <p className="text-slate-700 leading-relaxed">{usuario.correo}</p>
                    </div>
                    <div className="bg-white p-4">
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Rol</p>
                        <p className="text-slate-700 leading-relaxed capitalize">{usuario.rol}</p>
                    </div>
                </div>
            </div>

            {/* Sección: Información del Puesto de Trabajo (Visible para cualquiera que visite el perfil) */}
            {trabajo && (
                <div className="mb-5 text-left">
                    <h2 className="text-2xl font-bold text-slate-800 my-3">Información acerca del trabajo</h2>
                    <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="bg-white p-4 border-b border-slate-100">
                            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Cargo</p>
                            <p className="text-slate-700 leading-relaxed">{trabajo.cargo}</p>
                        </div>
                        <div className="bg-white p-4 border-b border-slate-100">
                            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Jornada</p>
                            <p className="text-slate-700 leading-relaxed">{obtenerTipoJornada()}</p>
                        </div>
                        <div className="bg-white p-4">
                            <NavLink className="text-sm text-blue-500 hover:text-blue-600 font-semibold tracking-wider" to={"/trabajo/" + trabajo.id}>
                                Obtener más detalles del puesto
                            </NavLink>
                        </div>
                    </div>
                </div>
            )}

            {/* SECCIÓN PRIVADA: Solo se muestra si el jefe/empleado está viendo su PROPIO perfil */}
            {esPerfilPropio && (
                <>
                    {fichajes && (
                        <div className="mb-5 text-left">
                            <h2 className="text-2xl font-bold text-slate-800 my-3">Información acerca de los fichajes</h2>
                            <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="bg-white p-4 border-b border-slate-100">
                                    <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Fichajes</p>
                                    <p className="text-slate-700 leading-relaxed">{fichajes.length} fichajes registrados</p>
                                </div>
                                <div className="bg-white p-4">
                                    <NavLink className="text-sm text-blue-500 hover:text-blue-600 font-semibold tracking-wider" to="/historial/">
                                        Consultar historial completo
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    )}

                    {notificaciones && (
                        <div className="mb-5 text-left">
                            <h2 className="text-2xl font-bold text-slate-800 my-3">Notificaciones</h2>
                            <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="bg-white p-4">
                                    <NavLink className="text-sm text-blue-500 hover:text-blue-600 font-semibold tracking-wider" to="/notificaciones/">
                                        Consultar notificaciones ({notificaciones.length})
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Botón de cerrar sesión exclusivo del dueño de la cuenta */}
                    <button
                        className="mt-3 h-10 w-40 font-semibold rounded-xl bg-red-500 hover:bg-red-600 text-white shadow-sm transition-colors duration-150 active:scale-95"
                        onClick={() => {
                            signOut()
                            navigate("/signIn")
                        }}
                    >
                        Cerrar sesión
                    </button>
                </>
            )}
        </div>
    )
}