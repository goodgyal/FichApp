import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getTrabajadoresGroupByTrabajo } from "../services/usuarios/usuariosServices"
import { getUserId } from "../services/authServices"
import btnMas from "../assets/icons/btnMas.png"

export default function VentanaEmpleados() {
    
    const navigate = useNavigate()

    const [trabajadoresPorTrabajo, setTrabajadoresPorTrabajo] = useState([])

    useEffect(() => {
        const cargar = async () => {
            const userId = await getUserId()
            if (!userId) console.error("Error identificando usuario")
            const trabajadoresDatos = await getTrabajadoresGroupByTrabajo(userId)
            if (trabajadoresDatos) setTrabajadoresPorTrabajo(trabajadoresDatos)
        }
        cargar()
    }, [])

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold text-slate-800 mb-5">Grupos de trabajo</h2>
            {trabajadoresPorTrabajo.map((puesto) => (
                <details key={puesto.trabajoId} className="group border rounded-lg overflow-hidden mb-6 shadow-sm">
                    <summary className="bg-violet-100 hover:bg-violet-200 p-4 cursor-pointer font-bold group-open:bg-indigo-50 transition-colors flex justify-start items-center gap-2">
                        <span className="text-indigo-500 group-open:rotate-180 transition-transform">▼</span>
                        <span>Consultar trabajadores para el cargo "{puesto.cargo}"</span>
                    </summary>
                    {puesto.trabajadores.map((trabajador) => (
                        <div key={trabajador.id} className='flex items-center justify-between p-4 hover:bg-slate-50 transition-colors'>
                            <div className="flex flex-col">
                                <span className='font-semibold text-gray-800 text-lg'>{trabajador.nombre}</span>
                                <span className="text-xs text-gray-400 uppercase tracking-tighter">Correo: {trabajador.correo}</span>
                            </div>
                            
                            <button 
                                onClick={() => navigate("/perfil/" + trabajador.id)}
                                className="p-2 hover:bg-indigo-100 rounded-full transition-all"
                            >
                                <img src={btnMas} className='h-6 w-6 object-contain' alt="Detalles"/>
                            </button>
                        </div>
                    ))}
                </details>
            ))}
        </div>
        
    )

    // - Para cada trabajo sumary + details
    // - En el sumary deberá aparecer el nombre del cargo
    // - En los details deberá aparecer una lista con los trabajadores
    // - Para cada trabajador la aplicación debe permitir ver el perfil de cada trabajador

}