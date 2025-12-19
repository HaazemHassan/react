import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.service';

interface NavbarProps {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

export default function Navbar({ user }: NavbarProps) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-light bg-light border-bottom">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1">Project Management</span>
        <div className="d-flex align-items-center">
          <span className="me-3">Welcome, {user.firstName}!</span>
          <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
