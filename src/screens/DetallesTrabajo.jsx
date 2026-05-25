import 'react-day-picker/dist/style.css'
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getTrabajoById } from "../services/trabajos/trabajosRepository"
import { getUsuarioById } from "../services/usuarios/usuariosRepository"
import { getHorariosByTrabajoId } from "../services/horarios/horariosRepository"
import { getFechasFestivasByTrabajoId } from "../services/fechaFestiva/fechasFestivasRepository"
import { DayPicker } from "react-day-picker"
import { asignarTrabajo, searchUsuariosByMailOrName} from '../services/usuarios/usuariosServices'
import toast, { Toaster } from 'react-hot-toast'

export default function DetallesTrabajo(){

    const { id } = useParams()

    const [trabajo, setTrabajo] = useState(null)
    const [empleador, setEmpleador] = useState("")
    const [horarios, setHorarios] = useState([])
    const [festivos, setFestivos] = useState([])
    const [usuariosFiltrados, setUsuariosFiltrados] = useState([])
    const [seleccionados, setSeleccionados] = useState([])

    useEffect(() => {
        const cargar = async () => {
            const trabajoData = await getTrabajoById(id)
            if (trabajoData) setTrabajo(trabajoData)
            const empleadorData = await getUsuarioById(trabajoData.empleadorId)
            if (empleadorData) setEmpleador(empleadorData)
            const horariosData = await getHorariosByTrabajoId(trabajoData.id)
            if (horariosData) setHorarios(horariosData)
            const festivosData = await getFechasFestivasByTrabajoId(trabajoData.id)
            if (festivosData) setFestivos(festivosData.map((festivo) => new Date(festivo.fecha)))
        }
        cargar()
    }, [id])

    const manejarBusqueda = async (input) => {
        const resultado = await searchUsuariosByMailOrName(input)
        setUsuariosFiltrados(resultado)
        return
    }

    const toggleSeleccion = (id) => {
        setSeleccionados((prev) => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
    }

    const asignarEmpleados = async () => {
      try {
        // 1. Buscamos los objetos completos de los usuarios seleccionados usando sus IDs
        const empleadosAAsignar = usuariosFiltrados.filter(u => seleccionados.includes(u.id));

        // 2. Mapeamos cada empleado a una promesa de asignación (solo si no tienen ya este trabajo)
        const promesasAsignacion = empleadosAAsignar.map(async (empleado) => {
          // Nota: Si en tu base de datos viene como 'trabajo_id', asegúrate de usar el nombre correcto aquí
          if (empleado.trabajoId !== trabajo.id) {
            // Ejecutamos la función y guardamos el resultado
            const resultado = await asignarTrabajo(empleado.id, trabajo.id);
            if (!resultado) {
              throw new Error(`No se pudo asignar a ${empleado.nombre}`);
            }
          }
        });

        // 3. Esperamos a que TODAS las peticiones de actualización terminen de verdad
        await Promise.all(promesasAsignacion);

        // 4. Si llegamos aquí, todo impactó en Supabase con éxito
        toast.success("Usuarios asignados exitosamente");
        
        // Opcional: Limpiar la selección tras el éxito
        setSeleccionados([]);
        
      } catch (error) {
        console.error("Fallo en la asignación masiva:", error);
        toast.error("Hubo algún fallo añadiendo los usuarios");
      }
    }

    if (!trabajo || horarios.length === 0) {
        return (<div>Cargando detalles del trabajo...</div>)
    }

    return (
      <div>
        <div className="bg-slate-50 p-6 border-b border-slate-200">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{trabajo.cargo}</h2>
              <p className="text-indigo-600 font-medium flex items-center gap-1">
                👤 Empleador: {empleador.nombre}
              </p>
            </div>
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Detalles del Puesto
            </span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Descripción</p>
            <p className="text-slate-700 leading-relaxed">{trabajo.descripcion}</p>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
    
          {/* Sección de Horarios */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              ⏰ Jornada Laboral
            </h3>
      
            <div className="space-y-3">
              {horarios.length > 1 ? (
                <>
            {/* Turno 1 */}
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl">
              <p className="text-indigo-700 font-bold text-sm mb-2 flex items-center gap-2">☀️ Primer Turno</p>
              <div className="flex justify-between text-slate-700">
                <div><span className="text-xs text-slate-400 block">Entrada</span> <span className="font-mono font-bold">{horarios[0].entrada}</span></div>
                <div><span className="text-xs text-slate-400 block text-right">Salida</span> <span className="font-mono font-bold text-right">{horarios[0].salida}</span></div>
              </div>
            </div>
            {/* Turno 2 */}
            <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl">
              <p className="text-orange-700 font-bold text-sm mb-2 flex items-center gap-2">🌙 Segundo Turno</p>
              <div className="flex justify-between text-slate-700">
                <div><span className="text-xs text-slate-400 block">Entrada</span> <span className="font-mono font-bold">{horarios[1].entrada}</span></div>
                <div><span className="text-xs text-slate-400 block text-right">Salida</span> <span className="font-mono font-bold text-right">{horarios[1].salida}</span></div>
              </div>
            </div>
          </>
        ) : (
          /* Turno Único */
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
            <p className="text-slate-700 font-bold text-sm mb-2">Jornada Continua</p>
            <div className="flex justify-between text-slate-700">
              <div><span className="text-xs text-slate-400 block">Entrada</span> <span className="font-mono font-bold">{horarios[0].entrada}</span></div>
              <div><span className="text-xs text-slate-400 block text-right">Salida</span> <span className="font-mono font-bold text-right">{horarios[0].salida}</span></div>
            </div>
          </div>
        )}
      </div>
    </div>

    {/* Sección de Festivos / Calendario */}
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
        📅 Días No Laborables
      </h3>
      {festivos.length > 0 ? (
        <div className="border border-slate-200 rounded-xl overflow-hidden flex justify-center bg-slate-50 p-2">
          <div className="scale-90 origin-center">
            <DayPicker
              mode="multiple"
              disabled={true}
              selected={festivos}
              modifiersStyles={{
                selected: { backgroundColor: '#4f46e5', color: 'white', borderRadius: '50%' }
              }}
            />
          </div>
        </div>
      ) : (
        <div className="h-40 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-sm italic">
          No hay festivos asignados
        </div>
      )}
    </div>
  </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                <label className="text-sm font-bold text-slate-700 block">
                    👥 Asignar empleados al puesto de trabajo:
                </label>

                {/* Buscador */}
                <div className="relative">
                    <input 
                    type="text" 
                    placeholder="Buscar empleado por nombre o email..."
                    className="w-full p-3 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                    onChange={(e) => manejarBusqueda(e.target.value)}
                    />
                    <span className="absolute left-3 top-3.5 text-slate-400">🔍</span>
                </div>

                {/* Columna de Resultados / Selección */}
                <div className="max-h-60 overflow-y-auto border border-slate-100 rounded-lg divide-y divide-slate-50 bg-slate-50">
                    {usuariosFiltrados.length > 0 ? (
                    usuariosFiltrados.map((empleado) => (
                        <div 
                        key={empleado.id} 
                        onClick={() => toggleSeleccion(empleado.id)}
                        className={`flex items-center justify-between p-3 cursor-pointer transition-colors ${
                            seleccionados.includes(empleado.id) ? 'bg-indigo-50' : 'hover:bg-white'
                        }`}
                        >
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            seleccionados.includes(empleado.id) ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                            }`}>
                            {empleado.nombre.charAt(0)}
                            </div>
                            <div>
                            <p className="text-sm font-medium text-slate-800">{empleado.nombre}</p>
                            <p className="text-xs text-slate-500">{empleado.email}</p>
                            </div>
                        </div>
                        
                        {/* Checkbox visual */}
                        <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                            seleccionados.includes(empleado.id) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'
                        }`}>
                            {seleccionados.includes(empleado.id) && <span className="text-white text-xs">✓</span>}
                        </div>
                        </div>
                    ))
                    ) : (
                    <p className="p-4 text-center text-sm text-slate-400 italic">No se encontraron empleados...</p>
                    )}
                </div>

                {/* Contador y Botón */}
                <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-slate-500 font-medium">
                    {seleccionados.length} empleados seleccionados
                    </span>
                    <button 
                    onClick={asignarEmpleados}
                    disabled={seleccionados.length === 0}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-md transition-all active:scale-95"
                    >
                    Asignar al puesto
                    </button>
                </div>
                </div>
                <Toaster position='top'/>
        </div>
    )
}