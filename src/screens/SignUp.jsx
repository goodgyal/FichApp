import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import ojoVisible from "../assets/icons/ojoVisible.png"
import ojoNoVisible from "../assets/icons/ojoNoVisible.png"
import { createUsuario } from "../services/usuarios/usuariosRepository";
import { signUp } from "../services/authServices";
import toast, { Toaster } from "react-hot-toast";

export default function SignUp() {

    const trySignUp = async () => {
        try {
            if (!nombre || !correo || !rol || !password1 || !password2) {
                toast.error("Campos incompletos");
                return;
            }
            if (password1 !== password2) {
                toast.error("Las contraseñas no coinciden");
                return;
            }

            const { user, session, error } = await signUp(correo, password1);

            if (error) throw error;

            if (user) {
                await createUsuario({
                    id: user.id,
                    nombre: nombre,
                    correo: correo,
                    rol: rol,
                    trabajoId: null
                });

                if (session) {
                    toast.success("Usuario creado con éxito");
                    navigate("/signIn", {
                        state: { flash: "Cuenta creada correctamente." }
                    });
                } else {
                    toast.success("Cuenta creada. Por favor, verifica tu correo.");
                    setTimeout(() => {
                        navigate("/signIn", {
                            state: { flash: "Revisa tu correo para confirmar tu cuenta." }
                        });
                    }, 3000);
                }
            }
        } catch (e) {
            toast.error(e?.message ?? "Ha ocurrido un error inesperado");
        }
    }

    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [password1, setPassword1] = useState("");
    const [password2, setPassword2] = useState("");
    const [visible1, setVisible1] = useState(false);
    const [visible2, setVisible2] = useState(false);
    const [rol, setRol] = useState("");

    return (
        <div className="flex flex-col items-center">
            <h1 className="text-6xl font-bold p-10">Bienvenido a FichApp</h1>
            <div className="flex flex-col p-2">
                <label htmlFor="name-input">Nombre completo:</label>
                <input 
                    className="h-10 w-60 px-3 border rounded"
                    id="name-input"
                    type="text"
                    placeholder="Introduzca su nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />
            </div>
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
            <div className="flex flex-col p-2 mb-1">
                <label htmlFor="rol-input">Rol:</label>
                <select 
                    id="rol-input"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                    className={`h-10 w-60 px-3 border rounded ${
                        rol === "" ? "text-slate-400" : "text-slate-900"
                    }`}
                >
                    <option value="" disabled hidden>Seleccione su rol</option>
                    <option className="text-slate-900" value="trabajador">Trabajador</option>
                    <option className="text-slate-900" value="empleador">Empleador</option>
                </select>
            </div>
            <div className="flex flex-col">
                <label htmlFor="password-input1">Contraseña:</label>
                <div className="flex h-10 w-60 border rounded mb-3">
                    <input
                        className="p-2"
                        id="password-input1"
                        type={visible1 ? "visible" : "password"}
                        placeholder="Introduzca su contraseña"
                        value={password1}
                        onChange={(e) => setPassword1(e.target.value)}
                    />
                    <button
                        onClick={() => setVisible1((v) => !v)}
                        className="h-10 w-10 flex items-center justify-center"
                    >
                        <img 
                            src={visible1 ? ojoNoVisible : ojoVisible}
                            alt={visible1 ? "Ocultar contraseña" : "Mostrar contraseña"}
                            className="h-5 w-5"
                        />
                    </button>
                </div>                
            </div>
            <div className="flex flex-col">
                <label htmlFor="password-input2">Contraseña:</label>
                <div className="flex h-10 w-60 border rounded mb-10">
                    <input
                        className="p-2"
                        id="password-input2"
                        type={visible2 ? "visible" : "password"}
                        placeholder="Repita su contraseña"
                        value={password2}
                        onChange={(e) => setPassword2(e.target.value)}
                    />
                    <button
                        onClick={() => setVisible2((v) => !v)}
                        className="h-10 w-10 flex items-center justify-center"
                    >
                        <img 
                            src={visible2 ? ojoNoVisible : ojoVisible}
                            alt={visible2 ? "Ocultar contraseña" : "Mostrar contraseña"}
                            className="h-5 w-5"
                        />
                    </button>
                </div>                
            </div>
            <div className="flex flex-col">
                <button
                    className="bg-black text-white hover:text-yellow-200 p-2 border border-slate-300 hover:border-red-500 mb-2"
                    onClick={trySignUp}
                >
                    Registrarse
                </button>
                <NavLink to="/signIn">¿Ya estás registrado? Inicia sesión aquí</NavLink>
                <Toaster></Toaster>
            </div>
        </div>
    )
}