import {supabase} from '../supabaseClient'
import Trabajo from '../../models/Trabajo'

export async function createTrabajo(trabajoData){
    const {data, error} = await supabase
        .from('Trabajos')
        .insert([
            {
                cargo: trabajoData.cargo,
                fecha_inicio: trabajoData.fechaInicio,
                fecha_fin: trabajoData.fechaFin,
                descripcion: trabajoData.descripcion,
                ubicacion: trabajoData.ubicacion,
                es_jornada_flexible: trabajoData.esJornadaFlexible,
                es_jornada_continua: trabajoData.esJornadaContinua,
                empleador_id: trabajoData.empleadorId
            }
        ])
        .select()

    if (error) {
        console.error("Error creando el trabajo:", error.message)
        throw error
    }

    return Trabajo.fromSupabase(data[0])
}

export async function getTrabajoById(trabajoId){
    const {data, error} = await supabase
        .from('Trabajos')
        .select('*')
        .eq('id', trabajoId)
        .single()

    if (error) {
        console.error("Error consultando el trabajo:", error.message)
    }

    return data ? Trabajo.fromSupabase(data) : null
}

export async function getAllTrabajosByEmpleadorId(empleadorId){
    const {data, error} = await supabase
        .from('Trabajos')
        .select('*')
        .eq('empleador_id', empleadorId)

    if (error) {
        console.error("Error consultando los trabajos", error.message)
        return []
    }

    if (!data) {
        return []
    }

    return data.map(datoPlano => Trabajo.fromSupabase(datoPlano))
}

export async function updateTrabajo(trabajoId, cambios){
    const datosUpdate = {}

    if (cambios.cargo) datosUpdate.cargo = cambios.cargo
    if (cambios.fechaInicio) datosUpdate.fecha_inicio = cambios.fechaInicio
    if (cambios.fechaFin) datosUpdate.fecha_fin = cambios.fechaFin
    if (cambios.descripcion) datosUpdate.descripcion = cambios.descripcion
    if (cambios.empleadorId) datosUpdate.empleador_id = cambios.empleadorId

    const {data, error} = await supabase
        .from('Trabajos')
        .update(datosUpdate)
        .eq('id', trabajoId)
        .select()

    if (error) {
        console.error("Error actualizando el trabajo:", error.message)
    }

    return data && data.length > 0 ? Trabajo.fromSupabase(data[0]) : null
}

export async function deleteTrabajoById(trabajoId){
    const {data, error} = await supabase
        .from('Trabajos')
        .delete()
        .eq('id', trabajoId)
        .select()

    if (error) {
        console.error("Error eliminando el trabajo", error.message)
    }

    return data.length > 0
}