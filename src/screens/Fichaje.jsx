import { useState } from "react"
import { ficharAhora } from "../services/fichajes/fichajesServices"
import toast, { Toaster } from "react-hot-toast";

export default function Fichaje() {

    const [tipo, setTipo] = useState("");
    // const [toasterVisibility, setToasterVisibility] = useState("")

    const manejarFichaje = (tipo) => {
        setTipo(tipo)
    }

    return(
        <div className="p-10">
            <h2 className="text-2xl font-bold mb-5">Registro de fichajes</h2>
            <div className="p-4 rounded-2xl border-slate-200 shadow-sm">
                <div className="flex flex-col mb-5">
                    <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-5">Tipo de fichaje</p>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => manejarFichaje("entrada")}
                            className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-sm active:scale-95 transition-all"
                        >
                            🟢 Inicio de jornada
                        </button>
                        
                        <button 
                            onClick={() => manejarFichaje("salida")}
                            className="flex-1 py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-2xl shadow-sm active:scale-95 transition-all"
                        >
                            🔴 Fin de jornada
                        </button>
                    </div>
                
                </div>
                
                { tipo === "entrada" && (
                    <p className="text-slate-700 leading-relaxed mb-5">Entrando a trabajar...</p>
                )}
                { tipo === "salida" && (
                    <p className="text-slate-700 leading-relaxed mb-5">Saliendo de trabajar...</p>
                )}
                <div className="flex">
                    <button 
                        className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium rounded-xl shadow-sm transition-all duration-150"
                        onClick={async () => {
                            if(tipo == "") {
                                toast.error("Campos incompletos")
                            } else {
                                try {
                                    await ficharAhora(tipo)
                                    toast.success("Fichaje registrado")
                                } catch (error) {
                                    if (error.code === 1) {
                                        toast.error("Debes activar el GPS y dar permisos para fichar")
                                    } else if (error.code === 3) {
                                        toast.error("Se agotó el tiempo para obtener tu ubicación")
                                    } else {
                                        toast.error("Error al registrar el fichaje. Inténtelo de nuevo.")
                                    }
                                }
                            }
                        }}
                    >Fichar</button>
                </div>
            </div>
            <Toaster position="top"/>
        </div>
    )
}