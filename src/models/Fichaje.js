class Fichaje {
    constructor(id, createdAt, ubicacion, tipo, userId){
        this.id = id
        this.createdAt = createdAt
        this.ubicacion = ubicacion
        this.tipo = tipo
        this.userId = userId
    }

    static fromSupabase(datosDB){
        return new Fichaje(datosDB.id, datosDB.created_at, datosDB.ubicacion, datosDB.tipo, datosDB.user_id)
    }
}

export default Fichaje