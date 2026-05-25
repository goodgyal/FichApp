import 'react-day-picker/dist/style.css'
import { useEffect, useState } from "react"
import { getTrabajos, guardarTrabajo } from "../services/trabajos/trabajosServices"
import { DayPicker } from "react-day-picker"
import LocationPicker from "../components/LocationPicker"
import { getUserId } from '../services/authServices'
import btnMas from '../assets/icons/btnMas.png'
import { useNavigate } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast'

export default function GruposDeTrabajo() {
    const navigate = useNavigate()

    const [cargo, setCargo] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [coords, setCoords] = useState({lat: null, lng: null})
    const [fechaInicio, setFechaInicio] = useState(null)
    const [fechaFin, setFechaFin] = useState(null)

    const [lunes, setLunes] = useState(false)
    const [martes, setMartes] = useState(false)
    const [miercoles, setMiercoles] = useState(false)
    const [jueves, setJueves] = useState(false)
    const [viernes, setViernes] = useState(false)
    const [sabado, setSabado] = useState(false)
    const [domingo, setDomingo] = useState(false)

    const [esContinua, setEsContinua] = useState(null)
    const [esFlexible, setEsFlexible] = useState(null)

    const [entrada1, setEntrada1] = useState("")
    const [entrada2, setEntrada2] = useState("")
    const [salida1, setSalida1] = useState("")
    const [salida2, setSalida2] = useState("")

    const [query, setQuery] = useState("")
    const [results, setResults] = useState([])
    const [selected, setSelected] = useState(null)

    const [festivos, setFestivos] = useState([])

    const [misTrabajos, setMisTrabajos] = useState([])

    useEffect(() => {
        const cargar = async () => {
            const data = await getTrabajos()
            if (data) setMisTrabajos(data)
        }
        cargar()
    },[])

    useEffect(() => {
        if (query.length < 3) return

        const controller = new AbortController()

        const fetchData = async () => {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${query}`,
                { signal: controller.signal }
            )
            const data = await res.json()
            setResults(data)
        }

        const timeout = setTimeout(fetchData, 400)

        return () => {
            clearTimeout(timeout)
            controller.abort()
        }
    }, [query])

    const handleSelect = (item) => {
        setSelected(item)
        setQuery("")
        // setQuery(item.display_name)
        setResults([])
        setCoords({
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon)
        })
    }

    const submit = async (e) => {
        if(e) e.preventDefault()
        const puntoGeo = `POINT(${coords.lng} ${coords.lat})`
        const userId = await getUserId()
        console.log(await getUserId())
        const exito = await guardarTrabajo({cargo: cargo, fechaInicio: fechaInicio, fechaFin: fechaFin, descripcion: descripcion, ubicacion: puntoGeo, esJornadaFlexible: esFlexible, esJornadaContinua: esContinua, empleadorId: userId}, lunes, martes, miercoles, jueves, viernes, sabado, domingo, entrada1, salida1, entrada2, salida2, festivos)
        if (exito) toast.success("Trabajo guardado correctamente")
    }

    return(
        <div className='p-4'>
            <h2 className='text-2xl font-bold text-slate-800 mb-5'>Puestos de trabajo</h2>
            <details className="group border rounded-lg overflow-hidden mb-6 shadow-sm">
                <summary className="bg-violet-100 hover:bg-violet-200 p-4 cursor-pointer font-bold group-open:bg-indigo-50 transition-colors flex justify-start items-center gap-2">
                    <span className="text-indigo-500 group-open:rotate-180 transition-transform">▼</span>
                    <span>Crear puesto de trabajo</span>
                </summary>

                <div className="p-6 bg-white space-y-8">
                    <form onSubmit={submit} className="space-y-6">
                        
                        {/* Sección: Información Básica */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-slate-700">Cargo del puesto:</label>
                                <input
                                    type="text"
                                    value={cargo}
                                    onChange={(e) => setCargo(e.target.value)}
                                    placeholder="Ej. Desarrollador Frontend"
                                    className="p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-slate-700">Descripción:</label>
                                <textarea 
                                    value={descripcion}
                                    onChange={(e) => setDescripcion(e.target.value)}
                                    rows="1" 
                                    placeholder="Breve resumen de tareas..."
                                    className="p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition-all resize-none"
                                />
                            </div>
                        </div>

                        {/* Sección: Configuración de Jornada */}
                        <div className="bg-slate-50 p-6 rounded-xl space-y-6">
                            <div className="flex flex-col md:flex-row md:items-center gap-8">
                                <div>
                                    <p className="text-sm font-semibold text-slate-700 mb-3">Días laborales:</p>
                                    <div className="flex gap-2 flex-wrap">
                                        {[
                                            { id: 'L', state: lunes, set: setLunes },
                                            { id: 'M', state: martes, set: setMartes },
                                            { id: 'X', state: miercoles, set: setMiercoles },
                                            { id: 'J', state: jueves, set: setJueves },
                                            { id: 'V', state: viernes, set: setViernes },
                                            { id: 'S', state: sabado, set: setSabado },
                                            { id: 'D', state: domingo, set: setDomingo },
                                        ].map((dia) => (
                                            <button
                                                key={dia.id}
                                                type="button"
                                                onClick={() => dia.set(!dia.state)}
                                                className={`w-10 h-10 rounded-full border-2 font-bold transition-all ${
                                                    dia.state 
                                                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                                                    : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-300'
                                                }`}
                                            >
                                                {dia.id}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-slate-700 mb-3">¿Jornada flexible?</p>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="esFlexible"
                                                value="true"
                                                checked={esFlexible === "true"}
                                                onChange={(e) => setEsFlexible(e.target.value)}
                                                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                                            />
                                            <span className="text-slate-600 group-hover:text-indigo-600">Sí</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="esFlexible"
                                                value="false"
                                                checked={esFlexible === "false"}
                                                onChange={(e) => setEsFlexible(e.target.value)}
                                                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                                            />
                                            <span className="text-slate-600 group-hover:text-indigo-600">No</span>
                                        </label>
                                    </div>
                                    
                                </div>
                                {(esFlexible === "false") && (
                                    <div>
                                        <p className="text-sm font-semibold text-slate-700 mb-3">¿Jornada continua?</p>
                                        <div className="flex gap-4">
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <input
                                                    type="radio"
                                                    name="esContinua"
                                                    value="true"
                                                    checked={esContinua === "true"}
                                                    onChange={(e) => setEsContinua(e.target.value)}
                                                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                                                />
                                                <span className="text-slate-600 group-hover:text-indigo-600">Sí</span>
                                            </label>
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <input
                                                    type="radio"
                                                    name="esContinua"
                                                    value="false"
                                                    checked={esContinua === "false"}
                                                    onChange={(e) => setEsContinua(e.target.value)}
                                                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                                                />
                                                <span className="text-slate-600 group-hover:text-indigo-600">No</span>
                                            </label>
                                        </div>
                                    </div>
                                )}
                                
                            </div>

                            {/* Turnos */}
                            {esFlexible === "false" && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                                        <p className="font-bold text-indigo-600 mb-3 flex items-center gap-2">☀️ Turno 1</p>
                                        <div className="flex gap-4">
                                            <input type="time" value={entrada1} onChange={(e) => setEntrada1(e.target.value)} className="flex-1 p-2 border rounded-md outline-none focus:border-indigo-400" />
                                            <input type="time" value={salida1} onChange={(e) => setSalida1(e.target.value)} className="flex-1 p-2 border rounded-md outline-none focus:border-indigo-400" />
                                        </div>
                                    </div>
                                    
                                    {esContinua === "false" && (
                                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm animate-fade-in">
                                            <p className="font-bold text-orange-500 mb-3 flex items-center gap-2">🌙 Turno 2</p>
                                            <div className="flex gap-4">
                                                <input type="time" value={entrada2} onChange={(e) => setEntrada2(e.target.value)} className="flex-1 p-2 border rounded-md outline-none focus:border-orange-400" />
                                                <input type="time" value={salida2} onChange={(e) => setSalida2(e.target.value)} className="flex-1 p-2 border rounded-md outline-none focus:border-orange-400" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                            
                        </div>

                        {/* Sección: Calendarios */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                            <div className="border rounded-xl p-4 flex flex-col items-center">
                                <p className="font-semibold text-slate-700 mb-2">🗓️ Festivos</p>
                                <div className="scale-90 origin-top"><DayPicker mode="multiple" selected={festivos} onSelect={setFestivos} /></div>
                            </div>
                            <div className="border rounded-xl p-4 flex flex-col items-center">
                                <p className="font-semibold text-slate-700 mb-2">🎬 Inicio</p>
                                <div className="scale-90 origin-top"><DayPicker mode="single" selected={fechaInicio} onSelect={setFechaInicio} /></div>
                            </div>
                            <div className="border rounded-xl p-4 flex flex-col items-center">
                                <p className="font-semibold text-slate-700 mb-2">🏁 Fin</p>
                                <div className="scale-90 origin-top"><DayPicker mode="single" selected={fechaFin} onSelect={setFechaFin} /></div>
                            </div>
                        </div>

                        {/* Sección: Mapa */}
                        <div className="border-t pt-6">
                            <p className="font-semibold text-slate-700 mb-4 flex items-center gap-2">📍 Ubicación del puesto</p>
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className='w-full p-2 mb-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition-all'
                                placeholder="Escribe la dirección del puesto de trabajo"
                            />
                            <ul>
                                {results.map((r) => (
                                    <li 
                                        key={r.place_id}
                                        onClick={() => handleSelect(r)}
                                    >
                                        {r.display_name}
                                    </li>
                                ))}
                            </ul>
                            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-inner">
                                <LocationPicker onLocationSelect={(lat, lng) => setCoords({ lat, lng })} selectedLocation={coords} />
                            </div>
                            <div className="mt-2 flex gap-4 text-xs font-mono text-slate-400">
                                {selected && (<span>Dirección: {selected.display_name}</span>)}
                                <span>LAT: {coords.lat || '--'}</span>
                                <span>LNG: {coords.lng || '--'}</span>
                            </div>
                        </div>

                        {/* Botón de envío */}
                        <div className="pt-4">
                            <button 
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95"
                            >
                                💾 Guardar Puesto de Trabajo
                            </button>
                        </div>
                    </form>
                </div>
            </details>
            <details className="group border rounded-lg overflow-hidden mt-4">
                <summary className="bg-violet-100 hover:bg-violet-200 p-4 cursor-pointer font-bold group-open:bg-indigo-50 transition-colors flex justify-start items-center gap-2">
                    <span className="text-indigo-500 group-open:rotate-180 transition-transform">▼</span>
                    <span>Visualizar mis puestos de trabajo ({misTrabajos.length})</span>
                </summary>
                <div className="divide-y divide-gray-200">
                    {misTrabajos.map((trabajo) => (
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
                    ))}
                </div>
            </details>
            <Toaster position='top'/>
        </div>
    )
}

// Crear puestos de trabajo (jornada partida, jornada regular, días + horas)
// Consultar puestos de trabajo
// Detalles del puesto de trabajo