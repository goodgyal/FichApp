class Usuario {
    constructor(id, nombre, correo, rol, trabajoId) {
        this.id = id
        this.nombre = nombre
        this.correo = correo
        this.rol = rol
        this.trabajoId = trabajoId
    }

    static fromSupabase(datosDB){
        return new Usuario(datosDB.id, datosDB.nombre, datosDB.correo, datosDB.rol, datosDB.trabajo_id)
    }
}

export default Usuario