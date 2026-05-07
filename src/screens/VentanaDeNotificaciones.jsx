import { useEffect, useState } from "react"
import { getUserId } from "../services/authServices"
import { getNotificacionesByUsuarioId } from "../services/notificaciones/notificacionesRepository"

export default function VentanaDeNotificaciones() {

    const [notificaciones, setNotificaciones] = useState([])

    useEffect(() => {
        const cargar = async () => {
            const userId = await getUserId()
            if (!userId){
                console.error("Error obteniendo el id del usuario")
            }

            const notificaciones = await getNotificacionesByUsuarioId(userId)

            if (notificaciones) setNotificaciones(notificaciones)
        }
        cargar()
    }, [])

    return (
        <div>
            {notificaciones.map((notificacion) => (
                <div>
                    <p>{notificacion.descripcion}</p>
                    <p>{notificacion.createdAt}</p>
                </div>
            ))}
        </div>
    )

}