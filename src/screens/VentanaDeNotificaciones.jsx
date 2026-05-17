import { useEffect, useState } from "react"
import { getUserId } from "../services/authServices"
import { deleteNotificacionById, getNotificacionesByUserId } from "../services/notificaciones/notificacionesRepository"
import { useNavigate } from "react-router-dom"
import btnMas from "../assets/icons/btnMas.png"
import btnEliminar from "../assets/icons/btnEliminar.png"
import toast, { Toaster } from "react-hot-toast";

export default function VentanaDeNotificaciones() {

    const navigate = useNavigate()
    const [notificaciones, setNotificaciones] = useState([])
    const [pendientes, setPendientes] = useState(0)

    useEffect(() => {
        const cargar = async () => {
            const userId = await getUserId()
            if (!userId){
                console.error("Error obteniendo el id del usuario")
            }

            const notificacionesData = await getNotificacionesByUserId(userId)

            if (notificacionesData) setNotificaciones(notificacionesData)

            const pendientesLength = notificacionesData.filter(notificacion => !notificacion.vista).length
            setPendientes(pendientesLength)
        }
        cargar()
    }, [])

    const eliminar = async (notificacionId) => {
        const result = deleteNotificacionById(notificacionId)
        if (!result) {
            console.error("Error eliminando la notificacion")
            toast.error("Notificación no eliminada. Por favor, inténtelo de nuevo.")
            return
        }
        toast.success("Notificación eliminada con éxito")
        return
    }

    return (
        <div className="bg-slate-50 p-6 border-b border-slate-200">
            <div className="flex justify-between items-start mb-4">
                <div>
                <h2 className="text-2xl font-bold text-slate-800">{notificaciones.length} notificaciones</h2>
                <p className="text-indigo-600 font-medium flex items-center gap-1">
                    {pendientes} pendientes
                </p>
                </div>
                <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Bandeja de entrada
                </span>
            </div>
            {notificaciones.map((notificacion) => (
                <div key={notificacion.id} className='flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border border-black rounded-xl'>
                    <div className="flex flex-col">
                        <span className='font-semibold text-gray-800 text-lg'>{notificacion.cabecera}</span>
                        <span className="text-xs text-gray-400 uppercase tracking-tighter">{notificacion.createdAt}</span>
                    </div>

                    <div>
                       <button 
                            onClick={() => eliminar(notificacion.id)}
                            className="p-2 hover:bg-indigo-100 rounded-full transition-all"
                        >
                            <img src={btnEliminar} className='h-6 w-6 object-contain' alt="Detalles"/>
                        </button>
                        <button 
                            onClick={() => navigate("/notificacion/" + notificacion.id)}
                            className="p-2 hover:bg-indigo-100 rounded-full transition-all"
                        >
                            <img src={btnMas} className='h-6 w-6 object-contain' alt="Detalles"/>
                        </button> 
                    </div>                                         
                    
                </div>
            ))}
            <Toaster position="top"/>
        </div>
    )

}