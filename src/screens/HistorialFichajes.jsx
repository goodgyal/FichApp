import { useEffect, useState } from "react"
import { getFichajesByUserId } from "../services/fichajes/fichajesRepository"
import { filtrarFichajesPorFechas } from "../services/fichajes/fichajesServices"
import { supabase } from "../services/supabaseClient"
import { DayPicker } from "react-day-picker"
import arrowRight from "../assets/icons/arrowRight.png"
import arrowDown from "../assets/icons/arrowDown.png"

export default function HistorialFichajes() {

    const [datos, setDatos] = useState([])
    const [fichajesFiltrados, setFichajesFiltrados] = useState([])
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState("")
    const [filterVisibility, setFilterVisibility] = useState(false)
    const [fecha1, setFecha1] = useState(null)
    const [fecha2, setFecha2] = useState(null)

    useEffect(() => {
        async function load() {
            try {
                setLoading(true)
                setErrorMsg("")

                const { data, error } = await supabase.auth.getUser();
                if(error) throw error

                const user = data.user
                if(!user) throw new Error("No hay usuario autenticado") 
                
                const fichajes = await getFichajesByUserId(user.id)
                setDatos(fichajes ?? [])
                setFichajesFiltrados(fichajes ?? [])
            } catch (e) {
                console.error(e)
                setErrorMsg(e?.message ?? "Error cargando fichajes")
            } finally {
                setLoading(false)
            }
        }

        load()
    }, [])

    const filtrarFichajes = (fecha1, fecha2, datos) => {
        if (!fecha1 && !fecha2) {
            setFichajesFiltrados(datos)
            return
        }

        const desde = fecha1 || fecha2
        const hasta = fecha2 || fecha1

        const result = filtrarFichajesPorFechas(desde, hasta, datos) ?? []
        setFichajesFiltrados(result)
    }

    const obtenerHora = (createdAt) => {
        if (!createdAt) return "Error"
        const limpio = createdAt.replace("T", " ")
        const horaCompleta = limpio.split(" ")[1]
        const hora = horaCompleta.split(".")[0]
        return hora
    }

    const obtenerDia = (createdAt) => {
        if (!createdAt) return "Error"
        const limpio = createdAt.replace("T", " ")
        const dia = limpio.split(" ")[0]
        return dia
    }

    if(loading) return <p>Cargando...</p>
    if(errorMsg) return <p className="text-red-600">{errorMsg}</p>

    return(
        <div className="p-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-5">Historial de fichajes</h2>
            <div className="rounded-2xl border border-slate-200 shadow-sm p-4">
                <div className="mb-5">
                    
                    <button className="flex flex-row items-center gap-2 mb-5" onClick={() => setFilterVisibility(!filterVisibility)}>
                        <img className="h-3 w-3" src={filterVisibility ? arrowDown : arrowRight}/>
                        <p className="text-slate-700">Filtrar por días</p>
                    </button>
                    {filterVisibility && (
                        <div className="mb-5">
                            <div className="flex flex-row gap-4 mb-5">
                                <div className="border rounded-xl p-4 flex flex-col items-center">
                                    <p className="font-semibold text-slate-700 mb-2">Desde:</p>
                                    <div className="scale-90 origin-top">
                                        <DayPicker mode="single" selected={fecha1} onSelect={setFecha1}/>
                                    </div>
                                </div>
                                <div className="border rounded-xl p-4 flex flex-col items-center">
                                    <p className="font-semibold text-slate-700 mb-2">Hasta:</p>
                                    <div className="scale-90 origin-top">
                                        <DayPicker mode="single" selected={fecha2} onSelect={setFecha2}/>
                                    </div>
                                </div>
                            </div>
                            <button 
                                onClick={() => filtrarFichajes(fecha1, fecha2, datos)}
                                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium rounded-xl shadow-sm transition-all duration-150"
                            >
                                Filtrar
                            </button>
                        </div>
                    )}
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="min-w-full text-sm">
                        <thead className="bg-slate-100 text-slate-700">
                            <tr>
                                <th className="bg-slate-100 text-slate-700 text-center">Día</th>
                                <th className="px-4 py-3 font-semibold text-center">Hora</th>
                                {/* <th>Ubicación</th> */}
                                <th className="px-4 py-3 font-semibold text-center">Tipo</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {fichajesFiltrados.map((fichaje) => (
                                <tr key={fichaje.id}>
                                    <td className="px-4 py-3 whitespace-nowrap text-center">
                                        {obtenerDia(fichaje.createdAt)}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-center">
                                        {obtenerHora(fichaje.createdAt)}
                                    </td>
                                    {/* <td>{String(fichaje.ubicacion)}</td> */}
                                    <td className="px-4 py-3 whitespace-nowrap text-center">{fichaje.tipo}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        
    )
}