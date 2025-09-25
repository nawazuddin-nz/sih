
import React, { useState, useEffect } from 'react';
import Navbar from '../../../components/feature/Navbar';
import Sidebar from '../../../components/feature/Sidebar';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';
import Input from '../../../components/base/Input';
import Modal from '../../../components/base/Modal';
import Tabs from '../../../components/base/Tabs';
import { useNavigate } from 'react-router-dom';

interface Issue {
  id: string;
  title: string;
  description: string;
  location: string;
  address: string;
  photos?: string[];
  voice_note?: string;
  status: 'new' | 'ongoing' | 'resolved' | 'delayed' | 'rejected';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  user_name: string;
  user_email: string;
  department_name: string;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
  delay_reason?: string;
  rejection_reason?: string;
}

export default function AdminAllIssues() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('new');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assigningIssue, setAssigningIssue] = useState<Issue | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState('');

  // Load issues from localStorage and combine with existing mock data
  const loadIssuesFromStorage = () => {
    const storedIssues = JSON.parse(localStorage.getItem('cityIssues') || '[]');
    const mockIssues = [
      {
        id: '1',
        title: 'Pothole on Main Street',
        description: 'Large pothole causing damage to vehicles. The hole is approximately 2 feet wide and 6 inches deep.',
        location: 'Main Street & 5th Ave',
        address: '123 Main Street, Downtown',
        status: 'new',
        priority: 'high',
        category: 'Road Maintenance',
        user_name: 'Alice Johnson',
        user_email: 'alice.johnson@email.com',
        department_name: 'Public Works',
        created_at: '2024-01-15T10:30:00Z',
        updated_at: '2024-01-15T10:30:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=large%20pothole%20on%20city%20street%20with%20damaged%20asphalt%2C%20urban%20road%20maintenance%20issue%2C%20realistic%20daytime%20photo%20showing%20road%20surface%20damage&width=400&height=300&seq=admin1&orientation=landscape'
        ]
      },
      {
        id: '2',
        title: 'Broken Traffic Light',
        description: 'Traffic light not working at busy intersection. All lights are dark, creating dangerous conditions.',
        location: 'Oak St & Pine Ave',
        address: '456 Oak Street, Midtown',
        status: 'ongoing',
        priority: 'urgent',
        category: 'Traffic Control',
        user_name: 'Bob Smith',
        user_email: 'bob.smith@email.com',
        department_name: 'Traffic Management',
        assigned_to: 'Lisa Wilson',
        created_at: '2024-01-14T14:20:00Z',
        updated_at: '2024-01-16T09:15:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=malfunctioning%20traffic%20light%20at%20city%20intersection%2C%20dark%20traffic%20signal%2C%20urban%20traffic%20control%20system%20failure&width=400&height=300&seq=admin2&orientation=landscape'
        ]
      },
      {
        id: '3',
        title: 'Water Leak',
        description: 'Major water leak flooding the street. Water is gushing from underground pipe.',
        location: 'Elm Street',
        address: '789 Elm Street, Uptown',
        status: 'delayed',
        priority: 'high',
        category: 'Water & Utilities',
        user_name: 'Carol Davis',
        user_email: 'carol.davis@email.com',
        department_name: 'Water & Utilities',
        assigned_to: 'Mike Davis',
        delay_reason: 'Waiting for specialized equipment to arrive',
        created_at: '2024-01-13T09:15:00Z',
        updated_at: '2024-01-17T11:30:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=major%20water%20main%20break%20flooding%20city%20street%2C%20water%20gushing%20from%20underground%20pipe%2C%20emergency%20utility%20repair%20situation&width=400&height=300&seq=admin3&orientation=landscape'
        ]
      },
      {
        id: '4',
        title: 'Damaged Park Bench',
        description: 'Wooden bench in Central Park is broken and unsafe. Slats are loose and nails are protruding.',
        location: 'Central Park',
        address: '321 Park Avenue',
        status: 'new',
        priority: 'medium',
        category: 'Parks & Recreation',
        user_name: 'David Wilson',
        user_email: 'david.wilson@email.com',
        department_name: 'Parks & Recreation',
        created_at: '2024-01-12T16:45:00Z',
        updated_at: '2024-01-12T16:45:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=damaged%20wooden%20park%20bench%20with%20broken%20slats%2C%20unsafe%20public%20furniture%20in%20city%20park%2C%20maintenance%20needed&width=400&height=300&seq=admin4&orientation=landscape'
        ]
      },
      {
        id: '5',
        title: 'Graffiti on Building Wall',
        description: 'Large graffiti covering the side of municipal building. Needs cleaning and possible repainting.',
        location: 'City Hall',
        address: '100 Government Plaza',
        status: 'resolved',
        priority: 'low',
        category: 'Building Maintenance',
        user_name: 'Emma Thompson',
        user_email: 'emma.thompson@email.com',
        department_name: 'Environmental Services',
        assigned_to: 'David Brown',
        created_at: '2024-01-10T11:30:00Z',
        updated_at: '2024-01-18T14:20:00Z'
      },
      {
        id: '6',
        title: 'Broken Streetlight',
        description: 'Streetlight pole is damaged and leaning dangerously. Poses risk to pedestrians and vehicles.',
        location: 'Maple Avenue',
        address: '567 Maple Avenue',
        status: 'rejected',
        priority: 'medium',
        category: 'Street Lighting',
        user_name: 'Frank Miller',
        user_email: 'frank.miller@email.com',
        department_name: 'Public Works',
        rejection_reason: 'This is on private property and not under city jurisdiction',
        created_at: '2024-01-09T08:20:00Z',
        updated_at: '2024-01-15T13:45:00Z'
      },
      {
        id: '7',
        title: 'Clogged Storm Drain',
        description: 'Storm drain is completely blocked causing flooding during rain. Debris and leaves accumulated.',
        location: 'River Road',
        address: '890 River Road',
        status: 'ongoing',
        priority: 'high',
        category: 'Drainage',
        user_name: 'Grace Lee',
        user_email: 'grace.lee@email.com',
        department_name: 'Public Works',
        assigned_to: 'John Smith',
        created_at: '2024-01-18T07:30:00Z',
        updated_at: '2024-01-19T10:15:00Z'
      },
      {
        id: '8',
        title: 'Playground Equipment Broken',
        description: 'Swing set chain is broken at neighborhood playground. Safety hazard for children.',
        location: 'Sunshine Park',
        address: '456 Sunshine Avenue',
        status: 'new',
        priority: 'high',
        category: 'Parks & Recreation',
        user_name: 'Helen Garcia',
        user_email: 'helen.garcia@email.com',
        department_name: 'Parks & Recreation',
        created_at: '2024-01-19T15:20:00Z',
        updated_at: '2024-01-19T15:20:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=broken%20playground%20equipment%20swing%20set%20chain%20damaged%2C%20children%20safety%20hazard%20in%20public%20park%2C%20maintenance%20required&width=400&height=300&seq=admin5&orientation=landscape'
        ]
      }
    ];
    
    // Convert stored issues to admin format with proper fields
    const convertedStoredIssues = storedIssues.map((issue: any) => ({
      ...issue,
      status: issue.status === 'pending' ? 'new' : issue.status,
      priority: 'medium', // Default priority for new issues
      category: issue.department_name === 'Public Works' ? 'Road Maintenance' : 
                issue.department_name === 'Parks & Recreation' ? 'Parks & Recreation' :
                issue.department_name === 'Water & Utilities' ? 'Water & Utilities' :
                issue.department_name === 'Traffic Management' ? 'Traffic Control' :
                issue.department_name === 'Environmental Services' ? 'Environmental' : 'General',
      user_email: 'citizen@email.com', // Default email for user-submitted issues
      updated_at: issue.created_at
    }));
    
    return [...convertedStoredIssues, ...mockIssues];
  };

  const [issues, setIssues] = useState<Issue[]>(loadIssuesFromStorage());

  // Reload issues when component mounts or when localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      setIssues(loadIssuesFromStorage());
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also check periodically for localStorage changes from same tab
    const interval = setInterval(() => {
      const currentIssues = loadIssuesFromStorage();
      setIssues(prev => {
        const prevLength = prev.length;
        const currentLength = currentIssues.length;
        if (currentLength !== prevLength) {
          return currentIssues;
        }
        return prev;
      });
    }, 2000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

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

  const departmentHeads = {
    'Public Works': 'John Smith',
    'Parks & Recreation': 'Sarah Johnson', 
    'Water & Utilities': 'Mike Davis',
    'Traffic Management': 'Lisa Wilson',
    'Environmental Services': 'David Brown',
    'Building & Safety': 'Jennifer Garcia'
  };

  const tabs = [
    { id: 'new', label: 'New', count: issues.filter(i => i.status === 'new').length },
    { id: 'ongoing', label: 'In Progress', count: issues.filter(i => i.status === 'ongoing').length },
    { id: 'delayed', label: 'Delayed', count: issues.filter(i => i.status === 'delayed').length },
    { id: 'resolved', label: 'Resolved', count: issues.filter(i => i.status === 'resolved').length },
    { id: 'rejected', label: 'Rejected', count: issues.filter(i => i.status === 'rejected').length }
  ];

  const filteredIssues = issues.filter(issue => {
    const matchesTab = issue.status === activeTab;
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || issue.department_name === filterDepartment;
    const matchesPriority = filterPriority === 'all' || issue.priority === filterPriority;
    
    return matchesTab && matchesSearch && matchesDepartment && matchesPriority;
  });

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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleAssignIssue = (issue: Issue) => {
    setAssigningIssue(issue);
    setSelectedDepartment(issue.department_name);
    setShowAssignModal(true);
  };

  const submitAssignment = () => {
    if (!assigningIssue || !selectedDepartment) return;
    
    const assignedTo = departmentHeads[selectedDepartment as keyof typeof departmentHeads];
    
    const updatedIssues = issues.map(issue => 
      issue.id === assigningIssue.id 
        ? { 
            ...issue, 
            department_name: selectedDepartment,
            assigned_to: assignedTo,
            status: 'ongoing',
            updated_at: new Date().toISOString()
          }
        : issue
    );
    
    setIssues(updatedIssues);
    
    // Update localStorage for newly created issues
    const mockIssueIds = ['1', '2', '3', '4', '5', '6', '7', '8'];
    const userIssues = updatedIssues.filter(issue => !mockIssueIds.includes(issue.id));
    localStorage.setItem('cityIssues', JSON.stringify(userIssues));
    
    setShowAssignModal(false);
    setAssigningIssue(null);
    setSelectedDepartment('');
  };

  const updateIssueStatus = (issueId: string, newStatus: 'resolved' | 'rejected', reason?: string) => {
    const updatedIssues = issues.map(issue => {
      if (issue.id === issueId) {
        const updated = { 
          ...issue, 
          status: newStatus as any,
          updated_at: new Date().toISOString()
        };
        if (newStatus === 'rejected' && reason) {
          updated.rejection_reason = reason;
        }
        return updated;
      }
      return issue;
    });
    
    setIssues(updatedIssues);
    
    // Update localStorage for newly created issues
    const mockIssueIds = ['1', '2', '3', '4', '5', '6', '7', '8'];
    const userIssues = updatedIssues.filter(issue => !mockIssueIds.includes(issue.id));
    localStorage.setItem('cityIssues', JSON.stringify(userIssues));
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      
      <div className="flex-1 flex flex-col">
        <Navbar 
          title="All Issues"
          user={{ name: 'City Administrator', role: 'admin' }}
          onLogout={() => navigate('/login')}
        />
        
        <div className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">All Issues</h1>
              <p className="text-gray-600">Monitor and manage all reported issues across departments</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-file-add-line text-blue-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">New</p>
                  <p className="text-2xl font-bold text-gray-900">{issues.filter(i => i.status === 'new').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <i className="ri-time-line text-yellow-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-gray-900">{issues.filter(i => i.status === 'ongoing').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-pause-line text-orange-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Delayed</p>
                  <p className="text-2xl font-bold text-gray-900">{issues.filter(i => i.status === 'delayed').length}</p>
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
                  <p className="text-2xl font-bold text-gray-900">{issues.filter(i => i.status === 'resolved').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <i className="ri-close-line text-red-600 text-xl"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Rejected</p>
                  <p className="text-2xl font-bold text-gray-900">{issues.filter(i => i.status === 'rejected').length}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Filters */}
          <Card className="p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                label="Search Issues"
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Search by title, user, location..."
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Departments</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Priorities</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Issues Tabs and List */}
          <Card className="p-6">
            <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
            
            <div className="mt-6 space-y-4">
              {filteredIssues.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <i className="ri-inbox-line text-4xl mb-4"></i>
                  <p className="text-lg">No {activeTab} issues found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              ) : (
                filteredIssues.map((issue) => (
                  <Card key={issue.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">{issue.title}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                            {issue.status === 'ongoing' ? 'In Progress' : issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(issue.priority)}`}>
                            {issue.priority.charAt(0).toUpperCase() + issue.priority.slice(1)} Priority
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{issue.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-gray-500">Reported by</p>
                            <p className="font-medium">{issue.user_name}</p>
                            <p className="text-xs text-gray-400">{issue.user_email}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Department</p>
                            <p className="font-medium">{issue.department_name}</p>
                            {issue.assigned_to && (
                              <p className="text-xs text-gray-400">Assigned to: {issue.assigned_to}</p>
                            )}
                          </div>
                          <div>
                            <p className="text-gray-500">Location</p>
                            <p className="font-medium">{issue.location}</p>
                            <p className="text-xs text-gray-400">{issue.address}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Created</p>
                            <p className="font-medium">{formatDate(issue.created_at)}</p>
                            <p className="text-xs text-gray-400">Updated: {formatDate(issue.updated_at)}</p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            <i className="ri-price-tag-3-line mr-1"></i>
                            {issue.category}
                          </span>
                        </div>

                        {/* Photos */}
                        {issue.photos && issue.photos.length > 0 && (
                          <div className="mb-4">
                            <p className="text-gray-500 text-sm mb-2">Attached Photos</p>
                            <div className="flex gap-2 overflow-x-auto">
                              {issue.photos.map((photo, index) => (
                                <img
                                  key={index}
                                  src={photo}
                                  alt={`Issue photo ${index + 1}`}
                                  className="w-24 h-24 object-cover rounded-lg border cursor-pointer hover:opacity-80"
                                  onClick={() => window.open(photo, '_blank')}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Voice Note */}
                        {issue.voice_note && (
                          <div className="mb-4">
                            <p className="text-gray-500 text-sm mb-2">Voice Note</p>
                            <audio controls className="w-full max-w-sm">
                              <source src={issue.voice_note} type="audio/mpeg" />
                              Your browser does not support the audio element.
                            </audio>
                          </div>
                        )}

                        {/* Reason for delay/rejection */}
                        {(issue.delay_reason || issue.rejection_reason) && (
                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
                            <p className="text-sm font-medium text-yellow-800">
                              {issue.status === 'delayed' ? 'Delay Reason:' : 'Rejection Reason:'}
                            </p>
                            <p className="text-sm text-yellow-700">
                              {issue.delay_reason || issue.rejection_reason}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setSelectedIssue(issue)}
                      >
                        <i className="ri-eye-line mr-2"></i>
                        View Details
                      </Button>

                      {issue.status === 'new' && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleAssignIssue(issue)}
                        >
                          <i className="ri-user-add-line mr-2"></i>
                          Assign to Department
                        </Button>
                      )}

                      {(issue.status === 'ongoing' || issue.status === 'delayed') && (
                        <>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => updateIssueStatus(issue.id, 'resolved')}
                          >
                            <i className="ri-check-line mr-2"></i>
                            Mark Resolved
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => updateIssueStatus(issue.id, 'rejected', 'Administrative decision')}
                          >
                            <i className="ri-close-line mr-2"></i>
                            Reject
                          </Button>
                        </>
                      )}

                      {issue.status !== 'new' && issue.assigned_to && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleAssignIssue(issue)}
                        >
                          <i className="ri-refresh-line mr-2"></i>
                          Reassign
                        </Button>
                      )}
                    </div>
                  </Card>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Issue Detail Modal */}
      <Modal
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
        title="Issue Details"
        size="xl"
      >
        {selectedIssue && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-xl font-semibold text-gray-900">{selectedIssue.title}</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedIssue.status)}`}>
                {selectedIssue.status === 'ongoing' ? 'In Progress' : selectedIssue.status.charAt(0).toUpperCase() + selectedIssue.status.slice(1)}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedIssue.priority)}`}>
                {selectedIssue.priority.charAt(0).toUpperCase() + selectedIssue.priority.slice(1)} Priority
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Issue Information</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-500">Description:</span>
                    <p className="text-gray-900 mt-1">{selectedIssue.description}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Category:</span>
                    <span className="ml-2 text-gray-900">{selectedIssue.category}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Location:</span>
                    <span className="ml-2 text-gray-900">{selectedIssue.location}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Address:</span>
                    <span className="ml-2 text-gray-900">{selectedIssue.address}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Assignment & Timeline</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-500">Reported by:</span>
                    <div className="text-gray-900">
                      <p>{selectedIssue.user_name}</p>
                      <p className="text-xs text-gray-400">{selectedIssue.user_email}</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Department:</span>
                    <span className="ml-2 text-gray-900">{selectedIssue.department_name}</span>
                  </div>
                  {selectedIssue.assigned_to && (
                    <div>
                      <span className="text-gray-500">Assigned to:</span>
                      <span className="ml-2 text-gray-900">{selectedIssue.assigned_to}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-500">Created:</span>
                    <span className="ml-2 text-gray-900">{formatDate(selectedIssue.created_at)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Updated:</span>
                    <span className="ml-2 text-gray-900">{formatDate(selectedIssue.updated_at)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Photos */}
            {selectedIssue.photos && selectedIssue.photos.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Attached Photos</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {selectedIssue.photos.map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={`Issue photo ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border cursor-pointer hover:opacity-80"
                      onClick={() => window.open(photo, '_blank')}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Voice Note */}
            {selectedIssue.voice_note && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Voice Note</h4>
                <audio controls className="w-full">
                  <source src={selectedIssue.voice_note} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            )}

            {/* Reason */}
            {(selectedIssue.delay_reason || selectedIssue.rejection_reason) && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">
                  {selectedIssue.status === 'delayed' ? 'Delay Reason' : 'Rejection Reason'}
                </h4>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-800">
                    {selectedIssue.delay_reason || selectedIssue.rejection_reason}
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3">
              {selectedIssue.status === 'new' && (
                <Button
                  variant="primary"
                  onClick={() => {
                    setSelectedIssue(null);
                    handleAssignIssue(selectedIssue);
                  }}
                >
                  <i className="ri-user-add-line mr-2"></i>
                  Assign to Department
                </Button>
              )}
              <Button
                variant="secondary"
                onClick={() => setSelectedIssue(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Assign Issue Modal */}
      <Modal
        isOpen={showAssignModal}
        onClose={() => setShowAssignModal(false)}
        title="Assign Issue to Department"
        size="md"
      >
        {assigningIssue && (
          <div>
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">{assigningIssue.title}</h4>
              <p className="text-sm text-gray-600">{assigningIssue.description}</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Department <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                required
                className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="">Choose Department</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              
              {selectedDepartment && (
                <p className="text-sm text-gray-500 mt-2">
                  Will be assigned to: {departmentHeads[selectedDepartment as keyof typeof departmentHeads]}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowAssignModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={submitAssignment}
                disabled={!selectedDepartment}
              >
                <i className="ri-check-line mr-2"></i>
                Assign Issue
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
