import Fichaje from "../../models/Fichaje";
import { supabase } from "../supabaseClient";

export async function createFichaje(fichajeData) {
    const {data, error} = await supabase
        .from("Fichajes")
        .insert([
            {
                created_at: fichajeData.createdAt,
                ubicacion: fichajeData.ubicacion,
                tipo: fichajeData.tipo,
                user_id: fichajeData.userId
            }
        ])

    if (error) {
        console.error("Error crando el fichaje:", error.message)
        throw error
    }

    return Fichaje.fromSupabase(data[0])
}

export async function getFichajeById(fichajeId) {
    const {data, error} = await supabase
        .from('Fichajes')
        .select('*')
        .eq('id', fichajeId)
        .single()

    if (error) {
        console.error("Error consultando el fichaje", error.message)
        return null
    }

    return data ? Fichaje.fromSupabase(data) : null
}

export async function getFichajesByUserId(userId) {
    const {data, error} = await supabase
        .from('Fichajes')
        .select('*')
        .eq('user_id', userId)

    if (error) {
        console.error("Error consultando los fichajes:", error.message)
        return []
    }

    if (!data) {
        return []
    }

    return data.map(datoPlano => Fichaje.fromSupabase(datoPlano))
}

export async function updateFichaje(fichajeId, cambios){
    const datosUpdate = {}
    if (cambios.createdAt) datosUpdate.created_at = cambios.createdAt
    if (cambios.ubicacion) datosUpdate.ubicacion = cambios.ubicacion
    if (cambios.tipo) datosUpdate.tipo = cambios.tipo
    if (cambios.userId) datosUpdate.user_id = cambios.userId

    const {data, error} = await supabase
        .from("Fichajes")
        .update(datosUpdate)
        .eq('id', fichajeId)
        .select()

    if (error) {
        console.error("Error actualizando el fichaje")
    }

    return data && data.length ? Fichaje.fromSupabase(data) : 0
}

export async function deleteFichaje(id) {
    if (!id) throw new Error("[deleteFichaje] id es requerido")

    const { data, error } = supabase
        .from("Fichajes")
        .delete()
        .eq("id", id)
        .select("id")

    if (error) {
        console.error("Error eliminando el fichaje:", error.message)
    }
    return data.length > 0
}