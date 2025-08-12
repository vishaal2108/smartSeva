import React, { useState } from 'react';
import { Calendar, Heart, Users, Phone, MapPin, User, Baby, TestTube, Activity, FileText, Plus, Minus } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('op-booking');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [scanEntries, setScanEntries] = useState([{ id: 1 }]);
  const [bloodTestEntries, setBloodTestEntries] = useState([{ id: 1, date: '', hb: '', platelets: '', wbc: '', hct: '', totalBilirubin: '', liverTest: '', ureaCreatinine: '', sgot: '', sgpt: '', alp: '', rbs: '', uricAcid: '', ptInr: '', ldh: '', urineAlbumin: '', pcr: '', kft: '', bileSalt: '' }]);

  const departments = [
    'General Medicine', 'Cardiology', 'Orthopedics', 'Pediatrics', 
    'Gynecology', 'Dermatology', 'Neurology', 'Radiology'
  ];

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const nearbyHospitals = [
    { name: 'Government General Hospital', address: 'Park Town, Chennai - 600003', contact: '044-25363063' },
    { name: 'Stanley Medical College Hospital', address: 'Old Jail Road, Chennai - 600001', contact: '044-25281351' },
    { name: 'Rajiv Gandhi Government Hospital', address: 'Thoraipakkam, Chennai - 600097', contact: '044-22541001' },
    { name: 'Institute of Child Health Hospital', address: 'Egmore, Chennai - 600008', contact: '044-28193216' }
  ];

  const addScanEntry = () => {
    setScanEntries([...scanEntries, { id: Date.now() }]);
  };

  const removeScanEntry = (id: number) => {
    if (scanEntries.length > 1) {
      setScanEntries(scanEntries.filter(entry => entry.id !== id));
    }
  };

  const addBloodTestEntry = () => {
    setBloodTestEntries([...bloodTestEntries, { 
      id: Date.now(), 
      date: '', hb: '', platelets: '', wbc: '', hct: '', totalBilirubin: '', 
      liverTest: '', ureaCreatinine: '', sgot: '', sgpt: '', alp: '', rbs: '', 
      uricAcid: '', ptInr: '', ldh: '', urineAlbumin: '', pcr: '', kft: '', bileSalt: '' 
    }]);
  };

  const removeBloodTestEntry = (id: number) => {
    if (bloodTestEntries.length > 1) {
      setBloodTestEntries(bloodTestEntries.filter(entry => entry.id !== id));
    }
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Smart Seva</span>
              <span className="text-sm text-gray-600">Tamil Nadu Government Healthcare</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('op-booking')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${activeSection === 'op-booking' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-blue-600'}`}
              >
                <Calendar className="h-4 w-4" />
                <span>OP Booking</span>
              </button>
              <button 
                onClick={() => scrollToSection('blood-finder')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${activeSection === 'blood-finder' ? 'bg-red-100 text-red-700' : 'text-gray-600 hover:text-red-600'}`}
              >
                <Activity className="h-4 w-4" />
                <span>Blood Group Finder</span>
              </button>
              <button 
                onClick={() => scrollToSection('pregnancy-records')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${activeSection === 'pregnancy-records' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-green-600'}`}
              >
                <Baby className="h-4 w-4" />
                <span>Pregnancy Records</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Smart Seva Healthcare Portal</h1>
          <p className="text-xl mb-8">Complete healthcare support for Tamil Nadu citizens</p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <Calendar className="h-5 w-5" />
              <span>Easy Appointments</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <Activity className="h-5 w-5" />
              <span>Blood Availability</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <Baby className="h-5 w-5" />
              <span>Pregnancy Care</span>
            </div>
          </div>
        </div>
      </div>

      {/* OP Booking Section */}
      <section id="op-booking" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Outpatient Booking</h2>
            <p className="text-gray-600">Book your appointment at government hospitals easily</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="patient-name" className="block text-sm font-medium text-gray-700 mb-2">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    id="patient-name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter patient's full name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="patient-age" className="block text-sm font-medium text-gray-700 mb-2">
                    Age *
                  </label>
                  <input
                    type="number"
                    id="patient-age"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter age"
                    min="1"
                    max="120"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="patient-phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="patient-phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter phone number"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                    Department/Doctor *
                  </label>
                  <select
                    id="department"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept, index) => (
                      <option key={index} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 flex items-center space-x-2 mx-auto"
                >
                  <Calendar className="h-5 w-5" />
                  <span>Submit Booking Request</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Blood Group Finder Section */}
      <section id="blood-finder" className="py-16 bg-gradient-to-br from-red-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Activity className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Blood Group Finder</h2>
            <p className="text-gray-600">Find nearby hospitals with blood availability</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="max-w-md mx-auto">
              <label htmlFor="blood-group-select" className="block text-sm font-medium text-gray-700 mb-2">
                Select Blood Group *
              </label>
              <select
                id="blood-group-select"
                value={selectedBloodGroup}
                onChange={(e) => setSelectedBloodGroup(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Choose blood group</option>
                {bloodGroups.map((group, index) => (
                  <option key={index} value={group}>{group}</option>
                ))}
              </select>
            </div>
          </div>

          {selectedBloodGroup && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {nearbyHospitals.map((hospital, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
                  <div className="flex items-start space-x-4">
                    <div className="bg-red-100 p-3 rounded-lg">
                      <Heart className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{hospital.name}</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{hospital.address}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Phone className="h-4 w-4" />
                          <span className="text-sm">{hospital.contact}</span>
                        </div>
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>{selectedBloodGroup} Available</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pregnancy Records Section */}
      <section id="pregnancy-records" className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Baby className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pregnant Women Record Management</h2>
            <p className="text-gray-600">Maintain comprehensive pregnancy-related medical records</p>
          </div>

          {!isLoggedIn ? (
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <User className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900">
                  {showSignup ? 'Create Account' : 'Login to Your Account'}
                </h3>
              </div>
              
              <form className="space-y-4">
                {showSignup && (
                  <div>
                    <label htmlFor="signup-name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="signup-name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter your password"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsLoggedIn(true)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
                >
                  {showSignup ? 'Sign Up' : 'Login'}
                </button>
              </form>
              
              <div className="text-center mt-4">
                <button
                  onClick={() => setShowSignup(!showSignup)}
                  className="text-green-600 hover:text-green-700 text-sm"
                >
                  {showSignup ? 'Already have an account? Login' : "Don't have an account? Sign up"}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <form className="space-y-8">
                {/* Patient Information */}
                <fieldset className="border border-gray-200 rounded-lg p-6">
                  <legend className="text-lg font-semibold text-gray-900 px-3">Patient Information</legend>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                    <div>
                      <label htmlFor="p-name" className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                      <input type="text" id="p-name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="p-age" className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
                      <input type="number" id="p-age" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="husband-name" className="block text-sm font-medium text-gray-700 mb-2">Husband's Name</label>
                      <input type="text" id="husband-name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="p-address" className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <textarea id="p-address" rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"></textarea>
                    </div>
                    <div>
                      <label htmlFor="p-phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input type="tel" id="p-phone" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                      <input type="number" id="height" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                      <input type="number" id="weight" step="0.1" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="blood-pressure" className="block text-sm font-medium text-gray-700 mb-2">Blood Pressure (mmHg)</label>
                      <input type="text" id="blood-pressure" placeholder="120/80" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="parity" className="block text-sm font-medium text-gray-700 mb-2">Parity</label>
                      <select id="parity" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select</option>
                        <option value="primigravida">Primigravida</option>
                        <option value="multigravida">Multigravida</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="lmp" className="block text-sm font-medium text-gray-700 mb-2">LMP (Last Menstrual Period)</label>
                      <input type="date" id="lmp" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="edd" className="block text-sm font-medium text-gray-700 mb-2">EDD (Expected Date of Delivery)</label>
                      <input type="date" id="edd" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="anc-number" className="block text-sm font-medium text-gray-700 mb-2">ANC Number / RCH ID</label>
                      <input type="text" id="anc-number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                  </div>
                </fieldset>

                {/* Scan Details */}
                <fieldset className="border border-gray-200 rounded-lg p-6">
                  <legend className="text-lg font-semibold text-gray-900 px-3 flex items-center space-x-2">
                    <TestTube className="h-5 w-5" />
                    <span>Scan Details</span>
                  </legend>
                  {scanEntries.map((entry, index) => (
                    <div key={entry.id} className="mt-4 p-4 border border-gray-100 rounded-lg">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-medium text-gray-700">Scan Entry #{index + 1}</h4>
                        {scanEntries.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeScanEntry(entry.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Scan Date</label>
                          <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Gestational Age</label>
                          <input type="text" placeholder="e.g., 20 weeks" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Fetal Heart Rate</label>
                          <input type="number" placeholder="BPM" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Presentation</label>
                          <input type="text" placeholder="e.g., Vertex" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Fetal Weight (grams)</label>
                          <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                        </div>
                        <div className="md:col-span-2 lg:col-span-1">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Special Findings</label>
                          <textarea rows={2} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"></textarea>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addScanEntry}
                    className="mt-4 flex items-center space-x-2 text-green-600 hover:text-green-700"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Scan Entry</span>
                  </button>
                </fieldset>

                {/* Investigation Results */}
                <fieldset className="border border-gray-200 rounded-lg p-6">
                  <legend className="text-lg font-semibold text-gray-900 px-3 flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Investigation / Test Results</span>
                  </legend>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                    <div>
                      <label htmlFor="urine-test" className="block text-sm font-medium text-gray-700 mb-2">Urine Test Result</label>
                      <select id="urine-test" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select</option>
                        <option value="positive">Positive</option>
                        <option value="negative">Negative</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="blood-group" className="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
                      <select id="blood-group" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select</option>
                        {bloodGroups.map((group, index) => (
                          <option key={index} value={group}>{group}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="hemoglobin" className="block text-sm font-medium text-gray-700 mb-2">Hemoglobin HB (g/dl)</label>
                      <input type="number" id="hemoglobin" step="0.1" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="rbs" className="block text-sm font-medium text-gray-700 mb-2">RBS (mg/dl)</label>
                      <input type="number" id="rbs" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="hiv-status" className="block text-sm font-medium text-gray-700 mb-2">HIV Status</label>
                      <select id="hiv-status" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select</option>
                        <option value="reactive">Reactive</option>
                        <option value="non-reactive">Non-Reactive</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="hbsag-status" className="block text-sm font-medium text-gray-700 mb-2">HBsAg Status</label>
                      <select id="hbsag-status" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select</option>
                        <option value="positive">Positive</option>
                        <option value="negative">Negative</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="vdrl-status" className="block text-sm font-medium text-gray-700 mb-2">VDRL Status</label>
                      <select id="vdrl-status" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select</option>
                        <option value="positive">Positive</option>
                        <option value="negative">Negative</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="bleeding-time" className="block text-sm font-medium text-gray-700 mb-2">Bleeding Time (seconds)</label>
                      <input type="number" id="bleeding-time" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="clotting-time" className="block text-sm font-medium text-gray-700 mb-2">Clotting Time (seconds)</label>
                      <input type="number" id="clotting-time" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div className="md:col-span-2 lg:col-span-1">
                      <label htmlFor="urine-albumin" className="block text-sm font-medium text-gray-700 mb-2">Urine Albumin/Sugar</label>
                      <input type="text" id="urine-albumin" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                  </div>
                </fieldset>

                {/* Periodic Blood Tests */}
                <fieldset className="border border-gray-200 rounded-lg p-6">
                  <legend className="text-lg font-semibold text-gray-900 px-3 flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>Periodic Blood Tests</span>
                  </legend>
                  {bloodTestEntries.map((entry, index) => (
                    <div key={entry.id} className="mt-4 p-4 border border-gray-100 rounded-lg">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-medium text-gray-700">Blood Test #{index + 1}</h4>
                        {bloodTestEntries.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeBloodTestEntry(entry.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        <div className="col-span-2 md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                          <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Hb</label>
                          <input type="number" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Platelets</label>
                          <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">WBC</label>
                          <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">HCT</label>
                          <input type="number" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Total Bilirubin</label>
                          <input type="number" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Liver Test (L.T)</label>
                          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Urea/Creatinine</label>
                          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SGOT</label>
                          <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SGPT</label>
                          <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">ALP</label>
                          <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">RBS</label>
                          <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Uric Acid</label>
                          <input type="number" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">PT/INR</label>
                          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">LDH</label>
                          <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Urine Albumin/Sugar</label>
                          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">PCR</label>
                          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">KFT</label>
                          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Bile Salt/Pigment</label>
                          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addBloodTestEntry}
                    className="mt-4 flex items-center space-x-2 text-green-600 hover:text-green-700"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Blood Test Entry</span>
                  </button>
                </fieldset>

                {/* Immunization Records */}
                <fieldset className="border border-gray-200 rounded-lg p-6">
                  <legend className="text-lg font-semibold text-gray-900 px-3">Immunization & Dose Records</legend>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">TT Dose 1 Date</label>
                      <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">TT Dose 2 Date</label>
                      <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="other-vaccinations" className="block text-sm font-medium text-gray-700 mb-2">Other Vaccinations</label>
                      <textarea id="other-vaccinations" rows={3} placeholder="List any other vaccinations and dates" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"></textarea>
                    </div>
                  </div>
                </fieldset>

                <div className="text-center">
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 flex items-center space-x-2 mx-auto"
                  >
                    <FileText className="h-5 w-5" />
                    <span>Save Record</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Heart className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">Smart Seva</span>
            </div>
            <p className="text-gray-400 mb-4">Tamil Nadu Government Healthcare Support Portal</p>
            <div className="flex justify-center space-x-6 text-sm">
              <span>Emergency: 108</span>
              <span>|</span>
              <span>Healthcare Support: 1075</span>
              <span>|</span>
              <span>Women Helpline: 181</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;