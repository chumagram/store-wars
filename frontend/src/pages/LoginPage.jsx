import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { clearCookie, getCookie } from '../utils/cookies'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const hasErr = getCookie('initErr')
    if (hasErr) {
      setError('Usuario incorrecto. Verifica el mail o registrate.')
      clearCookie('initErr')
    }
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const body = new URLSearchParams({ username, password })
      const response = await fetch('/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        credentials: 'include',
        redirect: 'follow',
      })

      const errorCookie = getCookie('initErr')
      if (errorCookie) {
        setError('Usuario incorrecto. Verifica el mail o registrate.')
        clearCookie('initErr')
        setLoading(false)
        return
      }

      if (!response.ok) {
        setError('No se pudo iniciar sesion. Intenta nuevamente.')
        setLoading(false)
        return
      }

      navigate('/chat')
    } catch (err) {
      setError('No se pudo iniciar sesion. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex justify-content-center">
      <div className="card form-card shadow-lg w-100" style={{ maxWidth: '32rem' }}>
        <div className="card-body p-4">
          <h2 className="text-center text-warning mb-3">Inicio de sesion</h2>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                Email
              </label>
              <input
                id="username"
                name="username"
                type="email"
                className="form-control bg-dark text-light"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Contrasena
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="form-control bg-dark text-light"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? 'Iniciando...' : 'Iniciar sesion'}
              </button>
              <Link to="/registrarse" className="btn btn-outline-warning">
                Registrarse
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
