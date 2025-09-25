import React, { useState } from 'react';
import Navbar from '../../../components/feature/Navbar';
import Sidebar from '../../../components/feature/Sidebar';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';
import Input from '../../../components/base/Input';
import Modal from '../../../components/base/Modal';
import Tabs from '../../../components/base/Tabs';
import { useNavigate } from 'react-router-dom';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'citizen' | 'department' | 'admin';
  department?: string;
  contact?: string;
  issues_reported: number;
  issues_resolved: number;
  joined_date: string;
  last_active: string;
  status: 'active' | 'inactive' | 'suspended';
  avatar?: string;
}

export default function AdminUsers() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice.johnson@email.com',
      role: 'citizen',
      issues_reported: 8,
      issues_resolved: 6,
      joined_date: '2023-09-15T08:30:00Z',
      last_active: '2024-01-20T14:22:00Z',
      status: 'active',
      contact: '+1-555-0201'
    },
    {
      id: '2',
      name: 'John Smith',
      email: 'john.smith@city.gov',
      role: 'department',
      department: 'Public Works',
      issues_reported: 2,
      issues_resolved: 52,
      joined_date: '2023-01-15T09:00:00Z',
      last_active: '2024-01-20T16:45:00Z',
      status: 'active',
      contact: '+1-555-0101'
    },
    {
      id: '3',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@city.gov',
      role: 'department',
      department: 'Parks & Recreation',
      issues_reported: 1,
      issues_resolved: 35,
      joined_date: '2023-02-01T10:30:00Z',
      last_active: '2024-01-20T11:30:00Z',
      status: 'active',
      contact: '+1-555-0102'
    },
    {
      id: '4',
      name: 'City Administrator',
      email: 'admin@city.gov',
      role: 'admin',
      issues_reported: 0,
      issues_resolved: 0,
      joined_date: '2023-01-01T00:00:00Z',
      last_active: '2024-01-20T17:00:00Z',
      status: 'active',
      contact: '+1-555-0100'
    },
    {
      id: '5',
      name: 'Bob Smith',
      email: 'bob.smith@email.com',
      role: 'citizen',
      issues_reported: 5,
      issues_resolved: 4,
      joined_date: '2023-11-20T12:15:00Z',
      last_active: '2024-01-19T09:30:00Z',
      status: 'active',
      contact: '+1-555-0202'
    },
    {
      id: '6',
      name: 'Carol Davis',
      email: 'carol.davis@email.com',
      role: 'citizen',
      issues_reported: 12,
      issues_resolved: 8,
      joined_date: '2023-08-10T14:45:00Z',
      last_active: '2024-01-18T16:20:00Z',
      status: 'active',
      contact: '+1-555-0203'
    },
    {
      id: '7',
      name: 'Mike Davis',
      email: 'mike.davis@city.gov',
      role: 'department',
      department: 'Water & Utilities',
      issues_reported: 3,
      issues_resolved: 29,
      joined_date: '2023-01-20T14:15:00Z',
      last_active: '2024-01-20T13:15:00Z',
      status: 'active',
      contact: '+1-555-0103'
    },
    {
      id: '8',
      name: 'David Wilson',
      email: 'david.wilson@email.com',
      role: 'citizen',
      issues_reported: 3,
      issues_resolved: 2,
      joined_date: '2023-12-05T10:20:00Z',
      last_active: '2024-01-15T08:45:00Z',
      status: 'suspended',
      contact: '+1-555-0204'
    },
    {
      id: '9',
      name: 'Emma Thompson',
      email: 'emma.thompson@email.com',
      role: 'citizen',
      issues_reported: 6,
      issues_resolved: 5,
      joined_date: '2023-10-12T11:30:00Z',
      last_active: '2024-01-12T15:20:00Z',
      status: 'inactive',
      contact: '+1-555-0205'
    },
    {
      id: '10',
      name: 'Frank Miller',
      email: 'frank.miller@email.com',
      role: 'citizen',
      issues_reported: 7,
      issues_resolved: 3,
      joined_date: '2023-07-22T09:10:00Z',
      last_active: '2024-01-20T12:00:00Z',
      status: 'active',
      contact: '+1-555-0206'
    }
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'citizen' as 'citizen' | 'department' | 'admin',
    department: '',
    contact: ''
  });

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', path: '/admin' },
    { id: 'issues', label: 'All Issues', icon: 'ri-file-list-line', path: '/admin/issues' },
    { id: 'departments', label: 'Departments', icon: 'ri-building-line', path: '/admin/departments' },
    { id: 'users', label: 'Users', icon: 'ri-user-line', path: '/admin/users' },
    { id: 'reports', label: 'Reports', icon: 'ri-bar-chart-line', path: '/admin/reports' }
  ];

  const departments = [
    'Public Works',
    'Parks & Recreation',
    'Water & Utilities',
    'Traffic Management',
    'Environmental Services',
    'Building & Safety'
  ];

  const tabs = [
    { id: 'all', label: 'All Users', count: users.length },
    { id: 'citizen', label: 'Citizens', count: users.filter(u => u.role === 'citizen').length },
    { id: 'department', label: 'Department', count: users.filter(u => u.role === 'department').length },
    { id: 'admin', label: 'Admins', count: users.filter(u => u.role === 'admin').length }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (user.department && user.department.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTab = activeTab === 'all' || user.role === activeTab;
    return matchesSearch && matchesTab;
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'department': return 'bg-blue-100 text-blue-800';
      case 'citizen': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      id: Date.now().toString(),
      ...newUser,
      issues_reported: 0,
      issues_resolved: 0,
      joined_date: new Date().toISOString(),
      last_active: new Date().toISOString(),
      status: 'active'
    };
    
    setUsers([...users, user]);
    setShowAddModal(false);
    setNewUser({
      name: '',
      email: '',
      role: 'citizen',
      department: '',
      contact: ''
    });
  };

  const handleEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    
    setUsers(users.map(user => 
      user.id === editingUser.id ? editingUser : user
    ));
    setEditingUser(null);
  };

  const toggleUserStatus = (id: string, newStatus: 'active' | 'inactive' | 'suspended') => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, status: newStatus } : user
    ));
  };

  const deleteUser = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      
      <div className="flex-1 flex flex-col">
        <Navbar 
          title="User Management"
          user={{ name: 'City Administrator', role: 'admin' }}
          onLogout={() => navigate('/login')}
        />
        
        <div className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Users</h1>
              <p className="text-gray-600">Manage system users and their permissions</p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowAddModal(true)}
            >
              <i className="ri-user-add-line mr-2"></i>
              Add User
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-user-line text-blue-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{users.length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-team-line text-green-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Citizens</p>
                  <p className="text-2xl font-bold text-gray-900">{users.filter(u => u.role === 'citizen').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="ri-government-line text-purple-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Department Staff</p>
                  <p className="text-2xl font-bold text-gray-900">{users.filter(u => u.role === 'department').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-shield-user-line text-orange-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-gray-900">{users.filter(u => u.status === 'active').length}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="p-6 mb-6">
            <Input
              label="Search Users"
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by name, email, or department..."
            />
          </Card>

          {/* Users Table */}
          <Card className="p-6">
            <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
            
            <div className="mt-6 overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">User</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Role</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Department</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Issues</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Joined</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <span className="text-blue-600 font-medium text-sm">
                              {getInitials(user.name)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-900">{user.department || '-'}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-sm">
                          <p className="text-gray-900">Reported: {user.issues_reported}</p>
                          <p className="text-gray-500">Resolved: {user.issues_resolved}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-900">{formatDate(user.joined_date)}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-1">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setViewingUser(user)}
                          >
                            <i className="ri-eye-line"></i>
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setEditingUser(user)}
                          >
                            <i className="ri-edit-line"></i>
                          </Button>
                          {user.status === 'active' ? (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => toggleUserStatus(user.id, 'suspended')}
                            >
                              <i className="ri-forbid-line"></i>
                            </Button>
                          ) : (
                            <Button
                              variant="success"
                              size="sm"
                              onClick={() => toggleUserStatus(user.id, 'active')}
                            >
                              <i className="ri-check-line"></i>
                            </Button>
                          )}
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => deleteUser(user.id)}
                          >
                            <i className="ri-delete-bin-line"></i>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <div className="text-center py-12">
                  <i className="ri-user-line text-4xl text-gray-400 mb-4"></i>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
                  <p className="text-gray-500">Try adjusting your search criteria</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Add User Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New User"
        size="lg"
      >
        <form onSubmit={handleAddUser}>
          <div className="space-y-4">
            <Input
              label="Full Name"
              value={newUser.name}
              onChange={(value) => setNewUser(prev => ({ ...prev, name: value }))}
              placeholder="Enter full name"
              required
            />

            <Input
              label="Email Address"
              type="email"
              value={newUser.email}
              onChange={(value) => setNewUser(prev => ({ ...prev, email: value }))}
              placeholder="Enter email address"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role <span className="text-red-500">*</span>
              </label>
              <select
                value={newUser.role}
                onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value as any }))}
                required
                className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="citizen">Citizen</option>
                <option value="department">Department Staff</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            {newUser.role === 'department' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  value={newUser.department}
                  onChange={(e) => setNewUser(prev => ({ ...prev, department: e.target.value }))}
                  required
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            )}

            <Input
              label="Contact Number"
              value={newUser.contact}
              onChange={(value) => setNewUser(prev => ({ ...prev, contact: value }))}
              placeholder="Enter contact number"
              required
            />
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowAddModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add User
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={!!editingUser}
        onClose={() => setEditingUser(null)}
        title="Edit User"
        size="lg"
      >
        {editingUser && (
          <form onSubmit={handleEditUser}>
            <div className="space-y-4">
              <Input
                label="Full Name"
                value={editingUser.name}
                onChange={(value) => setEditingUser(prev => prev ? { ...prev, name: value } : null)}
                placeholder="Enter full name"
                required
              />

              <Input
                label="Email Address"
                type="email"
                value={editingUser.email}
                onChange={(value) => setEditingUser(prev => prev ? { ...prev, email: value } : null)}
                placeholder="Enter email address"
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  value={editingUser.role}
                  onChange={(e) => setEditingUser(prev => prev ? { ...prev, role: e.target.value as any } : null)}
                  required
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="citizen">Citizen</option>
                  <option value="department">Department Staff</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {editingUser.role === 'department' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={editingUser.department || ''}
                    onChange={(e) => setEditingUser(prev => prev ? { ...prev, department: e.target.value } : null)}
                    required
                    className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              )}

              <Input
                label="Contact Number"
                value={editingUser.contact || ''}
                onChange={(value) => setEditingUser(prev => prev ? { ...prev, contact: value } : null)}
                placeholder="Enter contact number"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  value={editingUser.status}
                  onChange={(e) => setEditingUser(prev => prev ? { ...prev, status: e.target.value as any } : null)}
                  required
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setEditingUser(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Update User
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* View User Modal */}
      <Modal
        isOpen={!!viewingUser}
        onClose={() => setViewingUser(null)}
        title="User Details"
        size="lg"
      >
        {viewingUser && (
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-blue-600 font-semibold text-lg">
                  {getInitials(viewingUser.name)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{viewingUser.name}</h3>
                <p className="text-gray-600">{viewingUser.email}</p>
                <div className="flex gap-2 mt-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(viewingUser.role)}`}>
                    {viewingUser.role.charAt(0).toUpperCase() + viewingUser.role.slice(1)}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(viewingUser.status)}`}>
                    {viewingUser.status.charAt(0).toUpperCase() + viewingUser.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-500">Email:</span>
                    <span className="ml-2 text-gray-900">{viewingUser.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Phone:</span>
                    <span className="ml-2 text-gray-900">{viewingUser.contact || 'Not provided'}</span>
                  </div>
                  {viewingUser.department && (
                    <div>
                      <span className="text-gray-500">Department:</span>
                      <span className="ml-2 text-gray-900">{viewingUser.department}</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Activity Stats</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-500">Issues Reported:</span>
                    <span className="ml-2 text-gray-900 font-medium">{viewingUser.issues_reported}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Issues Resolved:</span>
                    <span className="ml-2 text-gray-900 font-medium">{viewingUser.issues_resolved}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Success Rate:</span>
                    <span className="ml-2 text-gray-900 font-medium">
                      {viewingUser.issues_reported > 0 
                        ? `${Math.round((viewingUser.issues_resolved / viewingUser.issues_reported) * 100)}%`
                        : 'N/A'
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Account Information</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-500">Joined:</span>
                    <span className="ml-2 text-gray-900">{formatDate(viewingUser.joined_date)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Active:</span>
                    <span className="ml-2 text-gray-900">{formatDateTime(viewingUser.last_active)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Account Status:</span>
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(viewingUser.status)}`}>
                      {viewingUser.status.charAt(0).toUpperCase() + viewingUser.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                variant="secondary"
                onClick={() => {
                  setViewingUser(null);
                  setEditingUser(viewingUser);
                }}
              >
                <i className="ri-edit-line mr-2"></i>
                Edit User
              </Button>
              <Button
                variant="secondary"
                onClick={() => setViewingUser(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}