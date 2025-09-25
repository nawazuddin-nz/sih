
import React, { useState, useEffect } from 'react';
import Navbar from '../../components/feature/Navbar';
import Sidebar from '../../components/feature/Sidebar';
import Card from '../../components/base/Card';
import Modal from '../../components/base/Modal';
import Tabs from '../../components/base/Tabs';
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
}

interface Issue {
  id: string;
  title: string;
  description: string;
  location: string;
  address: string;
  status: 'new' | 'ongoing' | 'resolved' | 'delayed' | 'rejected';
  user_name: string;
  created_at: string;
  delay_reason?: string;
  rejection_reason?: string;
}

interface Stats {
  total_issues: number;
  new_issues: number;
  ongoing_issues: number;
  delayed_issues: number;
  rejected_issues: number;
  resolved_issues: number;
  total_users: number;
  total_departments: number;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({
    total_issues: 248,
    new_issues: 45,
    ongoing_issues: 67,
    delayed_issues: 12,
    rejected_issues: 8,
    resolved_issues: 116,
    total_users: 1247,
    total_departments: 5
  });

  const [departments, setDepartments] = useState<Department[]>([
    {
      id: '1',
      name: 'Public Works',
      head_name: 'John Smith',
      head_email: 'john.smith@city.gov',
      head_contact: '+1-555-0101',
      description: 'Handles road maintenance, street cleaning, and infrastructure',
      total_issues: 85,
      completed: 52,
      pending: 28,
      rejected: 5
    },
    {
      id: '2',
      name: 'Parks & Recreation',
      head_name: 'Sarah Johnson',
      head_email: 'sarah.johnson@city.gov',
      head_contact: '+1-555-0102',
      description: 'Manages parks, playgrounds, and recreational facilities',
      total_issues: 42,
      completed: 35,
      pending: 6,
      rejected: 1
    },
    {
      id: '3',
      name: 'Water & Utilities',
      head_name: 'Mike Davis',
      head_email: 'mike.davis@city.gov',
      head_contact: '+1-555-0103',
      description: 'Water supply, sewage, and utility maintenance',
      total_issues: 63,
      completed: 29,
      pending: 33,
      rejected: 1
    },
    {
      id: '4',
      name: 'Traffic Management',
      head_name: 'Lisa Wilson',
      head_email: 'lisa.wilson@city.gov',
      head_contact: '+1-555-0104',
      description: 'Traffic lights, road signs, and traffic flow management',
      total_issues: 34,
      completed: 0,
      pending: 0,
      rejected: 1
    },
    {
      id: '5',
      name: 'Environmental Services',
      head_name: 'David Brown',
      head_email: 'david.brown@city.gov',
      head_contact: '+1-555-0105',
      description: 'Waste management, recycling, and environmental issues',
      total_issues: 24,
      completed: 0,
      pending: 0,
      rejected: 0
    }
  ]);

  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [departmentIssues, setDepartmentIssues] = useState<Issue[]>([]);
  const [activeTab, setActiveTab] = useState('new');

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', path: '/admin' },
    { id: 'issues', label: 'All Issues', icon: 'ri-file-list-line', path: '/admin/issues' },
    { id: 'departments', label: 'Departments', icon: 'ri-building-line', path: '/admin/departments' },
    { id: 'users', label: 'Users', icon: 'ri-user-line', path: '/admin/users' },
    { id: 'reports', label: 'Reports', icon: 'ri-bar-chart-line', path: '/admin/reports' }
  ];

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const handleDepartmentClick = (department: Department) => {
    setSelectedDepartment(department);
    // Mock department issues data
    const mockIssues: Issue[] = [
      {
        id: '1',
        title: 'Pothole on Main Street',
        description: 'Large pothole causing damage to vehicles',
        location: 'Main Street & 5th Ave',
        address: '123 Main Street, Downtown',
        status: 'new',
        user_name: 'Alice Johnson',
        created_at: '2024-01-15T10:30:00Z'
      },
      {
        id: '2',
        title: 'Broken Traffic Light',
        description: 'Traffic light not working at intersection',
        location: 'Oak St & Pine Ave',
        address: '456 Oak Street, Midtown',
        status: 'ongoing',
        user_name: 'Bob Smith',
        created_at: '2024-01-14T14:20:00Z'
      },
      {
        id: '3',
        title: 'Water Leak',
        description: 'Major water leak flooding the street',
        location: 'Elm Street',
        address: '789 Elm Street, Uptown',
        status: 'delayed',
        user_name: 'Carol Davis',
        created_at: '2024-01-13T09:15:00Z',
        delay_reason: 'Waiting for specialized equipment'
      }
    ];
    setDepartmentIssues(mockIssues);
  };

  const filteredIssues = departmentIssues.filter(issue => issue.status === activeTab);

  const tabs = [
    { id: 'new', label: 'New', count: departmentIssues.filter(i => i.status === 'new').length },
    { id: 'ongoing', label: 'Ongoing', count: departmentIssues.filter(i => i.status === 'ongoing').length },
    { id: 'delayed', label: 'Delayed', count: departmentIssues.filter(i => i.status === 'delayed').length },
    { id: 'rejected', label: 'Rejected', count: departmentIssues.filter(i => i.status === 'rejected').length }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'delayed': return 'bg-orange-100 text-orange-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      
      <div className="flex-1 flex flex-col">
        <Navbar 
          title="Admin Dashboard"
          user={{ name: 'City Administrator', role: 'admin' }}
          onLogout={() => navigate('/login')}
        />
        
        <div className="flex-1 overflow-auto p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-file-list-line text-blue-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Issues</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total_issues}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-check-line text-green-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Resolved</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.resolved_issues}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="ri-user-line text-purple-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total_users}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-building-line text-orange-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Departments</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total_departments}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Issues Status Overview */}
          <Card className="p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Issues Status Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: 'New', count: stats.new_issues, color: 'text-blue-600' },
                { label: 'In Progress', count: stats.ongoing_issues, color: 'text-yellow-600' },
                { label: 'Delayed', count: stats.delayed_issues, color: 'text-orange-600' },
                { label: 'Rejected', count: stats.rejected_issues, color: 'text-red-600' },
                { label: 'Resolved', count: stats.resolved_issues, color: 'text-green-600' }
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className={`text-2xl font-bold ${item.color}`}>{item.count}</p>
                  <p className="text-sm text-gray-600">{item.label}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Department Performance */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Department Performance</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {departments.map((dept) => {
                const completionRate = dept.total_issues > 0 ? Math.round((dept.completed / dept.total_issues) * 100) : 0;
                return (
                  <Card 
                    key={dept.id}
                    className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handleDepartmentClick(dept)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{dept.name}</h4>
                      <span className="text-sm text-gray-500">{completionRate}% completed</span>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{dept.completed}/{dept.total_issues}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getProgressColor(completionRate)}`}
                          style={{ width: `${completionRate}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <p className="font-medium text-gray-900">{dept.pending}</p>
                        <p className="text-gray-500">Pending</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-gray-900">{dept.completed}</p>
                        <p className="text-gray-500">Completed</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-gray-900">{dept.rejected}</p>
                        <p className="text-gray-500">Rejected</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Department Detail Modal */}
      <Modal
        isOpen={!!selectedDepartment}
        onClose={() => setSelectedDepartment(null)}
        title={selectedDepartment?.name || ''}
        size="xl"
      >
        {selectedDepartment && (
          <div>
            {/* Department Head Info */}
            <Card className="p-4 mb-6 bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-3">Department Head</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-medium">{selectedDepartment.head_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{selectedDepartment.head_email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Contact</p>
                  <p className="font-medium">{selectedDepartment.head_contact}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Role</p>
                  <p className="font-medium">Department Head</p>
                </div>
              </div>
            </Card>

            {/* Issues Tabs */}
            <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
            
            <div className="mt-4 space-y-4 max-h-96 overflow-y-auto">
              {filteredIssues.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <i className="ri-inbox-line text-4xl mb-2"></i>
                  <p>No {activeTab} issues found</p>
                </div>
              ) : (
                filteredIssues.map((issue) => (
                  <Card key={issue.id} className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-semibold text-gray-900">{issue.title}</h5>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                        {issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{issue.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Reported by</p>
                        <p className="font-medium">{issue.user_name}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Date</p>
                        <p className="font-medium">{formatDate(issue.created_at)}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Location</p>
                        <p className="font-medium">{issue.location}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Address</p>
                        <p className="font-medium">{issue.address}</p>
                      </div>
                    </div>
                    {(issue.delay_reason || issue.rejection_reason) && (
                      <div className="mt-3 p-3 bg-yellow-50 rounded-lg">
                        <p className="text-sm font-medium text-yellow-800">
                          {issue.status === 'delayed' ? 'Delay Reason:' : 'Rejection Reason:'}
                        </p>
                        <p className="text-sm text-yellow-700">
                          {issue.delay_reason || issue.rejection_reason}
                        </p>
                      </div>
                    )}
                  </Card>
                ))
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
