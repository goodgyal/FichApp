import Horario from "./Horario"

class Dia {
    constructor(id, diaSemana, horarioId) {
        this.id = id
        this.diaSemana = diaSemana
        this.horarioId = horarioId
    }

    static fromSupabase(datosDB) {
        return new Dia(datosDB.id, datosDB.dia_semana, datosDB.horario_id)
    }
}

export default Dia