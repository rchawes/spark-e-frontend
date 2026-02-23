import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // If not logged in, don't show the navbar
  if (!token) return null;

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Spark_e</Link>
      <div className="navbar-nav me-auto">
        <Link className="nav-link" to="/customers">Customers</Link>
        <Link className="nav-link" to="/jobs">Jobs</Link>
        <Link className="nav-link" to="/invoices">Invoices</Link>
      </div>
      <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
    </nav>
  );
}