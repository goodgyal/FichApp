// import cuadros from "../assets/cuadros.png"
import btnMas from "../assets/icons/btnMas.png"
import { signOut } from "../services/authServices"
import { useNavigate } from "react-router-dom"
import { supabase } from "../services/supabaseClient"
import { useEffect, useState } from "react"
import { getUsuarioByCorreo } from "../services/usuarios/usuariosRepository"
import { getTrabajoById } from "../services/trabajos/trabajosRepository"
import { getFichajesByUserId } from "../services/fichajes/fichajesRepository"
// import { getHorariosByTrabajoId } from "../services/horarios/horariosRepository"

export default function Perfil() {

    const navigate = useNavigate()
    const [usuario, setUsuario] = useState({})
    const [trabajo, setTrabajo] = useState(null)
    const [fichajes, setFichajes] = useState(null)
    // const [horarios, setHorarios] = useState(null)

    useEffect(() => {
        async function load() {
            const { data, error } = await supabase.auth.getUser();
            if(error) throw error

            const user = data.user
            if(!user) throw new Error("No hay usuario autenticado")
            const usuarioData = await getUsuarioByCorreo(user.email)
            if (usuarioData) setUsuario(usuarioData)
            if (usuarioData.rol === "trabajador") {
                const trabajoData = await getTrabajoById(usuarioData.trabajoId)
                if (trabajoData) setTrabajo(trabajoData)
            // const horariosData = await getHorariosByTrabajoId(usuarioData.trabajoId)
            // if (horariosData) setHorarios(horariosData)
                const fichajesData = await getFichajesByUserId()
                if (fichajesData) setFichajes(fichajesData)
            }
            
        }

        load()
    }, [])
    
    return(
        <div className="p-10">
            <div>
                <p>Información personal</p>
                <div>
                    <p>Nombre: {usuario.nombre}</p>
                    <p>Correo: {usuario.correo}</p>
                    <p>Rol: {usuario.rol}</p>
                </div>
            </div>
            {trabajo && (
                <div>
                    <p>Información a cerca del trabajo</p>
                    <div key={trabajo.id} className='flex items-center justify-between p-4 hover:bg-slate-50 transition-colors'>
                        <div className="flex flex-col">
                            <span className='font-semibold text-gray-800 text-lg'>{trabajo.cargo}</span>
                            <span className="text-xs text-gray-400 uppercase tracking-tighter">ID: {trabajo.id}</span>
                        </div>
                                                
                        <button 
                            onClick={() => navigate("/trabajo/" + trabajo.id)}
                            className="p-2 hover:bg-indigo-100 rounded-full transition-all"
                        >
                            <img src={btnMas} className='h-6 w-6 object-contain' alt="Detalles"/>
                        </button>
                    </div>
                </div>
            )}
            
            {fichajes && (
                <div>
                    <p>Historial de fichajes</p>
                    <div key={trabajo.id} className='flex items-center justify-between p-4 hover:bg-slate-50 transition-colors'>
                        <div className="flex flex-col">
                            <span className='font-semibold text-gray-800 text-lg'>Consultar historial de fichajes</span>
                            <span className="text-xs text-gray-400 uppercase tracking-tighter">{fichajes.length} fichajes registrados</span>
                        </div>
                                                
                        <button
                            onClick={() => navigate("/trabajo/" + trabajo.id)}
                            className="p-2 hover:bg-indigo-100 rounded-full transition-all"
                        >
                            <img src={btnMas} className='h-6 w-6 object-contain' alt="Detalles"/>
                        </button>
                    </div>
                </div>
            )}
            
            <div>
                // Enlace a notificaciones
            </div>
            <button
                className="h-10 w-40 bg-red-500"
                onClick={() => {
                    signOut()
                    navigate("/signIn")
                }}
            >Cerrar sesión</button>
        </div>
    )
}