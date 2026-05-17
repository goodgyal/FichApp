import { useState } from "react"
import { ficharAhora } from "../services/fichajes/fichajesServices"
import toast, { Toaster } from "react-hot-toast";

export default function Fichaje() {

    const [tipo, setTipo] = useState("");
    // const [toasterVisibility, setToasterVisibility] = useState("")

    return(
        <div className="p-10">
            <h2 className="text-4xl font-bold mb-5">Registro de fichajes</h2>
            <div className="flex flex-col mb-5">
                <label className="mb-3" htmlFor="tipo-input">¿Entra usted a trabajar o sale?</label>
                <select
                    id="tipo-input"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    className={`h-10 w-60 px-3 border rounded ${
                        tipo === "" ? "text-slate-400" : "text-slate-900"
                    }`}
                >
                    <option value="" disabled hidden>Seleccione una opción</option>
                    <option className="text-slate-900" value="entrada">Entro</option>
                    <option className="text-slate-900" value="salida">Salgo</option>
                </select>
            </div>
            <div className="flex flex-col">
                <label className="mb-3">Presione el botón inferior para realizar el fichaje</label>
                <button 
                    className="h-10 w-40 bg-black rounded-xl text-white hover:text-yellow-200 border border-slate-300 hover:border-red-500"
                    onClick={async () => {
                        if(tipo == "") {
                            toast.error("Campos incompletos")
                        } else {
                            await ficharAhora(tipo)
                            toast.success("Fichaje registrado")
                        }
                    }}
                >Fichar ahora</button>
            </div>
            <Toaster position="top"/>
        </div>
    )
}