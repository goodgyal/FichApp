import './App.css'
import { NavLink, Routes, Route } from 'react-router-dom'
import SignIn from './screens/SignIn'
import SignUp from './screens/SignUp'
import Perfil from './screens/Perfil'
import Fichaje from './screens/Fichaje'
import HistorialFichajes from './screens/HistorialFichajes'
import GruposDeTrabajo from './screens/GruposDeTrabajo'
import DetallesTrabajo from './screens/DetallesTrabajo'
import DetallesNotificacion from './screens/DetallesNotificacion'
import VentanaDeNotificaciones from './screens/VentanaDeNotificaciones'
import { useEffect, useState } from 'react'
import { supabase } from './services/supabaseClient'
import campana from './assets/icons/campana.png'
import { getNotificacionesByUserId } from './services/notificaciones/notificacionesRepository'

function App() {
  const [sesion, setSesion] = useState(null);
  const [notificaciones, setNotificaciones] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSesion(session);
      setNotificaciones(await getNotificacionesByUserId(session.user.id))
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      console.log("Evento de Auth:", _event);
      setSesion(session);
      setNotificaciones(await getNotificacionesByUserId(session.user.id))
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [])

  return (
    <>
      <header className='bg-black text-white p-4'>
        <nav className='flex gap-4 justify-center'>
          {!sesion && (
            <NavLink to="/signIn">Identificación</NavLink>
          )}
          {sesion && (
            <div className='flex w-full'>
              <div className='flex justify-center gap-20 w-49/50'>
                <NavLink to="/perfil">Perfil</NavLink>
                <NavLink to="/fichaje">Fichaje</NavLink>
                <NavLink to="/historial">Historial</NavLink>
                <NavLink to="/puestos">Puestos de trabajo</NavLink>
              </div>
              <div className='w-1/50'>
                <NavLink to="/notificaciones" className="flex">
                  <img className='h-6 w-6' src={campana}/>
                  <p>{notificaciones.length}</p>
                </NavLink>
              </div>
            </div>
          )}
        </nav>
      </header>
      <Routes>
        <Route path="/signIn" element={<SignIn/>}/>
        <Route path="/signUp" element={<SignUp/>}/>
        <Route path="/perfil" element={<Perfil/>}/>
        <Route path="/trabajo/:id" element={<DetallesTrabajo/>}/>
        <Route path="/notificacion/:id" element={<DetallesNotificacion/>}/>
        <Route path="/fichaje" element={<Fichaje/>}/>
        <Route path="historial" element={<HistorialFichajes/>}/>
        <Route path="/puestos" element={<GruposDeTrabajo/>}/>
        <Route path="/notificaciones" element={<VentanaDeNotificaciones/>}/>
      </Routes>
    </>
  )
}

export default App
