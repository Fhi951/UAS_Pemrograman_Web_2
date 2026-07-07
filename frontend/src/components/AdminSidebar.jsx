import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Tag,
  MessageSquare,
  LogOut,
  ShoppingBag,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const menuItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: Tag },
  { to: '/admin/messages', label: 'Messages', icon: MessageSquare },
];

export default function AdminSidebar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <aside className="w-64 min-h-screen glass-dark border-r border-white/5 flex flex-col shrink-0">
      {/* Brand */}
      <div className="p-5 border-b border-white/5">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center red-glow">
            <ShoppingBag size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              AUTO<span className="text-red-500">PARTS</span>
            </p>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </NavLink>
      </div>

      {/* User info */}
      <div className="px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-red-400 font-medium uppercase tracking-wider">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `sidebar-link flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'active text-red-400 bg-red-950/20'
                  : 'text-gray-400 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} className={isActive ? 'text-red-400' : ''} />
                <span>{item.label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto text-red-400" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Back to site & Logout */}
      <div className="p-3 border-t border-white/5 space-y-1">
        <NavLink
          to="/"
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <ShoppingBag size={18} />
          Kembali ke Website
        </NavLink>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-400 hover:text-red-400 hover:bg-red-950/20 transition-all"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
