import { getHorariosByTrabajoId } from "../horarios/horariosRepository";
import { getAllDiasByHorarioId } from "./diasRepository";

export async function getDiasByTrabajoId (trabajoId) {
    let horarios = getHorariosByTrabajoId(trabajoId)
    let result = [], dias = []
    for (const horario of horarios) {
        dias = getAllDiasByHorarioId(horario.id)
        if (!dias) return []
        for (const dia of dias) {
            result.push(dia)
        }
    }
    return result
}