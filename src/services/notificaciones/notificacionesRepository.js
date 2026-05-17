import {supabase} from '../supabaseClient'
import Notificacion from '../../models/Notificacion'

export async function createNotificacion(notificacionData) {
    const {data, error} = await supabase
        .from('Notificaciones')
        .insert([
            {
                created_at: notificacionData.createdAt,
                descripcion: notificacionData.descripcion,
                cabecera: notificacionData.cabecera,
                vista: notificacionData.vista,
                user_id: notificacionData.userId
            }
        ])
        .select()

    if (error) {
        console.error("Error creando la notificacion:", error.message)
        throw error
    }

    return Notificacion.fromSupabase(data[0])
}

export async function getNoficicacionById(notificacionId){
    const {data, error} = await supabase
        .from('Notificaciones')
        .select('*')
        .eq('id', notificacionId)
        .single()
    
    if (error) {
        console.error("Error consultando la notificacion:", error.message)
        return null
    }

    return data ? Notificacion.fromSupabase(data) : null
}

export async function getNotificacionesByUserId(userId){
    const {data, error} = await supabase
        .from('Notificaciones')
        .select('*')
        .eq('user_id', userId)

    if (error) {
        console.error("Error consultando las notificaciones:", error.message)
        return []
    }

    if (!data) {
        return []
    }

    return data.map(datoPlano => Notificacion.fromSupabase(datoPlano))
}

export async function updateNotificacion(notificacionId, cambios){
    const datosUpdate = {}
    if (cambios.createdAt) datosUpdate.created_at = cambios.createdAt
    if (cambios.descripcion) datosUpdate.descripcion = cambios.descripcion
    if (cambios.cabecera) datosUpdate.cabecera = cambios.cabecera
    if (cambios.vista) datosUpdate.vista = cambios.vista
    if (cambios.userId) datosUpdate.user_id = cambios.userId

    const {data, error} = await supabase
        .from('Notificaciones')
        .update(datosUpdate)
        .eq('id', notificacionId)
        .select()

    if (error){
        console.error("Error actualizando la notificacion", error.message)
    }

    return data && data.length ? Notificacion.fromSupabase(data[0]) : null
}

export async function deleteNotificacionById(notificacionId){
    const {data, error} = await supabase
        .from('Notificaciones')
        .delete()
        .eq('id', notificacionId)
        .select()

    if (error) {
        console.error("Error eliminando la notificacion", error.message)
    }

    return data.length > 0
}