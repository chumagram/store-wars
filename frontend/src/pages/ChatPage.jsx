import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { io } from 'socket.io-client'
import { forceLogout, getCookie, readAliasFromCookie, readEmailFromCookie } from '../utils/cookies'

const ChatPage = () => {
  const { email: emailParam } = useParams()
  const [messages, setMessages] = useState([])
  const [messageText, setMessageText] = useState('')
  const [alias, setAlias] = useState('')
  const [error, setError] = useState('')
  const socketRef = useRef(null)

  const filterEmail = emailParam ? decodeURIComponent(emailParam) : null

  useEffect(() => {
    const session = getCookie('connect.sid')
    if (!session) {
      forceLogout()
      return
    }
    setAlias(readAliasFromCookie() || '')

    const socket = io('/', { withCredentials: true })
    socketRef.current = socket

    socket.on('mensajeria', (data) => {
      setMessages(data)
    })

    return () => {
      socket.off('mensajeria')
      socket.disconnect()
    }
  }, [])

  const displayedMessages = useMemo(() => {
    if (filterEmail) {
      return messages.filter((msg) => msg.author === filterEmail)
    }
    return messages
  }, [messages, filterEmail])

  const handleSend = (event) => {
    event.preventDefault()
    if (!messageText.trim()) return
    const email = readEmailFromCookie()
    if (!email) {
      setError('Sesion expirada, vuelve a iniciar.')
      forceLogout()
      return
    }
    socketRef.current?.emit('new-message', { email, text: messageText.trim() })
    setMessageText('')
  }

  return (
    <div className="d-flex justify-content-center">
      <div className="card chat-card shadow-lg w-100" style={{ maxWidth: '50rem' }}>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h3 className="mb-0">{filterEmail ? 'Mensajes filtrados' : 'Centro de mensajes'}</h3>
              {alias && <p className="mb-0 text-warning small">Sesion iniciada como: {alias}</p>}
              {filterEmail && (
                <p className="mb-0 text-warning small">Filtrando por: {filterEmail}</p>
              )}
            </div>
          </div>

          {!filterEmail && (
            <form className="mb-3" onSubmit={handleSend}>
              <div className="row g-2">
                <div className="col-12 col-md-9">
                  <input
                    id="message"
                    name="message"
                    type="text"
                    className="form-control bg-dark text-light"
                    placeholder="Escribe un mensaje"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    required
                  />
                </div>
                <div className="col-12 col-md-3 d-grid">
                  <button type="submit" className="btn btn-warning">
                    Enviar
                  </button>
                </div>
              </div>
            </form>
          )}

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <div className="d-flex flex-column gap-2">
            {displayedMessages.length === 0 && (
              <div className="text-center text-muted">Aun no hay mensajes.</div>
            )}
            {displayedMessages.map((msg) => {
              const timestamp = msg.createdAt ? new Date(msg.createdAt) : null
              const formattedDate = timestamp ? timestamp.toLocaleDateString() : ''
              const formattedTime = timestamp ? timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''
              return (
                <div key={msg._id || `${msg.author}-${msg.createdAt}`} className="p-3 rounded message-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="message-author">{msg.author}</span>
                    <span className="message-time">
                      {formattedDate} {formattedTime}
                    </span>
                  </div>
                  <p className="mb-0">{msg.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatPage
