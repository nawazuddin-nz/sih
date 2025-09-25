import React, { useState } from 'react';
import Navbar from '../../../components/feature/Navbar';
import Sidebar from '../../../components/feature/Sidebar';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';
import Input from '../../../components/base/Input';
import Modal from '../../../components/base/Modal';
import { useNavigate } from 'react-router-dom';

interface Department {
  id: string;
  name: string;
  head_name: string;
  head_email: string;
  head_contact: string;
  description: string;
  total_issues: number;
  completed: number;
  pending: number;
  rejected: number;
  employees: number;
  created_at: string;
  status: 'active' | 'inactive';
}

export default function AdminDepartments() {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: '1',
      name: 'Public Works',
      head_name: 'John Smith',
      head_email: 'john.smith@city.gov',
      head_contact: '+1-555-0101',
      description: 'Handles road maintenance, street cleaning, and infrastructure repairs',
      total_issues: 85,
      completed: 52,
      pending: 28,
      rejected: 5,
      employees: 24,
      created_at: '2023-01-15T09:00:00Z',
      status: 'active'
    },
    {
      id: '2',
      name: 'Parks & Recreation',
      head_name: 'Sarah Johnson',
      head_email: 'sarah.johnson@city.gov',
      head_contact: '+1-555-0102',
      description: 'Manages parks, playgrounds, recreational facilities, and community events',
      total_issues: 42,
      completed: 35,
      pending: 6,
      rejected: 1,
      employees: 18,
      created_at: '2023-02-01T10:30:00Z',
      status: 'active'
    },
    {
      id: '3',
      name: 'Water & Utilities',
      head_name: 'Mike Davis',
      head_email: 'mike.davis@city.gov',
      head_contact: '+1-555-0103',
      description: 'Water supply, sewage management, and utility maintenance services',
      total_issues: 63,
      completed: 29,
      pending: 33,
      rejected: 1,
      employees: 31,
      created_at: '2023-01-20T14:15:00Z',
      status: 'active'
    },
    {
      id: '4',
      name: 'Traffic Management',
      head_name: 'Lisa Wilson',
      head_email: 'lisa.wilson@city.gov',
      head_contact: '+1-555-0104',
      description: 'Traffic lights, road signs, parking management, and traffic flow optimization',
      total_issues: 34,
      completed: 28,
      pending: 5,
      rejected: 1,
      employees: 12,
      created_at: '2023-03-01T11:00:00Z',
      status: 'active'
    },
    {
      id: '5',
      name: 'Environmental Services',
      head_name: 'David Brown',
      head_email: 'david.brown@city.gov',
      head_contact: '+1-555-0105',
      description: 'Waste management, recycling programs, and environmental protection initiatives',
      total_issues: 24,
      completed: 19,
      pending: 4,
      rejected: 1,
      employees: 15,
      created_at: '2023-02-15T08:45:00Z',
      status: 'active'
    },
    {
      id: '6',
      name: 'Building & Safety',
      head_name: 'Jennifer Garcia',
      head_email: 'jennifer.garcia@city.gov',
      head_contact: '+1-555-0106',
      description: 'Building inspections, safety compliance, and permit management',
      total_issues: 18,
      completed: 12,
      pending: 5,
      rejected: 1,
      employees: 8,
      created_at: '2023-04-01T13:20:00Z',
      status: 'inactive'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');

  const [newDepartment, setNewDepartment] = useState({
    name: '',
    head_name: '',
    head_email: '',
    head_contact: '',
    description: '',
    employees: 0
  });

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', path: '/admin' },
    { id: 'issues', label: 'All Issues', icon: 'ri-file-list-line', path: '/admin/issues' },
    { id: 'departments', label: 'Departments', icon: 'ri-building-line', path: '/admin/departments' },
    { id: 'users', label: 'Users', icon: 'ri-user-line', path: '/admin/users' },
    { id: 'reports', label: 'Reports', icon: 'ri-bar-chart-line', path: '/admin/reports' }
  ];

  const filteredDepartments = departments.filter(dept => {
    const matchesSearch = dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dept.head_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || dept.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleAddDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    const department: Department = {
      id: Date.now().toString(),
      ...newDepartment,
      total_issues: 0,
      completed: 0,
      pending: 0,
      rejected: 0,
      created_at: new Date().toISOString(),
      status: 'active'
    };
    
    setDepartments([...departments, department]);
    setShowAddModal(false);
    setNewDepartment({
      name: '',
      head_name: '',
      head_email: '',
      head_contact: '',
      description: '',
      employees: 0
    });
  };

  const handleEditDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDept) return;
    
    setDepartments(departments.map(dept => 
      dept.id === editingDept.id ? editingDept : dept
    ));
    setEditingDept(null);
  };

  const toggleDepartmentStatus = (id: string) => {
    setDepartments(departments.map(dept => 
      dept.id === id 
        ? { ...dept, status: dept.status === 'active' ? 'inactive' : 'active' }
        : dept
    ));
  };

  const deleteDepartment = (id: string) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      setDepartments(departments.filter(dept => dept.id !== id));
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      
      <div className="flex-1 flex flex-col">
        <Navbar 
          title="Department Management"
          user={{ name: 'City Administrator', role: 'admin' }}
          onLogout={() => navigate('/login')}
        />
        
        <div className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
              <p className="text-gray-600">Manage city departments and their information</p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowAddModal(true)}
            >
              <i className="ri-add-line mr-2"></i>
              Add Department
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-building-line text-blue-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Departments</p>
                  <p className="text-2xl font-bold text-gray-900">{departments.length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-checkbox-circle-line text-green-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold text-gray-900">{departments.filter(d => d.status === 'active').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-pause-circle-line text-orange-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Inactive</p>
                  <p className="text-2xl font-bold text-gray-900">{departments.filter(d => d.status === 'inactive').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="ri-team-line text-purple-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Employees</p>
                  <p className="text-2xl font-bold text-gray-900">{departments.reduce((sum, dept) => sum + dept.employees, 0)}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Filters */}
          <Card className="p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Search Departments"
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Search by name or head..."
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status Filter</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive')}
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Departments</option>
                  <option value="active">Active Only</option>
                  <option value="inactive">Inactive Only</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Departments Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredDepartments.map((dept) => {
              const completionRate = dept.total_issues > 0 ? Math.round((dept.completed / dept.total_issues) * 100) : 0;
              return (
                <Card key={dept.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{dept.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          dept.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {dept.status.charAt(0).toUpperCase() + dept.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">{dept.description}</p>
                    </div>
                  </div>

                  {/* Department Head Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <p className="text-gray-500">Department Head</p>
                      <p className="font-medium">{dept.head_name}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Email</p>
                      <p className="font-medium">{dept.head_email}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Contact</p>
                      <p className="font-medium">{dept.head_contact}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Employees</p>
                      <p className="font-medium">{dept.employees}</p>
                    </div>
                  </div>

                  {/* Performance Stats */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Issue Resolution Rate</span>
                      <span>{completionRate}% ({dept.completed}/{dept.total_issues})</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getProgressColor(completionRate)}`}
                        style={{ width: `${completionRate}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-xs mb-4">
                    <div className="text-center">
                      <p className="font-medium text-gray-900">{dept.total_issues}</p>
                      <p className="text-gray-500">Total</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-green-600">{dept.completed}</p>
                      <p className="text-gray-500">Completed</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-yellow-600">{dept.pending}</p>
                      <p className="text-gray-500">Pending</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-red-600">{dept.rejected}</p>
                      <p className="text-gray-500">Rejected</p>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 mb-4">
                    Created: {formatDate(dept.created_at)}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setEditingDept(dept)}
                    >
                      <i className="ri-edit-line mr-1"></i>
                      Edit
                    </Button>
                    <Button
                      variant={dept.status === 'active' ? 'secondary' : 'success'}
                      size="sm"
                      onClick={() => toggleDepartmentStatus(dept.id)}
                    >
                      <i className={`${dept.status === 'active' ? 'ri-pause-line' : 'ri-play-line'} mr-1`}></i>
                      {dept.status === 'active' ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => deleteDepartment(dept.id)}
                    >
                      <i className="ri-delete-bin-line mr-1"></i>
                      Delete
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {filteredDepartments.length === 0 && (
            <div className="text-center py-12">
              <i className="ri-building-line text-4xl text-gray-400 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No departments found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Department Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Department"
        size="lg"
      >
        <form onSubmit={handleAddDepartment}>
          <div className="space-y-4">
            <Input
              label="Department Name"
              value={newDepartment.name}
              onChange={(value) => setNewDepartment(prev => ({ ...prev, name: value }))}
              placeholder="Enter department name"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={newDepartment.description}
                onChange={(e) => setNewDepartment(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter department description"
                required
                maxLength={500}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                rows={3}
              />
            </div>

            <Input
              label="Department Head Name"
              value={newDepartment.head_name}
              onChange={(value) => setNewDepartment(prev => ({ ...prev, head_name: value }))}
              placeholder="Enter head name"
              required
            />

            <Input
              label="Head Email"
              type="email"
              value={newDepartment.head_email}
              onChange={(value) => setNewDepartment(prev => ({ ...prev, head_email: value }))}
              placeholder="Enter head email"
              required
            />

            <Input
              label="Head Contact"
              value={newDepartment.head_contact}
              onChange={(value) => setNewDepartment(prev => ({ ...prev, head_contact: value }))}
              placeholder="Enter contact number"
              required
            />

            <Input
              label="Number of Employees"
              type="number"
              value={newDepartment.employees.toString()}
              onChange={(value) => setNewDepartment(prev => ({ ...prev, employees: parseInt(value) || 0 }))}
              placeholder="Enter number of employees"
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
              Add Department
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Department Modal */}
      <Modal
        isOpen={!!editingDept}
        onClose={() => setEditingDept(null)}
        title="Edit Department"
        size="lg"
      >
        {editingDept && (
          <form onSubmit={handleEditDepartment}>
            <div className="space-y-4">
              <Input
                label="Department Name"
                value={editingDept.name}
                onChange={(value) => setEditingDept(prev => prev ? { ...prev, name: value } : null)}
                placeholder="Enter department name"
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={editingDept.description}
                  onChange={(e) => setEditingDept(prev => prev ? { ...prev, description: e.target.value } : null)}
                  placeholder="Enter department description"
                  required
                  maxLength={500}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  rows={3}
                />
              </div>

              <Input
                label="Department Head Name"
                value={editingDept.head_name}
                onChange={(value) => setEditingDept(prev => prev ? { ...prev, head_name: value } : null)}
                placeholder="Enter head name"
                required
              />

              <Input
                label="Head Email"
                type="email"
                value={editingDept.head_email}
                onChange={(value) => setEditingDept(prev => prev ? { ...prev, head_email: value } : null)}
                placeholder="Enter head email"
                required
              />

              <Input
                label="Head Contact"
                value={editingDept.head_contact}
                onChange={(value) => setEditingDept(prev => prev ? { ...prev, head_contact: value } : null)}
                placeholder="Enter contact number"
                required
              />

              <Input
                label="Number of Employees"
                type="number"
                value={editingDept.employees.toString()}
                onChange={(value) => setEditingDept(prev => prev ? { ...prev, employees: parseInt(value) || 0 } : null)}
                placeholder="Enter number of employees"
                required
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setEditingDept(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Update Department
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}