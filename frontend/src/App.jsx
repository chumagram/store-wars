import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ChatPage from './pages/ChatPage'
import ConfigPage from './pages/ConfigPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'

const App = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/registrarse" element={<SignupPage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/chat/:email" element={<ChatPage />} />
      <Route path="/config" element={<ConfigPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Layout>
)

export default App
