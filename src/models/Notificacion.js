import Usuario from "./Usuario"

class Notificacion {
    constructor(id, createdAt, descripcion, cabecera, vista, userId) {
        this.id = id
        this.createdAt = createdAt
        this.descripcion = descripcion
        this.cabecera = cabecera
        this.vista = vista
        this.userId = userId
    }

    static fromSupabase(datosDB){
        return new Notificacion(datosDB.id, datosDB.created_at, datosDB.descripcion, datosDB.cabecera, datosDB.vista, datosDB.user_id)
    }
}

export default Notificacion