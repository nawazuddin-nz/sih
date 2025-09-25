
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  title: string;
  user?: {
    name: string;
    role: string;
  };
  onLogout?: () => void;
}

export default function Navbar({ title, user, onLogout }: NavbarProps) {
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {user && (
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              {onLogout && (
                <button
                  onClick={onLogout}
                  className="text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  <i className="ri-logout-box-line text-lg"></i>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
