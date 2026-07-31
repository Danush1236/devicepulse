"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronDown, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Save, 
  Upload, 
  FileText,
  AlertCircle
} from 'lucide-react';
import './PartnerRegistrationForm.css';

const LOCAL_STORAGE_KEY = 'senzmate_partner_registration_draft';

const initialFormState = {
  // Step 1
  companyName: '',
  companyWebsite: '',
  industry: '',
  companySize: '',
  annualRevenue: '',
  partnershipType: '',
  fleetSize: '',
  deviceTypes: '',
  connectivityMethod: '',
  monitoringSolution: '',

  // Step 2
  businessChallenges: [],
  timeline: '',
  successMetrics: '',
  cloudInfrastructure: [],
  dataSovereignty: [],

  // Step 3
  primaryContactName: '',
  jobTitle: '',
  emailAddress: '',
  phoneNumber: '',
  countryRegion: '',
  integrationModel: '',
  howDidYouHear: '',
  specialRequirements: '',
  attachedFile: null
};

const PartnerRegistrationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saving', 'saved'

  // Load saved draft on mount
  useEffect(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(prev => ({ ...prev, ...parsed, attachedFile: null }));
      } catch (err) {
        console.error('Failed to parse draft data:', err);
      }
    }
  }, []);

  // Auto-save form data to localStorage
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      const dataToSave = { ...formData };
      delete dataToSave.attachedFile; // Avoid saving File object in localStorage
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));
      setSaveStatus('saved');
    }, 800);

    return () => clearTimeout(timer);
  }, [formData]);

  // Input change handler
  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => {
      if (prev[field]) {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      }
      return prev;
    });
  }, []);

  // Checkbox handler
  const handleCheckboxChange = useCallback((category, value, maxAllowed = null) => {
    setFormData(prev => {
      const currentList = prev[category] || [];
      if (currentList.includes(value)) {
        return { ...prev, [category]: currentList.filter(item => item !== value) };
      } else {
        if (maxAllowed && currentList.length >= maxAllowed) return prev;
        return { ...prev, [category]: [...currentList, value] };
      }
    });

    setErrors(prev => {
      if (prev[category]) {
        const updated = { ...prev };
        delete updated[category];
        return updated;
      }
      return prev;
    });
  }, []);

  // Per-step validation logic
  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
      if (!formData.companyWebsite.trim()) newErrors.companyWebsite = 'Website URL is required';
      if (!formData.industry) newErrors.industry = 'Please select an industry';
      if (!formData.companySize) newErrors.companySize = 'Please select company size';
      if (!formData.partnershipType) newErrors.partnershipType = 'Please select a partnership type';
    }

    if (step === 2) {
      if (formData.businessChallenges.length === 0) {
        newErrors.businessChallenges = 'Select at least 1 challenge';
      }
      if (!formData.timeline) newErrors.timeline = 'Please select an expected timeline';
    }

    if (step === 3) {
      if (!formData.primaryContactName.trim()) newErrors.primaryContactName = 'Contact name is required';
      if (!formData.emailAddress.trim()) {
        newErrors.emailAddress = 'Email address is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.emailAddress)) {
        newErrors.emailAddress = 'Please enter a valid email address';
      }
      if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(3)) {
      alert('Form submitted successfully!');
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  return (
    <div className="partner-form-wrapper">
      <div className="partner-form-container">
        
        {/* Header Section */}
        <div className="form-header">
          <div className="badge">
            <span className="badge-dot"></span>
            BECOME A PARTNER
          </div>
          <h1 className="main-title">Become a SenzMate Partner</h1>
          <p className="main-subtitle">
            Join our ecosystem of innovative companies transforming IoT device management. Fill out the application below and our partnership team will reach out within 24 hours.
          </p>

          {/* Stepper Tabs */}
          <div className="stepper-nav">
            <div 
              className={`step-tab ${currentStep === 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}
              onClick={() => setCurrentStep(1)}
            >
              <div className="step-pill-wrapper">
                <span className="step-pill">STEP 1</span>
                {currentStep > 1 && <span className="check-icon"><Check size={12} /></span>}
              </div>
              <span className="step-label">Company Information & Device & Fleet Information</span>
            </div>

            <div 
              className={`step-tab ${currentStep === 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}
              onClick={() => setCurrentStep(2)}
            >
              <div className="step-pill-wrapper">
                <span className="step-pill">STEP 2</span>
                {currentStep > 2 && <span className="check-icon"><Check size={12} /></span>}
              </div>
              <span className="step-label">Use Case & Goals & Technical Details</span>
            </div>

            <div 
              className={`step-tab ${currentStep === 3 ? 'active' : ''}`}
              onClick={() => setCurrentStep(3)}
            >
              <div className="step-pill-wrapper">
                <span className="step-pill">STEP 3</span>
              </div>
              <span className="step-label">Contact Information & Other Details</span>
            </div>
          </div>
        </div>

        {/* Step Progress Line */}
        <div className="step-progress-bar">
          <div className={`progress-line fill-step-${currentStep}`}></div>
        </div>

        {/* Inner Card Header */}
        <div className="inner-card-header">
          <div className="header-left">
            {currentStep > 1 && (
              <button type="button" className="back-btn" onClick={prevStep}>
                <ArrowLeft size={18} />
              </button>
            )}
            <div>
              <h2 className="registration-title">Registration</h2>
              <span className="step-tag">Step {currentStep} of 3</span>
            </div>
          </div>

          {/* Auto-save Indicator */}
          <div className={`draft-badge ${saveStatus}`}>
            <Save size={14} />
            <span>{saveStatus === 'saving' ? 'Saving changes...' : 'Draft saved automatically'}</span>
          </div>
        </div>

        <div className="step-content-progress">
          <div className={`inner-progress-line fill-inner-${currentStep}`}></div>
        </div>

        {/* Dynamic Form Content */}
        <form onSubmit={handleSubmit} className="form-body">

          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="step-pane">
              <h3 className="section-title">Company Information & Device & Fleet Information</h3>
              <div className="form-grid">
                
                <div className={`form-group ${errors.companyName ? 'has-error' : ''}`}>
                  <label>Company Name <span className="req">*</span></label>
                  <input 
                    type="text" 
                    placeholder="Enter Your Company Name" 
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                  />
                  {errors.companyName && <span className="error-text"><AlertCircle size={12} /> {errors.companyName}</span>}
                </div>

                <div className={`form-group ${errors.companyWebsite ? 'has-error' : ''}`}>
                  <label>Company Website <span className="req">*</span></label>
                  <input 
                    type="text" 
                    placeholder="https://example.com" 
                    value={formData.companyWebsite}
                    onChange={(e) => handleInputChange('companyWebsite', e.target.value)}
                  />
                  {errors.companyWebsite && <span className="error-text"><AlertCircle size={12} /> {errors.companyWebsite}</span>}
                </div>

                <div className={`form-group ${errors.industry ? 'has-error' : ''}`}>
                  <label>Industry/Vertical <span className="req">*</span></label>
                  <div className="select-wrapper">
                    <select 
                      value={formData.industry} 
                      onChange={(e) => handleInputChange('industry', e.target.value)}
                    >
                      <option value="">Select Industry</option>
                      <option value="manufacturing">Manufacturing</option>
                      <option value="energy">Energy & Utilities</option>
                      <option value="logistics">Logistics</option>
                    </select>
                    <ChevronDown className="select-icon" size={16} />
                  </div>
                  {errors.industry && <span className="error-text"><AlertCircle size={12} /> {errors.industry}</span>}
                </div>

                <div className={`form-group ${errors.companySize ? 'has-error' : ''}`}>
                  <label>Company Size <span className="req">*</span></label>
                  <div className="select-wrapper">
                    <select 
                      value={formData.companySize} 
                      onChange={(e) => handleInputChange('companySize', e.target.value)}
                    >
                      <option value="">Select Size</option>
                      <option value="1-50">1-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201+">201+ employees</option>
                    </select>
                    <ChevronDown className="select-icon" size={16} />
                  </div>
                  {errors.companySize && <span className="error-text"><AlertCircle size={12} /> {errors.companySize}</span>}
                </div>

                <div className="form-group">
                  <label>Annual Revenue Range</label>
                  <div className="select-wrapper">
                    <select 
                      value={formData.annualRevenue} 
                      onChange={(e) => handleInputChange('annualRevenue', e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="<1m">&lt; $1M</option>
                      <option value="1m-10m">$1M - $10M</option>
                      <option value=">10m">&gt; $10M</option>
                    </select>
                    <ChevronDown className="select-icon" size={16} />
                  </div>
                </div>

                <div className={`form-group ${errors.partnershipType ? 'has-error' : ''}`}>
                  <label>Partnership Type <span className="req">*</span></label>
                  <div className="select-wrapper">
                    <select 
                      value={formData.partnershipType} 
                      onChange={(e) => handleInputChange('partnershipType', e.target.value)}
                    >
                      <option value="">Select Partnership</option>
                      <option value="reseller">Reseller</option>
                      <option value="technology">Technology Partner</option>
                      <option value="system_integrator">System Integrator</option>
                    </select>
                    <ChevronDown className="select-icon" size={16} />
                  </div>
                  {errors.partnershipType && <span className="error-text"><AlertCircle size={12} /> {errors.partnershipType}</span>}
                </div>

                <div className="form-group">
                  <label>Current Device Fleet Size</label>
                  <div className="select-wrapper">
                    <select 
                      value={formData.fleetSize} 
                      onChange={(e) => handleInputChange('fleetSize', e.target.value)}
                    >
                      <option value="">Select Fleet Size</option>
                      <option value="<1000">&lt; 1,000</option>
                      <option value="1000-10000">1,000 - 10,000</option>
                      <option value=">10000">&gt; 10,000</option>
                    </select>
                    <ChevronDown className="select-icon" size={16} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Device Types</label>
                  <input 
                    type="text" 
                    placeholder="Solar Inverters, industrial sensors...." 
                    value={formData.deviceTypes}
                    onChange={(e) => handleInputChange('deviceTypes', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Connectivity Method</label>
                  <div className="select-wrapper">
                    <select 
                      value={formData.connectivityMethod} 
                      onChange={(e) => handleInputChange('connectivityMethod', e.target.value)}
                    >
                      <option value="">Select Method</option>
                      <option value="cellular">Cellular</option>
                      <option value="wifi">Wi-Fi</option>
                      <option value="ethernet">Ethernet</option>
                    </select>
                    <ChevronDown className="select-icon" size={16} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Current Monitoring Solution</label>
                  <div className="select-wrapper">
                    <select 
                      value={formData.monitoringSolution} 
                      onChange={(e) => handleInputChange('monitoringSolution', e.target.value)}
                    >
                      <option value="">Select Solution</option>
                      <option value="in_house">In-house built</option>
                      <option value="third_party">Third-party platform</option>
                      <option value="none">None</option>
                    </select>
                    <ChevronDown className="select-icon" size={16} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="step-pane">
              <h3 className="section-title">Use Case & Goals & Technical Details</h3>

              <div className={`checkbox-section ${errors.businessChallenges ? 'has-error' : ''}`}>
                <div className="checkbox-header">
                  <label className="group-label">Primary Business Challenge (select up to 3) <span className="req">*</span></label>
                  <span className="selection-count">{formData.businessChallenges.length}/3 Selected</span>
                </div>
                <div className="checkbox-grid three-col">
                  {[
                    "Reduce unplanned downtime",
                    "Meet uptime SLAs",
                    "Reduce warranty claims",
                    "Lower field service costs",
                    "Improve customer satisfaction",
                    "Enable predictive maintenance",
                    "Eliminate expert bottlenecks",
                    "Scale operations efficiently"
                  ].map((item) => (
                    <label key={item} className="custom-checkbox">
                      <input 
                        type="checkbox"
                        checked={formData.businessChallenges.includes(item)}
                        onChange={() => handleCheckboxChange('businessChallenges', item, 3)}
                      />
                      <span className="checkmark"></span>
                      <span className="checkbox-text">{item}</span>
                    </label>
                  ))}
                </div>
                {errors.businessChallenges && <span className="error-text"><AlertCircle size={12} /> {errors.businessChallenges}</span>}
              </div>

              <div className={`form-group full-width ${errors.timeline ? 'has-error' : ''}`}>
                <label>Expected Timeline <span className="req">*</span></label>
                <div className="select-wrapper">
                  <select 
                    value={formData.timeline} 
                    onChange={(e) => handleInputChange('timeline', e.target.value)}
                  >
                    <option value="">Select Timeline</option>
                    <option value="immediate">Immediately</option>
                    <option value="1-3-months">1 - 3 Months</option>
                    <option value="3-6-months">3 - 6 Months</option>
                  </select>
                  <ChevronDown className="select-icon" size={16} />
                </div>
                {errors.timeline && <span className="error-text"><AlertCircle size={12} /> {errors.timeline}</span>}
              </div>

              <div className="form-group full-width">
                <label>What success looks like for you</label>
                <textarea 
                  rows="3"
                  placeholder="Reduce Truck Rolls by 40%, predict Failures 2 weeks in Advance..."
                  value={formData.successMetrics}
                  onChange={(e) => handleInputChange('successMetrics', e.target.value)}
                />
              </div>

              <div className="checkbox-section">
                <label className="group-label">Current Cloud Infrastructure</label>
                <div className="checkbox-grid three-col">
                  {[
                    "AWS",
                    "On-premise servers",
                    "Microsoft Azure",
                    "Hybrid cloud",
                    "Google Cloud Platform",
                    "No infrastructure yet"
                  ].map((item) => (
                    <label key={item} className="custom-checkbox">
                      <input 
                        type="checkbox"
                        checked={formData.cloudInfrastructure.includes(item)}
                        onChange={() => handleCheckboxChange('cloudInfrastructure', item)}
                      />
                      <span className="checkmark"></span>
                      <span className="checkbox-text">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="checkbox-section">
                <label className="group-label">Data Sovereignty Requirements?</label>
                <div className="checkbox-grid single-col">
                  {[
                    "No specific requirements",
                    "Must remain in specific region",
                    "On-premise deployment required",
                    "Not sure yet"
                  ].map((item) => (
                    <label key={item} className="custom-checkbox">
                      <input 
                        type="checkbox"
                        checked={formData.dataSovereignty.includes(item)}
                        onChange={() => handleCheckboxChange('dataSovereignty', item)}
                      />
                      <span className="checkmark"></span>
                      <span className="checkbox-text">{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div className="step-pane">
              <h3 className="section-title">Contact Information & Other Details</h3>

              <div className="form-grid">
                <div className={`form-group ${errors.primaryContactName ? 'has-error' : ''}`}>
                  <label>Primary Contact Name <span className="req">*</span></label>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    value={formData.primaryContactName}
                    onChange={(e) => handleInputChange('primaryContactName', e.target.value)}
                  />
                  {errors.primaryContactName && <span className="error-text"><AlertCircle size={12} /> {errors.primaryContactName}</span>}
                </div>

                <div className="form-group">
                  <label>Job Title</label>
                  <input 
                    type="text" 
                    placeholder="Your Title" 
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  />
                </div>

                <div className={`form-group ${errors.emailAddress ? 'has-error' : ''}`}>
                  <label>Email Address <span className="req">*</span></label>
                  <input 
                    type="email" 
                    placeholder="example@gmail.com" 
                    value={formData.emailAddress}
                    onChange={(e) => handleInputChange('emailAddress', e.target.value)}
                  />
                  {errors.emailAddress && <span className="error-text"><AlertCircle size={12} /> {errors.emailAddress}</span>}
                </div>

                <div className={`form-group ${errors.phoneNumber ? 'has-error' : ''}`}>
                  <label>Phone Number <span className="req">*</span></label>
                  <input 
                    type="text" 
                    placeholder="07X - X XXX XXX" 
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                  />
                  {errors.phoneNumber && <span className="error-text"><AlertCircle size={12} /> {errors.phoneNumber}</span>}
                </div>
              </div>

              <div className="form-group full-width">
                <label>Country/Region</label>
                <input 
                  type="text" 
                  placeholder="Enter Country" 
                  value={formData.countryRegion}
                  onChange={(e) => handleInputChange('countryRegion', e.target.value)}
                />
              </div>

              <div className="checkbox-section">
                <label className="group-label">Preferred Integration Model</label>
                <div className="checkbox-grid single-col">
                  {[
                    "White-label (our branding)",
                    "Co-branded solution",
                    "DevicePulse branded with our support"
                  ].map((item) => (
                    <label key={item} className="custom-checkbox">
                      <input 
                        type="radio"
                        name="integrationModel"
                        checked={formData.integrationModel === item}
                        onChange={() => handleInputChange('integrationModel', item)}
                      />
                      <span className="checkmark radio-mark"></span>
                      <span className="checkbox-text">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group full-width">
                <label>How did you hear about us?</label>
                <div className="select-wrapper">
                  <select 
                    value={formData.howDidYouHear} 
                    onChange={(e) => handleInputChange('howDidYouHear', e.target.value)}
                  >
                    <option value="">Select an option</option>
                    <option value="search">Search Engine</option>
                    <option value="referral">Referral</option>
                    <option value="social">Social Media</option>
                  </select>
                  <ChevronDown className="select-icon" size={16} />
                </div>
              </div>

              <div className="form-group full-width">
                <label>Questions or Special Requirements</label>
                <textarea 
                  rows="3"
                  placeholder="Any additional Information you'd like to share..."
                  value={formData.specialRequirements}
                  onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
                />
              </div>

              <div className="form-group full-width">
                <label>Attach Technical Documentation</label>
                <div className="file-upload-box">
                  <div className="upload-icon-wrapper">
                    <FileText size={24} className="file-icon" />
                    <div className="upload-badge">
                      <Upload size={10} color="#ffffff" />
                    </div>
                  </div>
                  <p className="upload-text">
                    {formData.attachedFile 
                      ? `Selected: ${formData.attachedFile.name}` 
                      : <>Drag & Drop file here or <label htmlFor="file-input" className="choose-file-btn">Choose file</label></>
                    }
                  </p>
                  <input 
                    id="file-input" 
                    type="file" 
                    style={{ display: 'none' }} 
                    onChange={(e) => handleInputChange('attachedFile', e.target.files[0])}
                  />
                </div>
                <div className="file-hint">
                  <span>Supported formats : PDF, DOCX, PPT</span>
                  <span>Maximum size : 10MB</span>
                </div>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="form-actions">
            {currentStep < 3 ? (
              <button type="button" className="btn-primary" onClick={nextStep}>
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button type="submit" className="btn-primary">
                Submit Application <Check size={16} />
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
};

export default PartnerRegistrationForm;