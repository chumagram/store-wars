import Header from './Header'
import Footer from './Footer'

const Layout = ({ children }) => (
  <div className="app-shell d-flex flex-column min-vh-100 text-light">
    <Header />
    <main className="flex-grow-1 container py-4">{children}</main>
    <Footer />
  </div>
)

export default Layout
