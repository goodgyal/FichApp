import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getNoficicacionById } from "../services/notificaciones/notificacionesRepository";

export default function DetallesNotificacion() {
    const { id } = useParams()

    const [notificacion, setNotificacion] = useState(null)
    const [fecha, setFecha] = useState(null)
    useEffect(() => {
        const cargar = async () => {
            const notificacionData = await getNoficicacionById(id)
            if (notificacionData) setNotificacion(notificacionData)
            const opciones = { day: 'numeric', month: 'long', year: 'numeric' }
            const soloFecha = new Date(notificacionData.createdAt).toLocaleDateString('es-ES', opciones)
            if (soloFecha) setFecha(soloFecha)
        }
        cargar()
    }, [id])

    if (!notificacion) {
        return <div className="p-10 text-center">Cargando detalles...</div>;
    }

    return (
        <div className="bg-slate-50 p-6 border-b border-slate-200">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{notificacion.cabecera}</h2>
              <p className="text-indigo-600 font-medium flex items-center gap-1">
                📅 Fecha de emisión: {fecha}
              </p>
            </div>
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Detalles de la notificacion
            </span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Descripción</p>
            <p className="text-slate-700 leading-relaxed">{notificacion.descripcion}</p>
          </div>
        </div>
    )
}