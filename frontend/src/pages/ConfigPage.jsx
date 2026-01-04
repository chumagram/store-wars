import { useEffect, useState } from 'react'

const ConfigPage = () => {
  const [config, setConfig] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const response = await fetch('/api/config', { credentials: 'include' })
        if (!response.ok) {
          throw new Error('No se pudo obtener la configuracion')
        }
        const data = await response.json()
        setConfig(data)
      } catch (err) {
        setError('No se pudo obtener la configuracion')
      }
    }

    loadConfig()
  }, [])

  return (
    <div className="d-flex justify-content-center">
      <div className="card form-card shadow-lg w-100" style={{ maxWidth: '42rem' }}>
        <div className="card-body">
          <h3 className="text-center text-warning mb-3">Configuraciones del servidor</h3>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          {!error && !config && <div className="text-center text-muted">Cargando...</div>}
          {config && (
            <div className="list-group">
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>Modo de despliegue</span>
                <strong className="text-warning">{config.modo}</strong>
              </div>
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>Sistema operativo</span>
                <strong className="text-warning">{config.os}</strong>
              </div>
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>ID de proceso</span>
                <strong className="text-warning">{config.idProcess}</strong>
              </div>
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>Puerto</span>
                <strong className="text-warning">{config.port}</strong>
              </div>
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>Version de Node.js</span>
                <strong className="text-warning">{config.nodeVersion}</strong>
              </div>
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>Tiempo maximo de sesion</span>
                <strong className="text-warning">{config.sessionTime}</strong>
              </div>
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>Persistencia de datos</span>
                <strong className="text-warning">{config.persistence}</strong>
              </div>
              <div className="list-group-item bg-dark text-light d-flex justify-content-between">
                <span>Email del administrador</span>
                <strong className="text-warning">{config.gmailAdmin}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ConfigPage
