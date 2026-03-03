import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { logoutUser } from '../../services/authService';
import { useUiStore } from '../../store/uiStore';

export default function Navbar() {
    const { user, clearUser } = useAuthStore();
    const navigate = useNavigate();
    const { theme, toggleTheme } = useUiStore();

    const handleLogout = async () => {
        const result = await logoutUser();
        if (result.success) {
            clearUser();
            navigate('/login');
        }
    };

    return (
        <nav className={`shadow-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">

                    <div className="flex items-center">
                        {/* Clases condicionales para el Logo */}
                        <Link to="/dashboard" className={`text-2xl font-bold ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
                            Task Manager Pro
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-lg font-medium transition-colors ${theme === 'dark' ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            {theme === 'dark' ? 'Light' : 'Dark'}
                        </button>

                        {/* Clases condicionales para el nombre de usuario */}
                        <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}>
                            {user?.displayName || user?.email}
                        </span>

                        <button
                            onClick={handleLogout}
                            className="btn-secondary"
                        >
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}