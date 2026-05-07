import Dia from "./Dia"

class Horario {
    constructor(id, entrada, salida, trabajoId){
        this.id = id
        this.entrada = entrada
        this.salida = salida
        this.trabajoId = trabajoId
    }

    static fromSupabase(datosDB){
        return new Horario(datosDB.id, datosDB.entrada, datosDB.salida, datosDB.trabajo_id)
    }
}

export default Horario