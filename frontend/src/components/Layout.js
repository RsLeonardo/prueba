import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import {
  Menu,
  X,
  Home,
  Users,
  Package,
  FileText,
  CreditCard,
  Building2,
  AlertCircle,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown
} from 'lucide-react';

export const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [gestionOpen, setGestionOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = user?.role === 'administrador' ? [
    { icon: Home, label: 'Inicio', path: '/dashboard' },
    {
      icon: FileText,
      label: 'Gestión',
      submenu: [
        { label: 'Propietarios', path: '/propietarios' },
        { label: 'Proveedores', path: '/proveedores' },
        { label: 'Relación de Gastos', path: '/gastos' },
      ]
    },
    { icon: CreditCard, label: 'Recibos', path: '/recibos' },
    { icon: Package, label: 'Pagos', path: '/pagos' },
    { icon: Building2, label: 'Banco', path: '/banco' },
    { icon: AlertCircle, label: 'Morosidad', path: '/morosidad' },
    { icon: BarChart3, label: 'Reportes', path: '/reportes' },
    { icon: Settings, label: 'Configuración', path: '/configuracion' },
  ] : [
    { icon: Home, label: 'Inicio', path: '/dashboard' },
    { icon: FileText, label: 'Mis Recibos', path: '/mis-recibos' },
    { icon: CreditCard, label: 'Mis Pagos', path: '/mis-pagos' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <h1 className="text-xl font-bold text-gray-900">Sistema de Condominios</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user?.nombre}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'w-64' : 'w-0'
          } bg-white border-r border-gray-200 transition-all duration-300 overflow-hidden`}
        >
          <nav className="p-4 space-y-2">
            {menuItems.map((item, index) => (
              item.submenu ? (
                <div key={index}>
                  <button
                    onClick={() => setGestionOpen(!gestionOpen)}
                    className="w-full flex items-center justify-between px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronDown className={`h-4 w-4 transition-transform ${gestionOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {gestionOpen && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.submenu.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={subItem.path}
                          className={`block px-4 py-2 text-sm rounded-lg transition-colors ${
                            location.pathname === subItem.path
                              ? 'bg-green-50 text-green-700 font-medium'
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={index}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-green-50 text-green-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              )
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};