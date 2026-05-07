import { useEffect, useState } from "react"
import { getFichajesByUserId } from "../services/fichajes/fichajesRepository"
import { supabase } from "../services/supabaseClient"

export default function HistorialFichajes() {

    const [datos, setDatos] = useState([])
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState("")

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
            } catch (e) {
                console.error(e)
                setErrorMsg(e?.message ?? "Error cargando fichajes")
            } finally {
                setLoading(false)
            }
        }

        load()
    }, [])

    if(loading) return <p>Cargando...</p>
    if(errorMsg) return <p className="text-red-600">{errorMsg}</p>

    return(
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="min-w-full text-sm">
                <thead className="bg-slate-100 text-slate-700">
                    <tr>
                        <th className="bg-slate-100 text-slate-700">Día</th>
                        <th className="px-4 py-3 text-left font-semibold">Hora</th>
                        {/* <th>Ubicación</th> */}
                        <th className="px-4 py-3 text-left font-semibold">Tipo</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                    {datos.map((fichaje) => (
                        <tr key={fichaje.id}>
                            <td className="px-4 py-3 whitespace-nowrap">
                                {new Date(fichaje.created_at).toLocaleDateString("es-ES", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "2-digit"
                                })}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                                {new Date(fichaje.created_at).toLocaleTimeString("es-ES", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </td>
                            {/* <td>{String(fichaje.ubicacion)}</td> */}
                            <td className="px-4 py-3 whitespace-nowrap">{fichaje.tipo}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}