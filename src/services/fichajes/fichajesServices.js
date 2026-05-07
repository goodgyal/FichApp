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
                    const fichaje = await createFichaje( { userId, lat: latitude, lon: longitude, tipo: tipo})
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