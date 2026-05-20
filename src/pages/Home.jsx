// Home.jsx muestra la pantalla principal del usuario una vez que ya está autenticado.
// También se asegura de que la página no esté disponible si no existe token.
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav' // Componente de navegación que se muestra cuando el usuario está logueado.

const Home = () => {
  const navigate = useNavigate() // Hook de react-router para redirigir programáticamente.
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
  // El usuario puede haber elegido guardar la sesión en localStorage o sessionStorage.
  const user = localStorage.getItem('fakestore_user') || sessionStorage.getItem('fakestore_user') || ''

  useEffect(() => {
    // Si no hay token, redirige al login.
    if (!token) {
      navigate('/')
    }
  }, [navigate, token])

  const handleLogout = () => {
    // Borra todos los datos de sesión del almacenamiento local y de sesión.
    localStorage.removeItem('fakestore_token')
    localStorage.removeItem('fakestore_user')
    localStorage.removeItem('fakestore_email')
    sessionStorage.removeItem('fakestore_token')
    sessionStorage.removeItem('fakestore_user')
    sessionStorage.removeItem('fakestore_email')
    navigate('/') // Redirige al login después de cerrar sesión.
  }

  return (
    <div className="flex flex-row min-h-screen bg-slate-50">
      {token && <Nav />} {/* Muestra la navegación lateral solo si hay token. */}
      
      <div className="flex flex-col items-center justify-center flex-grow p-4">
        {/* Tarjeta contenedora con la estética gris oscuro y bordes redondeados */}
        <div className="w-full max-w-xl bg-[#5d595c] rounded-[2rem] p-10 shadow-xl text-white text-center">
          
          <header className="text-center">
            <h1 className="text-3xl font-bold tracking-wide">
              Bienvenido{user ? `, ${user}` : ''}
            </h1>
            <p className="mt-4 text-sm text-slate-300">
              Explora las funcionalidades y disfruta de la experiencia.
            </p>
          </header>

          <main className="mt-8">
            <button 
              onClick={handleLogout} 
              className="px-8 py-3 text-sm font-medium text-white bg-[#7679a8] rounded-xl hover:bg-[#666994] transition duration-200 shadow-md"
            >
              Cerrar Sesión
            </button>
          </main>

        </div>
      </div>
    </div>
  )
}

export default Home