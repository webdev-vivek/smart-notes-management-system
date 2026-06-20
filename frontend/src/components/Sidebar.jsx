import { Heart, LogOut, Moon, NotebookTabs, Plus, Sun, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { assetUrl } from '../api/axios.js';

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300'
      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
  }`;

export default function Sidebar({ onClose }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="flex h-full w-72 flex-col border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center gap-3 px-2 py-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-teal-600 text-lg font-bold text-white">SN</div>
        <div>
          <p className="text-sm font-semibold">Smart Notes</p>
          <p className="text-xs text-slate-500">Management System</p>
        </div>
      </div>

      <nav className="mt-6 space-y-1" onClick={onClose}>
        <NavLink className={linkClass} to="/dashboard">
          <NotebookTabs className="h-4 w-4" /> Dashboard
        </NavLink>
        <NavLink className={linkClass} to="/favorites">
          <Heart className="h-4 w-4" /> Favorites
        </NavLink>
        <NavLink className={linkClass} to="/notes/new">
          <Plus className="h-4 w-4" /> New Note
        </NavLink>
        <NavLink className={linkClass} to="/profile">
          <User className="h-4 w-4" /> Profile
        </NavLink>
      </nav>

      <div className="mt-auto space-y-3">
        <button className="btn-secondary w-full" onClick={toggleTheme} type="button">
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
          <img
            alt={user?.username}
            className="h-10 w-10 rounded-full bg-slate-200 object-cover"
            src={user?.avatar ? assetUrl(user.avatar) : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username || 'User')}&background=0d9488&color=fff`}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{user?.username}</p>
            <p className="truncate text-xs text-slate-500">{user?.email}</p>
          </div>
          <button aria-label="Logout" className="rounded-md p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={handleLogout} type="button">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
