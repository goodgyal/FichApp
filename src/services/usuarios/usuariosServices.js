import Usuario from "../../models/Usuario";
import { getUser } from "../authServices";
import { supabase } from "../supabaseClient";
import { getUsuarioByCorreo } from "./usuariosRepository";

export async function getUsuario() {
    try {
        const user = await getUser()
        if (!user){
            console.warn("No hay sesión de autenticación activa")
            return null
        }

        const usuario = await getUsuarioByCorreo(user.email)
        if (!usuario){
            console.error("No se ha encontrado el usuario")
            return null
        }
        return usuario
    } catch (error) {
        console.error("Error en getUsuario:", error.message)
        return null
    }
}

export async function searchUsuariosByName(input){
    const {data, error} = await supabase
        .from('Usuarios')
        .select('*')
        .ilike('nombre', `%${input}%`)

    if (error) {
        console.error("Error buscando usuarios", error.message)
        throw error
    }

    if (!data) {
        console.error("Usuarios no encontrados")
        return null
    }

    return data.map((datoPlano) => Usuario.fromSupabase(datoPlano))
}

export async function searchUsuariosByMail(input){
    const {data, error} = await supabase
        .from('Usuarios')
        .select('*')
        .ilike('correo', input)

    if (error) {
        console.error("Error buscando usuarios", error.message)
        throw error
    }

    if (!data) {
        console.error("Usuarios no encontrados")
        return null
    }

    return data.map((datoPlano) => Usuario.fromSupabase(datoPlano))
}

export async function mergeUsuarios(usuarios1, usuarios2){
    const map = new Map()

    usuarios1.forEach(usuario => map.set(usuario.id, usuario))
    usuarios2.forEach(usuario => map.set(usuario.id, usuario))

    return Array.from(map.values())
}

export async function searchUsuariosByMailOrName(input){
    const usuarios1 = await searchUsuariosByName(input)
    const usuarios2 = await searchUsuariosByMail(input)

    return mergeUsuarios(usuarios1, usuarios2)
}