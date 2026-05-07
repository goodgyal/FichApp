import FechaFestiva from "../../models/FechaFestiva";
import { supabase } from "../supabaseClient";

export async function createFechaFestiva (fechaData) {
    const {data, error} = await supabase
        .from("Fechas_festivas")
        .insert([
            {
                fecha: fechaData.fecha,
                trabajo_id: fechaData.trabajoId
            }
        ])
        .select()

    if ( error ) {
        console.error("Error creando fecha festiva", error.message)
        throw error
    }

    return FechaFestiva.fromSupabase(data[0])
}

export async function getFechaFestivaById(fechaFestivaId) {
    const {data, error} = await supabase
        .from('Fechas_festivas')
        .select('*')
        .eq('id', fechaFestivaId)
        .single()

    if (error) {
        console.error("Error consultando fecha festiva", error.message)
        return null
    }

    return data ? FechaFestiva.fromSupabase(data) : null
}

export async function getFechasFestivasByTrabajoId(trabajoId) {
    const {data, error} = await supabase
        .from('Fechas_festivas')
        .select('*')
        .eq('trabajo_id', trabajoId)

    if (error) {
        console.error("Error consultando fechas festivas", error.message)
        return []
    }

    if (!data) {
        return []
    }

    return data.map((datoPlano) => FechaFestiva.fromSupabase(datoPlano))
}

export async function updateFechaFestiva(fechaFestivaId, cambios) {
    const datosUpdate = {}
    if (cambios.fecha) datosUpdate.fecha = cambios.fecha
    if (cambios.trabajoId) datosUpdate.trabajo_id = cambios.trabajoId

    const {data, error} = await supabase
        .from('Fechas_festivas')
        .update(datosUpdate)
        .eq('id', fechaFestivaId)
        .select()

    if (error) console.error("Error actualizando el dia", error.message)

    return data && data.length > 0 ? FechaFestiva.fromSupabase(data[0]) : null
}

export async function deleteFechaFestivaById(fechaFestivaId) {
    const {data, error} = await supabase
        .from('Fechas_festivas')
        .delete()
        .eq('id', fechaFestivaId)
        .select()

    if (error) {
        console.error("Error eliminando la fecha festiva", error.message)
        return false
    }

    return data.length > 0
}