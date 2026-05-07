import Horario from "../../models/Horario";
import Trabajo from "../../models/Trabajo";
import { getUser } from "../authServices";
import { createTrabajo, getAllTrabajosByEmpleadorId } from "./trabajosRepository"
import { createHorario } from "../horarios/horariosRepository"
import { createDia } from "../dias/diasRepository";
import { createFechaFestiva } from "../fechaFestiva/fechasFestivasRepository";

export async function getTrabajos() {
    try {
        const user = await getUser()
        if (!user) {
            console.warn("No hay sesión de autenticación activa")
            return null
        }

        const trabajos = await getAllTrabajosByEmpleadorId(user.id)
        if (!trabajos){
            console.warn("No se han encontrado trabajos")
            return null
        }

        return trabajos
    } catch(error){
        console.error("Error en getTrabajos", error.message)
        return null
    }
    
}

export async function guardarTrabajo(trabajoData, l, m, x, j, v, s, d, entrada1, salida1, entrada2, salida2, festivos){
    
    // Queda por comprobar si trabajoData recibe los parametros adecuados
    const trabajo = await createTrabajo(trabajoData)
    if (trabajoData.esJornadaFlexible === "false") {
        const horario1 = await createHorario({entrada: entrada1, salida: salida1, trabajoId: trabajo.id})
        if (l) await createDia({diaSemana: "lunes", horarioId: horario1.id})
        if (m) await createDia({diaSemana: "martes", horarioId: horario1.id})
        if (x) await createDia({diaSemana: "miercoles", horarioId: horario1.id})
        if (j) await createDia({diaSemana: "jueves", horarioId: horario1.id})
        if (v) await createDia({diaSemana: "viernes", horarioId: horario1.id})
        if (s) await createDia({diaSemana: "sabado", horarioId: horario1.id})
        if (d) await createDia({diaSemana: "domingo", horarioId: horario1.id})
        
        if (trabajoData.esJornadaContinua === "false") {
            const horario2 = await createHorario({entrada: entrada2, salida: salida2, trabajoId: trabajo.id})
            if (l) await createDia({diaSemana: "lunes", horarioId: horario2.id})
            if (m) await createDia({diaSemana: "martes", horarioId: horario2.id})
            if (x) await createDia({diaSemana: "miercoles", horarioId: horario2.id})
            if (j) await createDia({diaSemana: "jueves", horarioId: horario2.id})
            if (v) await createDia({diaSemana: "viernes", horarioId: horario2.id})
            if (s) await createDia({diaSemana: "sabado", horarioId: horario2.id})
            if (d) await createDia({diaSemana: "domingo", horarioId: horario2.id})
        }
    }
    
    if (festivos) {
        festivos.map((festivo) => createFechaFestiva({fecha: festivo, trabajoId: trabajo.id}))
    }
    
    return true
}

