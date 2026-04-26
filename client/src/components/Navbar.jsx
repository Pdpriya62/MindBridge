import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const getNavLinks = () => {
    if (!user) return [];
    switch (user.role) {
      case 'patient':
        return [
          { path: '/patient/dashboard', label: 'Dashboard' },
          { path: '/patient/mood', label: 'Mood' },
          { path: '/patient/journal', label: 'Journal' },
          { path: '/patient/appointments', label: 'Appointments' },
          { path: '/patient/sessions', label: 'Sessions' },
          { path: '/patient/doctors', label: 'Doctors' }
        ];
      case 'doctor':
        return [
          { path: '/doctor/dashboard', label: 'Dashboard' },
          { path: '/doctor/appointments', label: 'Appointments' },
          { path: '/doctor/patients', label: 'Patients' },
          { path: '/doctor/schedule', label: 'Schedule' },
          { path: '/doctor/sessions', label: 'Sessions' }
        ];
      case 'admin':
        return [
          { path: '/admin/dashboard', label: 'Dashboard' },
          { path: '/admin/users', label: 'Users' },
          { path: '/admin/doctors', label: 'Doctors' }
        ];
      default:
        return [];
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = getNavLinks();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to={`/${user?.role}/dashboard`} className="text-xl font-bold">MindBridge</Link>
          <div className="flex items-center space-x-6">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-blue-200 transition ${location.pathname === link.path ? 'font-semibold' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center space-x-4">
              <span className="text-sm">{user?.full_name}</span>
              <button onClick={handleLogout} className="bg-blue-700 px-3 py-1 rounded hover:bg-blue-800 transition">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;