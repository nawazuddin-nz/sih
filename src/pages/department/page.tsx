
import React, { useState, useEffect } from 'react';
import Navbar from '../../components/feature/Navbar';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import Modal from '../../components/base/Modal';
import Tabs from '../../components/base/Tabs';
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
  user_name: string;
  created_at: string;
  delay_reason?: string;
  rejection_reason?: string;
}

export default function DepartmentDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('new');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [updateReason, setUpdateReason] = useState('');
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [newStatus, setNewStatus] = useState<'ongoing' | 'resolved' | 'delayed' | 'rejected'>('ongoing');

  // Load issues from localStorage and combine with existing mock data
  const loadIssuesFromStorage = () => {
    const storedIssues = JSON.parse(localStorage.getItem('cityIssues') || '[]');
    const mockIssues = [
      {
        id: '1',
        title: 'Pothole on Main Street',
        description: 'Large pothole causing damage to vehicles. The hole is approximately 2 feet wide and 6 inches deep. Multiple residents have reported flat tires.',
        location: 'Main Street & 5th Ave',
        address: '123 Main Street, Downtown',
        status: 'new',
        user_name: 'Alice Johnson',
        created_at: '2024-01-15T10:30:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=large%20pothole%20on%20city%20street%20with%20damaged%20asphalt%2C%20urban%20road%20maintenance%20issue%2C%20realistic%20daytime%20photo%20showing%20road%20surface%20damage&width=400&height=300&seq=pot1&orientation=landscape',
          'https://readdy.ai/api/search-image?query=close-up%20view%20of%20street%20pothole%20damage%2C%20asphalt%20road%20surface%20deterioration%2C%20city%20infrastructure%20maintenance%20needed&width=400&height=300&seq=pot2&orientation=landscape'
        ]
      },
      {
        id: '2',
        title: 'Broken Traffic Light',
        description: 'Traffic light not working at busy intersection. All lights are dark, creating dangerous conditions for drivers and pedestrians.',
        location: 'Oak St & Pine Ave',
        address: '456 Oak Street, Midtown',
        status: 'ongoing',
        user_name: 'Bob Smith',
        created_at: '2024-01-14T14:20:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=malfunctioning%20traffic%20light%20at%20city%20intersection%2C%20dark%20traffic%20signal%2C%20urban%20traffic%20control%20system%20failure&width=400&height=300&seq=traf1&orientation=landscape'
        ]
      },
      {
        id: '3',
        title: 'Water Leak',
        description: 'Major water leak flooding the street. Water is gushing from underground pipe, creating a sinkhole.',
        location: 'Elm Street',
        address: '789 Elm Street, Uptown',
        status: 'delayed',
        user_name: 'Carol Davis',
        created_at: '2024-01-13T09:15:00Z',
        delay_reason: 'Waiting for specialized equipment to arrive',
        photos: [
          'https://readdy.ai/api/search-image?query=major%20water%20main%20break%20flooding%20city%20street%2C%20water%20gushing%20from%20underground%20pipe%2C%20emergency%20utility%20repair%20situation&width=400&height=300&seq=water1&orientation=landscape'
        ]
      },
      {
        id: '4',
        title: 'Damaged Park Bench',
        description: 'Wooden bench in Central Park is broken and unsafe. Slats are loose and nails are protruding.',
        location: 'Central Park',
        address: '321 Park Avenue',
        status: 'new',
        user_name: 'David Wilson',
        created_at: '2024-01-12T16:45:00Z',
        photos: [
          'https://readdy.ai/api/search-image?query=damaged%20wooden%20park%20bench%20with%20broken%20slats%2C%20unsafe%20public%20furniture%20in%20city%20park%2C%20maintenance%20needed&width=400&height=300&seq=bench1&orientation=landscape'
        ]
      },
      {
        id: '5',
        title: 'Graffiti on Building Wall',
        description: 'Large graffiti covering the side of municipal building. Needs cleaning and possible repainting.',
        location: 'City Hall',
        address: '100 Government Plaza',
        status: 'resolved',
        user_name: 'Emma Thompson',
        created_at: '2024-01-10T11:30:00Z'
      },
      {
        id: '6',
        title: 'Broken Streetlight',
        description: 'Streetlight pole is damaged and leaning dangerously. Poses risk to pedestrians and vehicles.',
        location: 'Maple Avenue',
        address: '567 Maple Avenue',
        status: 'rejected',
        user_name: 'Frank Miller',
        created_at: '2024-01-09T08:20:00Z',
        rejection_reason: 'This is on private property and not our jurisdiction'
      }
    ];
    
    // Combine stored issues with mock data, converting status from 'pending' to 'new'
    const convertedStoredIssues = storedIssues.map((issue: any) => ({
      ...issue,
      status: issue.status === 'pending' ? 'new' : issue.status
    }));
    
    return [...convertedStoredIssues, ...mockIssues];
  };

  // Mock data - in real app, this would come from Supabase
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

  const tabs = [
    { id: 'new', label: 'New', count: issues.filter(i => i.status === 'new').length },
    { id: 'ongoing', label: 'Ongoing', count: issues.filter(i => i.status === 'ongoing').length },
    { id: 'delayed', label: 'Delayed', count: issues.filter(i => i.status === 'delayed').length },
    { id: 'rejected', label: 'Rejected', count: issues.filter(i => i.status === 'rejected').length },
    { id: 'resolved', label: 'Resolved', count: issues.filter(i => i.status === 'resolved').length }
  ];

  const filteredIssues = issues.filter(issue => issue.status === activeTab);
  const completedIssues = issues.filter(issue => issue.status === 'resolved').length;
  const totalIssues = issues.length;
  const completionRate = totalIssues > 0 ? Math.round((completedIssues / totalIssues) * 100) : 0;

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleIssueClick = (issue: Issue) => {
    setSelectedIssue(issue);
    setShowDetailModal(true);
  };

  const handleStatusUpdate = (issue: Issue, status: 'ongoing' | 'resolved' | 'delayed' | 'rejected') => {
    setSelectedIssue(issue);
    setNewStatus(status);
    setUpdateReason('');
    
    if (status === 'delayed' || status === 'rejected') {
      setShowUpdateModal(true);
    } else {
      updateIssueStatus(issue.id, status, '');
    }
  };

  const updateIssueStatus = (issueId: string, status: string, reason: string) => {
    const updatedIssues = issues.map(issue => {
      if (issue.id === issueId) {
        const updated = { ...issue, status: status as any };
        if (status === 'delayed') {
          updated.delay_reason = reason;
        } else if (status === 'rejected') {
          updated.rejection_reason = reason;
        }
        return updated;
      }
      return issue;
    });
    
    setIssues(updatedIssues);
    
    // Update localStorage so other pages can see the changes
    localStorage.setItem('cityIssues', JSON.stringify(updatedIssues.filter(issue => !['1', '2', '3', '4', '5', '6'].includes(issue.id))));
    
    setShowUpdateModal(false);
    setSelectedIssue(null);
    setUpdateReason('');
  };

  const canUpdateStatus = (currentStatus: string, newStatus: string) => {
    const allowedTransitions: { [key: string]: string[] } = {
      'new': ['ongoing', 'rejected'],
      'ongoing': ['resolved', 'delayed', 'rejected'],
      'delayed': ['ongoing', 'resolved', 'rejected']
    };
    
    return allowedTransitions[currentStatus]?.includes(newStatus) || false;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        title="Department Dashboard"
        user={{ name: 'John Smith', role: 'Public Works' }}
        onLogout={() => navigate('/login')}
      />
      
      <div className="p-6">
        {/* Department Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-file-list-line text-blue-600 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Issues</p>
                <p className="text-2xl font-bold text-gray-900">{totalIssues}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <i className="ri-check-line text-green-600 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{completedIssues}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <i className="ri-time-line text-yellow-600 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{issues.filter(i => ['new', 'ongoing', 'delayed'].includes(i.status)).length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <i className="ri-percent-line text-purple-600 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900">Department Progress</h3>
            <span className="text-sm text-gray-600">{completedIssues} of {totalIssues} issues completed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-green-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </Card>

        {/* Issues Tabs and List */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Assigned Issues</h3>
          
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
          
          <div className="mt-6 space-y-4">
            {filteredIssues.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <i className="ri-inbox-line text-4xl mb-4"></i>
                <p className="text-lg">No {activeTab} issues found</p>
                <p className="text-sm">All caught up! Great work.</p>
              </div>
            ) : (
              filteredIssues.map((issue) => (
                <Card key={issue.id} className="p-6 cursor-pointer hover:shadow-lg transition-shadow duration-200" onClick={() => handleIssueClick(issue)}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-semibold text-gray-900">{issue.title}</h4>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                          {issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{issue.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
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
                      </div>

                      <div className="mb-4">
                        <p className="text-gray-500 text-sm">Address</p>
                        <p className="font-medium">{issue.address}</p>
                      </div>

                      {/* Photos */}
                      {issue.photos && issue.photos.length > 0 && (
                        <div className="mb-4">
                          <p className="text-gray-500 text-sm mb-2">Photos</p>
                          <div className="flex gap-2 overflow-x-auto">
                            {issue.photos.map((photo, index) => (
                              <img
                                key={index}
                                src={photo}
                                alt={`Issue photo ${index + 1}`}
                                className="w-24 h-24 object-cover rounded-lg border cursor-pointer hover:opacity-80"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(photo, '_blank');
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Voice Note */}
                      {issue.voice_note && (
                        <div className="mb-4">
                          <p className="text-gray-500 text-sm mb-2">Voice Note</p>
                          <audio controls className="w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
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
                  {issue.status !== 'resolved' && issue.status !== 'rejected' && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t">
                      {issue.status === 'new' && (
                        <>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusUpdate(issue, 'ongoing');
                            }}
                          >
                            <i className="ri-play-line mr-2"></i>
                            Start Working
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusUpdate(issue, 'rejected');
                            }}
                          >
                            <i className="ri-close-line mr-2"></i>
                            Reject
                          </Button>
                        </>
                      )}
                      
                      {issue.status === 'ongoing' && (
                        <>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusUpdate(issue, 'resolved');
                            }}
                          >
                            <i className="ri-check-line mr-2"></i>
                            Mark Resolved
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusUpdate(issue, 'delayed');
                            }}
                          >
                            <i className="ri-time-line mr-2"></i>
                            Mark Delayed
                          </Button>
                        </>
                      )}
                      
                      {issue.status === 'delayed' && (
                        <>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusUpdate(issue, 'ongoing');
                            }}
                          >
                            <i className="ri-play-line mr-2"></i>
                            Resume Work
                          </Button>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusUpdate(issue, 'resolved');
                            }}
                          >
                            <i className="ri-check-line mr-2"></i>
                            Mark Resolved
                          </Button>
                        </>
                      )}

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleIssueClick(issue);
                        }}
                      >
                        <i className="ri-eye-line mr-2"></i>
                        View Details
                      </Button>
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Issue Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title="Issue Details"
        size="xl"
      >
        {selectedIssue && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl font-semibold text-gray-900">{selectedIssue.title}</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedIssue.status)}`}>
                {selectedIssue.status.charAt(0).toUpperCase() + selectedIssue.status.slice(1)}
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
                    <span className="text-gray-500">Location:</span>
                    <span className="ml-2 text-gray-900">{selectedIssue.location}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Full Address:</span>
                    <span className="ml-2 text-gray-900">{selectedIssue.address}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Reporter Information</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-500">Reported by:</span>
                    <span className="ml-2 text-gray-900 font-medium">{selectedIssue.user_name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Date Reported:</span>
                    <span className="ml-2 text-gray-900">{formatDate(selectedIssue.created_at)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Issue ID:</span>
                    <span className="ml-2 text-gray-900 font-mono">#{selectedIssue.id}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Photos Section */}
            {selectedIssue.photos && selectedIssue.photos.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Attached Photos</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {selectedIssue.photos.map((photo, index) => (
                    <div key={index} className="relative">
                      <img
                        src={photo}
                        alt={`Issue photo ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg border cursor-pointer hover:opacity-80"
                        onClick={() => window.open(photo, '_blank')}
                      />
                      <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                        {index + 1} of {selectedIssue.photos!.length}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Voice Note Section */}
            {selectedIssue.voice_note && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Voice Note from Reporter</h4>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <audio controls className="w-full">
                    <source src={selectedIssue.voice_note} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                </div>
              </div>
            )}

            {/* Status Reason Section */}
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

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-6 border-t">
              {selectedIssue.status !== 'resolved' && selectedIssue.status !== 'rejected' && (
                <>
                  {selectedIssue.status === 'new' && (
                    <>
                      <Button
                        variant="primary"
                        onClick={() => {
                          setShowDetailModal(false);
                          handleStatusUpdate(selectedIssue, 'ongoing');
                        }}
                      >
                        <i className="ri-play-line mr-2"></i>
                        Start Working
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => {
                          setShowDetailModal(false);
                          handleStatusUpdate(selectedIssue, 'rejected');
                        }}
                      >
                        <i className="ri-close-line mr-2"></i>
                        Reject Issue
                      </Button>
                    </>
                  )}
                  
                  {selectedIssue.status === 'ongoing' && (
                    <>
                      <Button
                        variant="success"
                        onClick={() => {
                          setShowDetailModal(false);
                          handleStatusUpdate(selectedIssue, 'resolved');
                        }}
                      >
                        <i className="ri-check-line mr-2"></i>
                        Mark as Resolved
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setShowDetailModal(false);
                          handleStatusUpdate(selectedIssue, 'delayed');
                        }}
                      >
                        <i className="ri-time-line mr-2"></i>
                        Mark as Delayed
                      </Button>
                    </>
                  )}
                  
                  {selectedIssue.status === 'delayed' && (
                    <>
                      <Button
                        variant="primary"
                        onClick={() => {
                          setShowDetailModal(false);
                          handleStatusUpdate(selectedIssue, 'ongoing');
                        }}
                      >
                        <i className="ri-play-line mr-2"></i>
                        Resume Work
                      </Button>
                      <Button
                        variant="success"
                        onClick={() => {
                          setShowDetailModal(false);
                          handleStatusUpdate(selectedIssue, 'resolved');
                        }}
                      >
                        <i className="ri-check-line mr-2"></i>
                        Mark as Resolved
                      </Button>
                    </>
                  )}
                </>
              )}
              
              <Button
                variant="secondary"
                onClick={() => setShowDetailModal(false)}
              >
                <i className="ri-close-line mr-2"></i>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Update Status Modal */}
      <Modal
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        title={`${newStatus === 'delayed' ? 'Delay' : 'Reject'} Issue`}
        size="md"
      >
        <div>
          <p className="text-gray-600 mb-4">
            Please provide a reason for {newStatus === 'delayed' ? 'delaying' : 'rejecting'} this issue:
          </p>
          <textarea
            value={updateReason}
            onChange={(e) => setUpdateReason(e.target.value)}
            placeholder={`Enter ${newStatus === 'delayed' ? 'delay' : 'rejection'} reason...`}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            maxLength={500}
          />
          <p className="text-xs text-gray-500 mt-1">{updateReason.length}/500 characters</p>
          
          <div className="flex justify-end gap-3 mt-6">
            <Button
              variant="secondary"
              onClick={() => setShowUpdateModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant={newStatus === 'delayed' ? 'secondary' : 'danger'}
              onClick={() => selectedIssue && updateIssueStatus(selectedIssue.id, newStatus, updateReason)}
              disabled={!updateReason.trim()}
            >
              {newStatus === 'delayed' ? 'Mark as Delayed' : 'Reject Issue'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
