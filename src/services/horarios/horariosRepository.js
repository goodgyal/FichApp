import {supabase} from '../supabaseClient'
import Horario from '../../models/Horario'

export async function createHorario(horarioData) {
    const {data, error} = await supabase
        .from('Horarios')
        .insert([
            {
                entrada: horarioData.entrada,
                salida: horarioData.salida,
                trabajo_id: horarioData.trabajoId
            }
        ])
        .select()

    if (error) {
        console.error("Error creando el usuario", error.message)
        throw error
    }

    return Horario.fromSupabase(data[0])
}

export async function getHorarioById(horarioId) {
    const {data, error} = await supabase
        .from('Horarios')
        .select('*')
        .eq('id', horarioId)
        .single()

    if (error) {
        console.error(error)
        return null
    }

    return data ? Horario.fromSupabase(data) : null
}

export async function getHorariosByTrabajoId(trabajoId) {
    const {data, error} = await supabase
        .from('Horarios')
        .select('*')
        .eq('trabajo_id', trabajoId)

    if (error) {
        console.error("Error obteniendo los horarios", error.message)
        return []
    }
    
    if (!data) {
        console.error("Error consultando los trabajos")
        return []
    }

    return data.map(datoPlano => Horario.fromSupabase(datoPlano))
}

export async function updateHorarioById(horarioId, cambios) {
    const datosUpdate = {}
    if(cambios.esJornadaContinua) datosUpdate.es_jornada_continua = cambios.esJornadaContinua
    if (cambios.trabajoId) datosUpdate.trabajo_id = cambios.trabajoId
    
    const {data, error} = await supabase
        .from('Horarios')
        .update(datosUpdate)
        .eq('id', horarioId)
        .select()

    if (error){
        console.error("Error actualizando el horario:", error.message)
    }

    return data && data.length > 0 ? Horario.fromSupabase(data[0]) : null
}

export async function deleteHorarioById(horarioId) {
    const {data, error} = await supabase
        .from('Horarios')
        .delete()
        .eq('id', horarioId)
        .select()

    if (error) {
        console.error("Error eliminando el horario", error.message)
    }

    return data.length > 0
}