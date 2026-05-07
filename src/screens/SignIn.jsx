import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import ojoVisible from "../assets/icons/ojoVisible.png"
import ojoNoVisible from "../assets/icons/ojoNoVisible.png"
import { signIn } from "../services/authServices";
import toast, { Toaster } from "react-hot-toast";

export default function SignIn() {

    const navigate = useNavigate();

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [visible, setVisible] = useState(false);

    const trySignIn = async () => {
        try {
            const data = await signIn(correo, password)

            if(data.session) {
                navigate("/perfil")
                return
            }
        } catch (e) {
            toast.error(e?.message ?? "Ha ocurrido un error")
        }
    }

    return (
        <div className="flex flex-col items-center">
            <h1 className="text-6xl font-bold p-10">Bienvenido a FichApp</h1>
            <div className="flex flex-col p-2">
                <label htmlFor="mail-input">Correo:</label>
                <input 
                    className="h-10 w-60 px-3 border rounded"
                    id="mail-input"
                    type="email"
                    placeholder="Introduzca su correo"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                />
            </div>
            <div className="flex flex-col">
                <label htmlFor="password-input">Contraseña:</label>
                <div className="flex border rounded mb-10">
                    <input
                        className="p-2"
                        id="password-input"
                        type={visible ? "visible" : "password"}
                        placeholder="Introduzca su contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        onClick={() => setVisible((v) => !v)}
                        className="h-10 w-10 flex items-center justify-center"
                    >
                        <img 
                            src={visible ? ojoNoVisible : ojoVisible}
                            alt={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
                            className="h-5 w-5"
                        />
                    </button>
                </div>
                
            </div>
            <div className="flex flex-col">
                <button
                    className="bg-black text-white hover:text-yellow-200 p-2 border border-slate-300 hover:border-red-500 mb-2"
                    onClick={trySignIn}
                >
                    Iniciar sesión
                </button>
                <NavLink to="/signUp">¿Aún no tienes cuenta? Registrate</NavLink>
            </div>
            <Toaster position="top"/>
        </div>
    )
}