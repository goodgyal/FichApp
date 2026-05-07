import { supabase } from '../supabaseClient'
import Dia from '../../models/Dia'

export async function createDia(diaData) {
    const { data, error } = await supabase
        .from('Dias')
        .insert([
            {
                dia_semana: diaData.diaSemana,
                horario_id: diaData.horarioId
            }
        ])
        .select();

    if (error) {
        console.error("Error creando el día:", error.message)
        throw error
    }

    return Dia.fromSupabase(data[0])
}

export async function getDiaById(diaId){
    const {data, error} = await supabase
        .from('Dias')
        .select('*')
        .eq('id', diaId)
        .single()
    
    if (error) {
        console.error("Error consultando el día:", error.message)
        return null
    }

    return data ? Dia.fromSupabase(data) : null;
}

export async function getAllDiasByHorarioId(horarioId){
    const {data, error} = await supabase
        .from('Dias')
        .select('*')
        .eq('horario_id', horarioId)

    if (error) {
        console.error("Error consultando los días", error.message)
        return []
    }

    if (!data) {
        return []
    }

    return data.map(datoPlano => Dia.fromSupabase(datoPlano))
}

export async function updateDia(diaId, cambios){
    const datosUpdate = {}
    if (cambios.entrada) datosUpdate.entrada = cambios.entrada
    if (cambios.salida) datosUpdate.salida = cambios.salida
    if (cambios.diaSemana) datosUpdate.dia_semana = cambios.diaSemana
    if (cambios.horarioId) datosUpdate.horario_id = cambios.horarioId

    const {data, error} = await supabase
        .from('Dias')
        .update(datosUpdate)
        .eq('id', diaId)
        .select()

    if (error) {
        console.error("Error actualizando el día", error.message)
    }

    return data && data.length > 0 ? Dia.fromSupabase(data[0]) : null
}

export async function deleteDiaById(diaId){
    const {data, error} = await supabase
        .from('Dias')
        .delete()
        .eq('id', diaId)
        .select()

    if (error) {
        console.error("Error eliminando el día:", error.message)
        return false
    }

    return data.length > 0
}