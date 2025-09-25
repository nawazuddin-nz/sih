
import React, { useState, useEffect } from 'react';
import Navbar from '../../components/feature/Navbar';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import Input from '../../components/base/Input';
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
  status: 'pending' | 'ongoing' | 'resolved' | 'delayed' | 'rejected';
  department_name: string;
  created_at: string;
  delay_reason?: string;
  rejection_reason?: string;
}

interface NewIssue {
  title: string;
  description: string;
  location: string;
  address: string;
  photos: File[];
  voice_note?: File;
}

export default function UserDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending');
  const [showReportModal, setShowReportModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  
  const [newIssue, setNewIssue] = useState<NewIssue>({
    title: '',
    description: '',
    location: '',
    address: '',
    photos: []
  });

  // Mock data - in real app, this would come from Supabase
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: '1',
      title: 'Pothole on Main Street',
      description: 'Large pothole causing damage to vehicles',
      location: 'Main Street & 5th Ave',
      address: '123 Main Street, Downtown',
      status: 'ongoing',
      department_name: 'Public Works',
      created_at: '2024-01-15T10:30:00Z',
      photos: [
        'https://readdy.ai/api/search-image?query=large%20pothole%20on%20city%20street%20with%20damaged%20asphalt%2C%20urban%20road%20maintenance%20issue%2C%20realistic%20daytime%20photo%20showing%20road%20surface%20damage&width=400&height=300&seq=user1&orientation=landscape'
      ]
    },
    {
      id: '2',
      title: 'Broken Streetlight',
      description: 'Streetlight not working on my street',
      location: 'Oak Street',
      address: '456 Oak Street, Residential Area',
      status: 'resolved',
      department_name: 'Public Works',
      created_at: '2024-01-10T14:20:00Z'
    },
    {
      id: '3',
      title: 'Graffiti in Park',
      description: 'Vandalism on park benches and walls',
      location: 'Central Park',
      address: '789 Park Avenue',
      status: 'delayed',
      department_name: 'Parks & Recreation',
      created_at: '2024-01-08T09:15:00Z',
      delay_reason: 'Waiting for materials to arrive for proper cleaning'
    },
    {
      id: '4',
      title: 'Noise Complaint',
      description: 'Construction noise starting too early',
      location: 'Residential Area',
      address: '321 Quiet Street',
      status: 'rejected',
      department_name: 'Environmental Services',
      created_at: '2024-01-05T07:30:00Z',
      rejection_reason: 'Construction permits are valid for the reported hours'
    },
    {
      id: '5',
      title: 'Water Leak',
      description: 'Water leak in front of my house',
      location: 'Elm Street',
      address: '654 Elm Street',
      status: 'pending',
      department_name: 'Water & Utilities',
      created_at: '2024-01-20T11:45:00Z'
    }
  ]);

  const tabs = [
    { id: 'pending', label: 'Pending', count: issues.filter(i => i.status === 'pending').length },
    { id: 'ongoing', label: 'In Progress', count: issues.filter(i => i.status === 'ongoing').length },
    { id: 'resolved', label: 'Resolved', count: issues.filter(i => i.status === 'resolved').length },
    { id: 'delayed', label: 'Delayed', count: issues.filter(i => i.status === 'delayed').length },
    { id: 'rejected', label: 'Rejected', count: issues.filter(i => i.status === 'rejected').length }
  ];

  const filteredIssues = issues.filter(issue => issue.status === activeTab);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-blue-100 text-blue-800';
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

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setNewIssue(prev => ({ ...prev, photos: [...prev.photos, ...files] }));
  };

  const removePhoto = (index: number) => {
    setNewIssue(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/mpeg' });
        const file = new File([blob], 'voice-note.mp3', { type: 'audio/mpeg' });
        setNewIssue(prev => ({ ...prev, voice_note: file }));
        
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
      };
      
      setMediaRecorder(recorder);
      recorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      setIsRecording(false);
      setMediaRecorder(null);
    }
  };

  const removeVoiceNote = () => {
    setNewIssue(prev => ({ ...prev, voice_note: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Determine department based on issue type/location
    const getDepartmentByIssue = (title: string, description: string) => {
      const lowerTitle = title.toLowerCase();
      const lowerDesc = description.toLowerCase();
      
      if (lowerTitle.includes('pothole') || lowerTitle.includes('road') || lowerDesc.includes('street')) {
        return 'Public Works';
      } else if (lowerTitle.includes('park') || lowerTitle.includes('playground') || lowerDesc.includes('bench')) {
        return 'Parks & Recreation';
      } else if (lowerTitle.includes('water') || lowerTitle.includes('leak') || lowerDesc.includes('pipe')) {
        return 'Water & Utilities';
      } else if (lowerTitle.includes('traffic') || lowerTitle.includes('light') || lowerDesc.includes('intersection')) {
        return 'Traffic Management';
      } else if (lowerTitle.includes('graffiti') || lowerTitle.includes('noise') || lowerDesc.includes('cleaning')) {
        return 'Environmental Services';
      } else {
        return 'Public Works'; // Default department
      }
    };
    
    // Create new issue with proper data structure
    const newReportedIssue: Issue = {
      id: Date.now().toString(),
      title: newIssue.title,
      description: newIssue.description,
      location: newIssue.location,
      address: newIssue.address,
      status: 'pending',
      department_name: getDepartmentByIssue(newIssue.title, newIssue.description),
      created_at: new Date().toISOString(),
      photos: newIssue.photos.map((_, index) => 
        `https://readdy.ai/api/search-image?query=citizen%20reported%20municipal%20issue%2C%20$%7BnewIssue.title.toLowerCase%28%29%7D%2C%20realistic%20photo%20of%20urban%20problem%20requiring%20city%20maintenance&width=400&height=300&seq=user${Date.now()}${index}&orientation=landscape`
      )
    };
    
    // Save to localStorage so other pages can access it
    const existingIssues = JSON.parse(localStorage.getItem('cityIssues') || '[]');
    const allIssues = [newReportedIssue, ...existingIssues];
    localStorage.setItem('cityIssues', JSON.stringify(allIssues));
    
    // Update local state
    setIssues(prev => [newReportedIssue, ...prev]);
    
    // Close modal and reset form
    setShowReportModal(false);
    setNewIssue({
      title: '',
      description: '',
      location: '',
      address: '',
      photos: []
    });
    setActiveTab('pending');
    
    // Show success message
    alert('Issue submitted successfully! It has been forwarded to the appropriate department.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        title="My Dashboard"
        user={{ name: 'Alice Johnson', role: 'citizen' }}
        onLogout={() => navigate('/login')}
      />
      
      <div className="p-6">
        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-file-list-line text-blue-600 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-gray-900">{issues.length}</p>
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
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <i className="ri-time-fill text-purple-600 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{issues.filter(i => i.status === 'pending').length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Report New Issue Button */}
        <div className="mb-8">
          <Button
            variant="primary"
            size="lg"
            onClick={() => setShowReportModal(true)}
            className="shadow-lg"
          >
            <i className="ri-add-line mr-2"></i>
            Report New Issue
          </Button>
        </div>

        {/* Issues List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">My Reported Issues</h3>
          </div>
          
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
          
          <div className="mt-6 space-y-4">
            {filteredIssues.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <i className="ri-inbox-line text-4xl mb-4"></i>
                <p className="text-lg">No {activeTab} issues found</p>
                <p className="text-sm">
                  {activeTab === 'pending' ? 'Report your first issue!' : `No issues are currently ${activeTab}.`}
                </p>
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
                      </div>
                      <p className="text-gray-600 mb-3">{issue.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-gray-500">Department</p>
                          <p className="font-medium">{issue.department_name}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Reported</p>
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
                                onClick={() => window.open(photo, '_blank')}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Status-specific messages */}
                      {issue.status === 'ongoing' && (
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                          <p className="text-sm font-medium text-blue-800">
                            <i className="ri-information-line mr-2"></i>
                            Your issue is being worked on by the {issue.department_name} department.
                          </p>
                        </div>
                      )}

                      {issue.status === 'resolved' && (
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg mb-4">
                          <p className="text-sm font-medium text-green-800">
                            <i className="ri-check-line mr-2"></i>
                            This issue has been resolved. Thank you for reporting!
                          </p>
                        </div>
                      )}

                      {issue.delay_reason && (
                        <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg mb-4">
                          <p className="text-sm font-medium text-orange-800">Delay Reason:</p>
                          <p className="text-sm text-orange-700">{issue.delay_reason}</p>
                        </div>
                      )}

                      {issue.rejection_reason && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg mb-4">
                          <p className="text-sm font-medium text-red-800">Rejection Reason:</p>
                          <p className="text-sm text-red-700">{issue.rejection_reason}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Report Issue Modal */}
      <Modal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        title="Report New Issue"
        size="lg"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Issue Title"
            value={newIssue.title}
            onChange={(value) => setNewIssue(prev => ({ ...prev, title: value }))}
            placeholder="Brief description of the issue"
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={newIssue.description}
              onChange={(e) => setNewIssue(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Detailed description of the issue"
              required
              maxLength={500}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              rows={4}
            />
            <p className="text-xs text-gray-500 mt-1">{newIssue.description.length}/500 characters</p>
          </div>

          <Input
            label="Location"
            value={newIssue.location}
            onChange={(value) => setNewIssue(prev => ({ ...prev, location: value }))}
            placeholder="e.g., Main Street & 5th Ave"
            required
          />

          <Input
            label="Address"
            value={newIssue.address}
            onChange={(value) => setNewIssue(prev => ({ ...prev, address: value }))}
            placeholder="Full address of the issue"
            required
          />

          {/* Photo Upload */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Photos (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            
            {newIssue.photos.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {newIssue.photos.map((photo, index) => (
                  <div key={index} className="relative">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      <i className="ri-image-line text-gray-500"></i>
                    </div>
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs cursor-pointer"
                    >
                      ×
                    </button>
                    <p className="text-xs text-gray-500 mt-1 truncate w-16">{photo.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Voice Note */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Voice Note (Optional)
            </label>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {!isRecording ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={startRecording}
                    disabled={!!newIssue.voice_note}
                  >
                    <i className="ri-mic-line mr-2"></i>
                    Start Recording
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={stopRecording}
                  >
                    <i className="ri-stop-line mr-2"></i>
                    Stop Recording
                  </Button>
                )}
                
                {isRecording && (
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-red-600 font-medium">Recording...</span>
                  </div>
                )}
              </div>
              
              {newIssue.voice_note && (
                <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <i className="ri-mic-fill text-green-600"></i>
                  <div className="flex-1">
                    <span className="text-sm text-green-700 font-medium">Voice note recorded</span>
                    <p className="text-xs text-green-600">Ready to submit with your report</p>
                  </div>
                  <button
                    type="button"
                    onClick={removeVoiceNote}
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowReportModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!newIssue.title || !newIssue.description || !newIssue.location || !newIssue.address}
            >
              <i className="ri-send-line mr-2"></i>
              Submit Report
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
