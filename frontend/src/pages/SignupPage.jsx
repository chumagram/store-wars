import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { clearCookie, getCookie } from '../utils/cookies'

const initialState = {
  name: '',
  username: '',
  lastname: '',
  password: '',
  age: '',
  alias: '',
  address: '',
}

const SignupPage = () => {
  const [formData, setFormData] = useState(initialState)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const hasErr = getCookie('registerErr')
    if (hasErr) {
      setError('Datos incorrectos. Revisa los campos e intenta otra vez.')
      clearCookie('registerErr')
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const body = new URLSearchParams(formData)
      const response = await fetch('/usuarios/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        credentials: 'include',
        redirect: 'follow',
      })

      const errorCookie = getCookie('registerErr')
      if (errorCookie) {
        setError('Datos incorrectos. Revisa los campos e intenta otra vez.')
        clearCookie('registerErr')
        setLoading(false)
        return
      }

      if (!response.ok) {
        setError('No se pudo crear el usuario. Intenta nuevamente.')
        setLoading(false)
        return
      }

      navigate('/')
    } catch (err) {
      setError('No se pudo crear el usuario. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex justify-content-center">
      <div className="card form-card shadow-lg w-100" style={{ maxWidth: '48rem' }}>
        <div className="card-body p-4">
          <h2 className="text-center text-warning mb-3">Registrarse</h2>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="name">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-control bg-dark text-light"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="username">
                  Email
                </label>
                <input
                  id="username"
                  name="username"
                  type="email"
                  className="form-control bg-dark text-light"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="lastname">
                  Apellido
                </label>
                <input
                  id="lastname"
                  name="lastname"
                  type="text"
                  className="form-control bg-dark text-light"
                  value={formData.lastname}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="password">
                  Contrasena
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="form-control bg-dark text-light"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label" htmlFor="age">
                  Edad
                </label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  className="form-control bg-dark text-light"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label" htmlFor="alias">
                  Usuario
                </label>
                <input
                  id="alias"
                  name="alias"
                  type="text"
                  className="form-control bg-dark text-light"
                  value={formData.alias}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label" htmlFor="address">
                  Direccion
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  className="form-control bg-dark text-light"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-4">
              <Link to="/" className="btn btn-outline-light">
                Cancelar
              </Link>
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? 'Creando...' : 'Crear cuenta'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SignupPage
