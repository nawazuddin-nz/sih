
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/base/Button';
import Input from '../../components/base/Input';
import Card from '../../components/base/Card';
import Modal from '../../components/base/Modal';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  
  // Registration form state
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'citizen' as 'citizen' | 'department',
    department: '',
    contact: ''
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      // Mock authentication logic
      if (email === 'admin@city.gov') {
        navigate('/admin');
      } else if (email.includes('department') || email.includes('@city.gov')) {
        navigate('/department');
      } else {
        navigate('/user');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (registerData.password !== registerData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setIsLoading(true);
    
    // Simulate registration process
    setTimeout(() => {
      setShowRegisterModal(false);
      setRegisterData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        userType: 'citizen',
        department: '',
        contact: ''
      });
      setIsLoading(false);
      
      // Auto-navigate based on user type
      if (registerData.userType === 'department') {
        navigate('/department');
      } else {
        navigate('/user');
      }
    }, 1000);
  };

  const quickLogin = (userType: 'admin' | 'department' | 'user') => {
    setIsLoading(true);
    setTimeout(() => {
      navigate(`/${userType}`);
      setIsLoading(false);
    }, 500);
  };

  const departments = [
    'Public Works',
    'Parks & Recreation', 
    'Water & Utilities',
    'Traffic Management',
    'Environmental Services'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <i className="ri-government-line text-white text-2xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CityReport</h1>
          <p className="text-gray-600">Civic Issue Reporting System</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign In</h2>
              <p className="text-gray-600">Access your dashboard</p>
            </div>

            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="Enter your email"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Enter your password"
              required
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          {/* Quick Access Demo */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-4 text-center">Quick Demo Access:</p>
            <div className="space-y-2">
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => quickLogin('admin')}
                disabled={isLoading}
              >
                <i className="ri-admin-line mr-2"></i>
                Admin Dashboard
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => quickLogin('department')}
                disabled={isLoading}
              >
                <i className="ri-building-line mr-2"></i>
                Department Dashboard
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => quickLogin('user')}
                disabled={isLoading}
              >
                <i className="ri-user-line mr-2"></i>
                User Dashboard
              </Button>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Don't have an account?{' '}
            <button 
              className="text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
              onClick={() => setShowRegisterModal(true)}
            >
              Register here
            </button>
          </p>
        </div>
      </div>

      {/* Registration Modal */}
      <Modal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        title="Create Account"
        size="lg"
      >
        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Full Name"
            value={registerData.name}
            onChange={(value) => setRegisterData(prev => ({ ...prev, name: value }))}
            placeholder="Enter your full name"
            required
          />

          <Input
            label="Email Address"
            type="email"
            value={registerData.email}
            onChange={(value) => setRegisterData(prev => ({ ...prev, email: value }))}
            placeholder="Enter your email"
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Account Type <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="userType"
                  value="citizen"
                  checked={registerData.userType === 'citizen'}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, userType: e.target.value as 'citizen' | 'department' }))}
                  className="mr-3"
                />
                <div>
                  <div className="font-medium text-gray-900">Citizen</div>
                  <div className="text-sm text-gray-500">Report issues</div>
                </div>
              </label>
              <label className="flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="userType"
                  value="department"
                  checked={registerData.userType === 'department'}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, userType: e.target.value as 'citizen' | 'department' }))}
                  className="mr-3"
                />
                <div>
                  <div className="font-medium text-gray-900">Department</div>
                  <div className="text-sm text-gray-500">Handle issues</div>
                </div>
              </label>
            </div>
          </div>

          {registerData.userType === 'department' && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  value={registerData.department}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, department: e.target.value }))}
                  required
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <Input
                label="Contact Number"
                value={registerData.contact}
                onChange={(value) => setRegisterData(prev => ({ ...prev, contact: value }))}
                placeholder="Enter contact number"
                required
              />
            </>
          )}

          <Input
            label="Password"
            type="password"
            value={registerData.password}
            onChange={(value) => setRegisterData(prev => ({ ...prev, password: value }))}
            placeholder="Create a strong password"
            required
          />

          <Input
            label="Confirm Password"
            type="password"
            value={registerData.confirmPassword}
            onChange={(value) => setRegisterData(prev => ({ ...prev, confirmPassword: value }))}
            placeholder="Confirm your password"
            required
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowRegisterModal(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading || !registerData.name || !registerData.email || !registerData.password || !registerData.confirmPassword || (registerData.userType === 'department' && (!registerData.department || !registerData.contact))}
            >
              {isLoading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
