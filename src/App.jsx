import './App.css'
import { NavLink, Routes, Route } from 'react-router-dom'
import SignIn from './screens/SignIn'
import SignUp from './screens/SignUp'
import Perfil from './screens/Perfil'
import Fichaje from './screens/Fichaje'
import HistorialFichajes from './screens/HistorialFichajes'
import GruposDeTrabajo from './screens/GruposDeTrabajo'
import DetallesTrabajo from './screens/DetallesTrabajo'
import { useEffect, useState } from 'react'
import { supabase } from './services/supabaseClient'

function App() {
  const [sesion, setSesion] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSesion(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log("Evento de Auth:", _event);
      setSesion(session);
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
            <div className='flex gap-20'>
              <NavLink to="/perfil">Perfil</NavLink>
              <NavLink to="/fichaje">Fichaje</NavLink>
              <NavLink to="/historial">Historial</NavLink>
              <NavLink to="/puestos">Puestos de trabajo</NavLink>
            </div>
          )}
        </nav>
      </header>
      <Routes>
        <Route path="/signIn" element={<SignIn/>}/>
        <Route path="/signUp" element={<SignUp/>}/>
        <Route path="/perfil" element={<Perfil/>}/>
        <Route path="/trabajo/:id" element={<DetallesTrabajo/>}/>
        <Route path="/fichaje" element={<Fichaje/>}/>
        <Route path="historial" element={<HistorialFichajes/>}/>
        <Route path="/puestos" element={<GruposDeTrabajo/>}/>
      </Routes>
    </>
  )
}

export default App
