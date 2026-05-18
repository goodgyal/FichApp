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
                    <label className="mb-3" htmlFor="tipo-input">¿Entra usted a trabajar o sale?</label>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => manejarFichaje("entrada")}
                            className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-sm active:scale-95 transition-all"
                        >
                            🟢 Inicio de jornada
                        </button>
                        
                        <button 
                            onClick={() => manejarFichaje("salida")}
                            className="flex-1 py-4 bg-slate-600 hover:bg-slate-700 text-white font-bold rounded-2xl shadow-sm active:scale-95 transition-all"
                        >
                            🔴 Fin de jornada
                        </button>
                    </div>
                </div>
                <div className="flex">
                    <button 
                        className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium rounded-xl shadow-sm transition-all duration-150"
                        onClick={async () => {
                            if(tipo == "") {
                                toast.error("Campos incompletos")
                            } else {
                                await ficharAhora(tipo)
                                toast.success("Fichaje registrado")
                            }
                        }}
                    >Fichar</button>
                </div>
            </div>
            <Toaster position="top"/>
        </div>
    )
}