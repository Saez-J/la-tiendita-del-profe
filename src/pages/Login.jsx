// Login.jsx contiene la pantalla de inicio de sesión.
// Para este ejemplo se usa un usuario fijo en memoria y se crea un token falso.
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// Lista de usuarios válidos usados solo para la demo del login.
// Esta lista no viene de ninguna API; es solo un conjunto de credenciales locales.
const users = [
  {
    id: 1,
    email: 'john@gmail.com',
    username: 'johnd',
    password: 'm38rmF$'
  },
  {
    id: 2,
    email: 'morrison@gmail.com',
    username: 'mor_2314',
    password: '83r5^_'
  },
  {
    id: 3,
    email: 'kevin@gmail.com',
    username: 'kevinryan',
    password: 'kev02937@'
  }
]

const Login = () => {
  // Estados para controlar los campos del formulario y su comportamiento.
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Si ya existe un token, el usuario ya está autenticado.
    // Entonces redirige directamente a la página de inicio.
    const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
    if (token) {
      navigate('/home')
    }
  }, [navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    // Validación simple de los campos antes de continuar.
    if (!email.trim() || !password) {
      setError('Por favor completa email y contraseña.')
      return
    }

    setLoading(true)

    try {
      // Busca en la lista local de usuarios el email y contraseña ingresados.
      const user = users.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
      )

      if (!user) {
        // Si no existe, se lanza un error y se muestra al usuario.
        throw new Error('Email o contraseña incorrectos.')
      }

      // Se genera un token falso para simular autenticación.
      const token = `token-${user.id}-${Date.now()}`
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('fakestore_token', token)
      storage.setItem('fakestore_user', user.username)
      storage.setItem('fakestore_email', user.email)

      // Redirige a la página de inicio luego de iniciar sesión.
      navigate('/home')
    } catch (error_) {
      setError(error_.message || 'Error al iniciar sesión. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {/* Tarjeta contenedora principal gris oscuro */}
      <div className="w-full max-w-[440px] bg-[#5d595c] rounded-[2rem] p-10 shadow-xl text-white">
        
        <div className="w-full">
          <div>
            {/* Títulos actualizados al diseño */}
            <h1 className="text-3xl font-bold tracking-wide">¡Bienvenidos!</h1>
            <p className="text-sm text-slate-300 mt-1 mb-8">Ingresa tus credenciales para iniciar</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Campo Correo Electrónico */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold tracking-wider text-slate-200">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="usuario@dominio.com"
                className="w-full bg-[#757276] text-white rounded-xl py-3 px-4 outline-none border-none transition placeholder-slate-400/70"
                required
              />
            </div>

            {/* Campo Contraseña */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold tracking-wider text-slate-200">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="********"
                className="w-full bg-[#757276] text-white rounded-xl py-3 px-4 outline-none border-none transition placeholder-slate-400/70"
                required
              />
            </div>

            {/* Opciones adicionales: Recordar y Olvidaste contraseña */}
            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 rounded border-none bg-[#757276] text-indigo-500 focus:ring-0 focus:ring-offset-0"
                />
                Guardar sesión
              </label>
              <button 
                type="button" 
                className="text-xs text-slate-300 hover:underline transition"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            {/* Contenedor de Error */}
            {error && (
              <div className="rounded-xl bg-red-900/30 border border-red-500/20 px-4 py-2 text-xs text-red-300 text-center" role="alert" aria-live="polite">
                {error}
              </div>
            )}

            {/* Botón de envío morado/azul */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7679a8] hover:bg-[#666994] text-white font-medium py-3 rounded-xl transition duration-200 shadow-md disabled:cursor-not-allowed disabled:opacity-50 mt-4 text-sm"
            >
              {loading ? 'Ingresando...' : 'Iniciar Sesión'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login