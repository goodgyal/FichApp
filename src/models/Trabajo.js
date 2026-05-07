import Horario from "./Horario"

class Trabajo {
    constructor(id, cargo, fechaInicio, fechaFin, descripcion, ubicacion, esJornadaFlexible, esJornadaContinua, empleadorId){
        this.id = id
        this.cargo = cargo
        this.fechaInicio = fechaInicio
        this.fechaFin = fechaFin
        this.descripcion = descripcion
        this.ubicacion = ubicacion
        this.esJornadaFlexible
        this.esJornadaContinua = esJornadaContinua
        this.empleadorId = empleadorId
    }

    static fromSupabase(datosDB){
        return new Trabajo(datosDB.id, datosDB.cargo, datosDB.fecha_inicio, datosDB.fecha_fin, datosDB.descripcion, datosDB.ubicacion, datosDB.es_jornada_flexible, datosDB.es_jornada_continua, datosDB.empleador_id)
    }
}

export default Trabajo