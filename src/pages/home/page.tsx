
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/base/Button';
import Card from '../../components/base/Card';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: 'ri-user-line',
      title: 'Citizens',
      description: 'Report issues in your community and track their progress in real-time',
      color: 'bg-blue-100 text-blue-600',
      benefits: ['Easy issue reporting', 'Photo & voice uploads', 'Real-time status tracking', 'Direct communication']
    },
    {
      icon: 'ri-building-line',
      title: 'Departments',
      description: 'Manage assigned issues efficiently with powerful dashboard tools',
      color: 'bg-green-100 text-green-600',
      benefits: ['Centralized issue management', 'Status updates', 'Performance tracking', 'Mobile-friendly interface']
    },
    {
      icon: 'ri-admin-line',
      title: 'Administrators',
      description: 'Monitor city-wide operations and department performance analytics',
      color: 'bg-purple-100 text-purple-600',
      benefits: ['Real-time analytics', 'Department oversight', 'Performance metrics', 'Comprehensive reporting']
    }
  ];

  const stats = [
    { number: '1,247', label: 'Active Citizens', icon: 'ri-user-line' },
    { number: '248', label: 'Issues Resolved', icon: 'ri-check-line' },
    { number: '5', label: 'City Departments', icon: 'ri-building-line' },
    { number: '24/7', label: 'System Availability', icon: 'ri-time-line' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <i className="ri-government-line text-white text-xl"></i>
              </div>
              <h1 className="ml-3 text-2xl font-bold text-gray-900" style={{ fontFamily: '"Pacifico", serif' }}>
                CityReport
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="secondary" onClick={() => navigate('/login')}>
                Sign In
              </Button>
              <Button variant="primary" onClick={() => navigate('/login')}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=modern%20city%20skyline%20with%20clean%20streets%20and%20well-maintained%20infrastructure%2C%20civic%20pride%20and%20community%20engagement%2C%20bright%20daylight%20with%20clear%20blue%20sky%2C%20professional%20municipal%20services%2C%20urban%20planning%20excellence&width=1920&height=1080&seq=hero1&orientation=landscape')`
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/75 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building Better
              <span className="text-blue-200 block">Communities Together</span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              Report civic issues, track progress, and make your city better. Our platform connects citizens with local government for faster, more efficient problem-solving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="primary" 
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-50 shadow-lg"
                onClick={() => navigate('/login')}
              >
                <i className="ri-add-line mr-2"></i>
                Report an Issue
              </Button>
              <Button 
                variant="secondary" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-blue-600"
                onClick={() => navigate('/login')}
              >
                <i className="ri-play-line mr-2"></i>
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-blue-600 text-2xl`}></i>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Designed for Everyone
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform serves citizens, city departments, and administrators with tailored interfaces and powerful tools for efficient civic engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-xl transition-shadow">
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <i className={`${feature.icon} text-2xl`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6">{feature.description}</p>
                <ul className="text-left space-y-2 mb-8">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <i className="ri-check-line text-green-500 mr-3"></i>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="primary" 
                  className="w-full"
                  onClick={() => navigate('/login')}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple, efficient, and transparent civic issue resolution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Report Issue</h3>
              <p className="text-gray-600">
                Citizens report problems with photos, location, and detailed descriptions through our user-friendly interface.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Department Action</h3>
              <p className="text-gray-600">
                Issues are automatically routed to the appropriate department who can update status and provide progress updates.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Track Progress</h3>
              <p className="text-gray-600">
                Real-time updates keep everyone informed, from initial report to final resolution, ensuring transparency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Transform Your City's Service Delivery
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our platform streamlines communication between citizens and government, creating more responsive and accountable public services.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-speed-line text-blue-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Faster Resolution Times</h3>
                    <p className="text-gray-600">Streamlined workflows and automated routing reduce average resolution time by 40%.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-eye-line text-green-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Complete Transparency</h3>
                    <p className="text-gray-600">Citizens can track their reports from submission to completion with real-time updates.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-bar-chart-line text-purple-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Data-Driven Insights</h3>
                    <p className="text-gray-600">Comprehensive analytics help identify trends and improve city services proactively.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=modern%20city%20hall%20building%20with%20happy%20citizens%20using%20mobile%20devices%20to%20report%20civic%20issues%2C%20community%20engagement%20and%20digital%20governance%2C%20professional%20municipal%20services%20interface&width=600&height=500&seq=benefits1&orientation=landscape"
                alt="Citizens using digital civic services"
                className="rounded-lg shadow-xl w-full object-cover h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Community?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of citizens and city officials already using CityReport to build better, more responsive communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-50"
              onClick={() => navigate('/login')}
            >
              <i className="ri-user-add-line mr-2"></i>
              Start Reporting Issues
            </Button>
            <Button 
              variant="secondary" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-600"
              onClick={() => navigate('/login')}
            >
              <i className="ri-building-line mr-2"></i>
              Department Access
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <i className="ri-government-line text-white"></i>
                </div>
                <h3 className="ml-2 text-xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
                  CityReport
                </h3>
              </div>
              <p className="text-gray-400">
                Connecting communities with local government for better civic services and transparent governance.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white cursor-pointer">Citizen Portal</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">Department Dashboard</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">Admin Panel</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">Mobile App</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white cursor-pointer">User Guide</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">API Documentation</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">Support Center</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">Community Forum</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <i className="ri-mail-line mr-2"></i>
                  support@cityreport.gov
                </li>
                <li className="flex items-center">
                  <i className="ri-phone-line mr-2"></i>
                  1-800-CITY-RPT
                </li>
                <li className="flex items-center">
                  <i className="ri-map-pin-line mr-2"></i>
                  City Hall, Municipal Building
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              © 2024 CityReport. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <a href="https://readdy.ai/?origin=logo" className="text-gray-400 hover:text-white cursor-pointer">
                Made with Readdy
              </a>
              <a href="#" className="text-gray-400 hover:text-white cursor-pointer">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white cursor-pointer">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
