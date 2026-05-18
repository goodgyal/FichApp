// import cuadros from "../assets/cuadros.png"
import { signOut } from "../services/authServices"
import { NavLink, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabaseClient"
import { useEffect, useState } from "react"
import { getUsuarioByCorreo } from "../services/usuarios/usuariosRepository"
import { getTrabajoById } from "../services/trabajos/trabajosRepository"
import { getFichajesByUserId } from "../services/fichajes/fichajesRepository"
import { getNotificacionesByUserId } from "../services/notificaciones/notificacionesRepository"
// import { getHorariosByTrabajoId } from "../services/horarios/horariosRepository"

export default function Perfil() {

    const navigate = useNavigate()
    const [usuario, setUsuario] = useState(null)
    const [trabajo, setTrabajo] = useState(null)
    const [fichajes, setFichajes] = useState(null)
    const [notificaciones, setNotificaciones] = useState(null)
    // const [horarios, setHorarios] = useState(null)

    useEffect(() => {
        async function load() {
            const { data, error } = await supabase.auth.getUser();
            if(error) throw error

            const user = data.user
            if(!user) throw new Error("No hay usuario autenticado")
            const usuarioData = await getUsuarioByCorreo(user.email)
            if (usuarioData) setUsuario(usuarioData)
            const notificacionesData = await getNotificacionesByUserId(user.id)
            if (notificacionesData) setNotificaciones(notificacionesData)
            const trabajoData = await getTrabajoById(usuarioData.trabajoId)
            if (trabajoData) setTrabajo(trabajoData)
            if (usuarioData.rol === "trabajador") {
                
            // const horariosData = await getHorariosByTrabajoId(usuarioData.trabajoId)
            // if (horariosData) setHorarios(horariosData)
                const fichajesData = await getFichajesByUserId(user.id)
                if (fichajesData) setFichajes(fichajesData)
            }
            
        }

        load()
    }, [])

    const obtenerTipoJornada = () => {
        if (trabajo.esjornadaFlexible) return "Flexible"
        if (trabajo.esJornadaContinua) return "Continua"
        return "Partida"
    }

    if (!usuario) return (<p>Cargando perfil...</p>)
    
    return(
        <div className="p-10">
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-slate-800 mb-3">Información personal</h2>
                <div className="rounded-2xl border border-slate-200 shadow-sm">
                    <div className="bg-white p-4">
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Nombre</p>
                        <p className="text-slate-700 leading-relaxed">{usuario.nombre}</p>
                    </div>
                    <div className="bg-white p-4">
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Correo</p>
                        <p className="text-slate-700 leading-relaxed">{usuario.correo}</p>
                    </div>
                    <div className="bg-white p-4">
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Rol</p>
                        <p className="text-slate-700 leading-relaxed">{usuario.rol}</p>
                    </div>
                </div>
            </div>
            {trabajo && (
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-slate-800 my-3">Información a cerca del trabajo</h2>
                    <div className="rounded-2xl border border-slate-200 shadow-sm">
                        <div className="bg-white p-4">
                            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Cargo</p>
                            <p className="text-slate-700 leading-relaxed">{trabajo.cargo}</p>
                        </div>
                        <div className="bg-white p-4">
                            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Jornada</p>
                            <p className="text-slate-700 leading-relaxed">{obtenerTipoJornada()}</p>
                        </div>
                        <div className="bg-white p-4">
                            <NavLink className="text-sm text-blue-400 font-semibold tracking-wider mb-1" to={"/trabajo/" + trabajo.id}>Obtener más detalles</NavLink>
                        </div>
                    </div>
                </div>
            )}

            {fichajes && (
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-slate-800 my-3">Información a cerca de los fichajes</h2>
                    <div className="rounded-2xl border border-slate-200 shadow-sm">
                        <div className="bg-white p-4">
                            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Fichajes</p>
                            <p className="text-slate-700 leading-relaxed">{fichajes.length} fichajes registrados</p>
                        </div>
                        <div className="bg-white p-4">
                            <NavLink className="text-sm text-blue-400 font-semibold tracking-wider mb-1" to="/historial/">Consultar historial</NavLink>
                        </div>
                    </div>
                </div>
            )}

            {notificaciones && (
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-slate-800 my-3">Notificaciones</h2>
                    <div className="rounded-2xl border border-slate-200 shadow-sm">
                        <div className="bg-white p-4">
                            <NavLink className="text-sm text-blue-400 font-semibold tracking-wider mb-1" to="/notificaciones/">Consultar notificaciones ({notificaciones.length})</NavLink>
                        </div>
                    </div>
                </div>
            )}
            
            <button
                className="mt-3 h-10 w-40 font-semibold rounded-xl bg-red-500 border border-slate-900"
                onClick={() => {
                    signOut()
                    navigate("/signIn")
                }}
            >Cerrar sesión
            </button>
        </div>
    )
}