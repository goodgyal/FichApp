import { supabase } from "../supabaseClient";
import { createFichaje } from "./fichajesRepository";

export async function ficharAhora(tipo) {
    const { data: userRes, error: userErr} = await supabase.auth.getUser()
    if(userErr) throw userErr
    const userId = userRes.user?.id
    if(!userId) throw new Error("No hay usuario autenticado")

    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                try {
                    const { latitude, longitude } = pos.coords
                    const ubicacion = `POINT(${longitude} ${latitude})`;
                    const fichaje = await createFichaje( { ubicacion: ubicacion, tipo: tipo, userId: userId})
                    resolve(fichaje)
                } catch (e) {
                    reject(e)
                }
            },
            (err) => reject(err),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0}
        )
    })
}

export function filtrarFichajesPorFechas(fecha1, fecha2, fichajes) {
    const inicio = new Date(fecha1)
    const fin = new Date(fecha2)

    return fichajes.filter((fichaje) => {
        if (!fichaje.createdAt) return false
        const fechaFichaje = new Date(String(fichaje.createdAt).replace(" ", "T"))
        return fechaFichaje >= inicio && fechaFichaje <= fin
    })
}