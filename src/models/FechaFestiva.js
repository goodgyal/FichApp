class FechaFestiva {
    constructor(id, fecha, trabajoId){
        this.id = id
        this.fecha = fecha
        this.trabajoId = trabajoId
    }

    static fromSupabase(datosDB){
        return new FechaFestiva(datosDB.id, datosDB.fecha, datosDB.trabajo_id)
    }
}

export default FechaFestiva