import Usuario from "../../models/Usuario";
import { supabase } from "../supabaseClient";

export async function createUsuario(usuarioData) {
    const {data, error} = await supabase
        .from('Usuarios')
        .insert([
            {
                id: usuarioData.id,
                nombre: usuarioData.nombre,
                correo: usuarioData.correo,
                rol: usuarioData.rol,
                trabajo_id: usuarioData.trabajoId
            }
        ])
        .select()

    if (error) {
        console.error("Error creando el usuario:", error.message)
        throw error
    }

    return Usuario.fromSupabase(data[0])
}

export async function getUsuarioByCorreo(correo) {
    const {data, error} = await supabase 
        .from('Usuarios')
        .select('*')
        .eq('correo', correo)
        .single()

    if (error) {
        console.log("Error consultando el usuario:", error.message)
        return null
    }

    return data ? Usuario.fromSupabase(data) : null
}

export async function getUsuarioById(id) {
     const {data, error} = await supabase 
        .from('Usuarios')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.log("Error consultando el usuario:", error.message)
        return null
    }

    return data ? Usuario.fromSupabase(data) : null
}

export async function getAllUsuarios() {
    const {data, error} = await supabase 
        .from('Usuarios')
        .select('*')

    if (error) {
        console.error("Error consultando los usuarios", error.message)
        return []
    }

    if (!data) {
        return []
    }

    return data.map(datoPlano => Usuario.fromSupabase(datoPlano))
}

export async function getUsuariosByTrabajoId(trabajoId) {
    const {data, error} = await supabase
        .from('Usuarios')
        .select('*')
        .eq('trabajo_id', trabajoId)

    if (error) {
        console.error("Error obteniendo los usuarios", error.message)
        return []
    }

    if (!data) {
        return []
    }

    return data.map(datoPlano => Usuario.fromSupabase(datoPlano))
}

export async function updateUsuarioByCorreo(correo, cambios) {
    const datosUpdate = {}
    if (cambios.nombre) datosUpdate.nombre = cambios.nombre
    if (cambios.correo) datosUpdate.correo = cambios.correo
    if (cambios.rol) datosUpdate.rol = cambios.rol
    if (cambios.trabajoId) datosUpdate.trabajo_id = cambios.trabajoId

    const {data, error} = await supabase
        .from('Usuarios')
        .update(datosUpdate)
        .eq('correo', correo)
        .select()

    if (error) {
        console.error("Error actualizando el usuario:", error.message)
    }

    return data && data.length > 0 ? Usuario.fromSupabase(data[0]) : null
}

export async function updateUsuarioById(id, cambios) {
    const datosUpdate = {}
    if (cambios.nombre) datosUpdate.nombre = cambios.nombre
    if (cambios.correo) datosUpdate.correo = cambios.correo
    if (cambios.rol) datosUpdate.rol = cambios.rol
    if (cambios.trabajoId) datosUpdate.trabajo_id = cambios.trabajoId

    const {data, error} = await supabase
        .from('Usuarios')
        .update(datosUpdate)
        .eq('id', id)
        .select()

    if (error) {
        console.error("Error actualizando el usuario:", error.message)
    }

    return data && data.length > 0 ? Usuario.fromSupabase(data[0]) : null
}

export async function deleteUsuarioByCorreo(correo) {
    const { data, error } = await supabase
        .from('Usuarios')
        .delete()
        .eq('correo', correo)
        .select('id')

    if (error) {
        console.error("Error borrando el usuario", error.message)
    }

    return data.length > 0
}