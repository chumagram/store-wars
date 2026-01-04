import { Link } from 'react-router-dom'

const Header = () => (
  <header className="text-center py-3">
    <Link to="/" className="text-decoration-none">
      <img
        src="/images/tittle.webp"
        alt="Store Wars"
        className="img-fluid"
        style={{ maxWidth: '320px' }}
      />
    </Link>
  </header>
)

export default Header
