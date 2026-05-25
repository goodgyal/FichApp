import Usuario from "../../models/Usuario";
import { getUser } from "../authServices";
import { supabase } from "../supabaseClient";
import { getTrabajosByEmpleadorId } from "../trabajos/trabajosRepository";
import { getUsuarioByCorreo, getUsuarioById, getUsuariosByTrabajoId, updateUsuarioById } from "./usuariosRepository";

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

export async function getRol() {
    try {
        const user = await getUser()
        if (!user){
            console.warn("No hay sesión de autenticación activa")
            return null
        }

        const usuario = await getUsuarioByCorreo(user.email)
        if (!usuario) {
            console.error("No se ha encontrado el usuario")
            return null
        }
        return usuario.rol
    } catch (error) {
        console.error("Error en getRol:", error.message)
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

export async function asignarTrabajo(id, trabajoId) {
    return updateUsuarioById(id, { trabajoId: trabajoId})
}

export async function tieneTrabajo(id) {
    const usuario = await getUsuarioById(id)
    if (!usuario) {
        console.error("Usuario no encontrado")
        return
    }
    if (usuario.trabajoId) {
        return true
    }
    return false
}

export async function getTrabajadoresGroupByTrabajo(empleadorId) {
    const trabajos = await getTrabajosByEmpleadorId(empleadorId)
    if (!trabajos || trabajos.length === 0) {
        console.error("No se han encontrado trabajos asociados al empleador")
        return []
    }
    // - Crear estructura de datos
    const promesasEstructura = trabajos.map(async (trabajo) => {
            const trabajadores = await getUsuariosByTrabajoId(trabajo.id)
            // Agregar a la estructura de datos

            return {
                trabajoId: trabajo.id,
                cargo: trabajo.cargo,
                descripcion: trabajo.descripcion,
                trabajadores: trabajadores || []
            }
        })

    const result = await Promise.all(promesasEstructura)
    return result
}