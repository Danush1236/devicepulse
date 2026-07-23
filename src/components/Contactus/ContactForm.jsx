"use client";
import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Building2, 
  Cpu 
} from 'lucide-react';
import './ContactForm.css';

const ContactForm = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Form state management
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    country: '',
    companyName: '',
    message: '',
    agreed: false
  });

  const [errors, setErrors] = useState({});

  // Simulate loading duration (e.g. fetching API / loading assets)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 seconds delay
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    let formErrors = {};
    if (!formData.firstName.trim()) formErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) formErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      formErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = "Please enter a valid email address";
    }
    if (!formData.phoneNumber.trim()) formErrors.phoneNumber = "Phone number is required";
    if (!formData.country) formErrors.country = "Please select your country";
    if (!formData.companyName.trim()) formErrors.companyName = "Company name is required";
    if (!formData.agreed) formErrors.agreed = "You must accept the terms to proceed";

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form successfully submitted backend data:", formData);
    }
  };

  // SKELETON RENDER STATE
  if (isLoading) {
    return (
      <div className="contact-wrapper">
        <div className="contact-container">
          
          {/* Left Side Skeleton */}
          <div className="contact-left">
            <div className="robot-image-container">
              <div className="skeleton skeleton-image"></div>
            </div>
            
            <div className="trust-section">
              <div className="skeleton skeleton-title" style={{ width: '80%' }}></div>
              <div className="logos-grid">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="logo-item">
                    <div className="skeleton skeleton-logo"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side Skeleton */}
          <div className="contact-right">
            <div className="form-header">
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-text"></div>
              <div className="skeleton skeleton-text short"></div>
            </div>
            
            <div className="form-card">
              <div className="form-row">
                <div className="form-group">
                  <div className="skeleton skeleton-label"></div>
                  <div className="skeleton skeleton-input"></div>
                </div>
                <div className="form-group">
                  <div className="skeleton skeleton-label"></div>
                  <div className="skeleton skeleton-input"></div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <div className="skeleton skeleton-label"></div>
                  <div className="skeleton skeleton-input"></div>
                </div>
                <div className="form-group">
                  <div className="skeleton skeleton-label"></div>
                  <div className="skeleton skeleton-input"></div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <div className="skeleton skeleton-label"></div>
                  <div className="skeleton skeleton-input"></div>
                </div>
                <div className="form-group">
                  <div className="skeleton skeleton-label"></div>
                  <div className="skeleton skeleton-input"></div>
                </div>
              </div>

              <div className="form-group full-width">
                <div className="skeleton skeleton-label"></div>
                <div className="skeleton skeleton-textarea"></div>
              </div>

              <div className="form-footer" style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div className="skeleton skeleton-checkbox"></div>
                  <div className="skeleton skeleton-text" style={{ width: '300px', marginBottom: 0 }}></div>
                </div>
                <div className="submit-container">
                  <div className="skeleton skeleton-button"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // REGULAR CONTENT RENDER
  return (
    <div className="contact-wrapper">
      <div className="contact-container">
        
        {/* Left Side: Images & Logos */}
        <div className="contact-left">
          <div className="robot-image-container">
            <img src="images/Contactus/Robo.jpg" alt="DevicePulse IoT Robot" className="robot-img" />
          </div>
          
          <div className="trust-section">
            <h3>Trusted and Loved by our <span>Customers</span></h3>
            <div className="logos-grid">
              <div className="logo-item"><img src="images/Home/aws.png" alt="AWS" /></div>
              <div className="logo-item"><img src="images/Home/azure.png" alt="Azure" /></div>
              <div className="logo-item"><img src="images/Home/googlecloud.png" alt="Google Cloud" /></div>
              <div className="logo-item"><img src="images/Home/kubernetes.png" alt="Kubernetes" /></div>
              <div className="logo-item"><img src="images/Home/databricks.png" alt="Databricks" /></div>
              <div className="logo-item"><img src="images/Home/snowflake.png" alt="Snowflake" /></div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="contact-right">
          <div className="form-header">
            <h2>
              Let's Connect With{" "}
              <span style={{ color: "#2A7CED" }}>
                Our IoT Experts
              </span>
            </h2>
            <p>
              Have questions about DevicePulse.AI, your IoT operations, or how to improve device visibility? 
              Our team is here to help you find the right solution for your connected ecosystem.
            </p>
          </div>
          
          <div className="form-card">
            <form onSubmit={handleSubmit} noValidate>
              
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <div className={`input-with-icon ${errors.firstName ? 'error-border' : ''}`}>
                    <User className="input-icon" size={18} />
                    <input 
                      type="text" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Enter Your First Name" 
                    />
                  </div>
                  {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>
                
                <div className="form-group">
                  <label>Last Name</label>
                  <div className={`input-with-icon ${errors.lastName ? 'error-border' : ''}`}>
                    <User className="input-icon" size={18} />
                    <input 
                      type="text" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Enter Your Last Name" 
                    />
                  </div>
                  {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email-Address</label>
                  <div className={`input-with-icon ${errors.email ? 'error-border' : ''}`}>
                    <Mail className="input-icon" size={18} />
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter Your Email Address" 
                    />
                  </div>
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                
                <div className="form-group">
                  <label>Phone Number</label>
                  <div className={`input-with-icon ${errors.phoneNumber ? 'error-border' : ''}`}>
                    <Phone className="input-icon" size={18} />
                    <input 
                      type="tel" 
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="Enter Your Phone Number" 
                    />
                  </div>
                  {errors.phoneNumber && <span className="error-message">{errors.phoneNumber}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Country</label>
                  <div className={`input-with-icon ${errors.country ? 'error-border' : ''}`}>
                    <Globe className="input-icon" size={18} />
                    <select 
                      name="country" 
                      value={formData.country} 
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select Your Country</option>
                      <option value="us">United States</option>
                      <option value="uk">United Kingdom</option>
                      <option value="sl">Sri Lanka</option>
                    </select>
                  </div>
                  {errors.country && <span className="error-message">{errors.country}</span>}
                </div>
                
                <div className="form-group">
                  <label>Company Name</label>
                  <div className={`input-with-icon ${errors.companyName ? 'error-border' : ''}`}>
                    <Building2 className="input-icon" size={18} />
                    <input 
                      type="text" 
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Enter Your Company Name" 
                    />
                  </div>
                  {errors.companyName && <span className="error-message">{errors.companyName}</span>}
                </div>
              </div>

              <div className="form-group full-width">
                <label>How Can We Help You?</label>
                <div className="input-with-icon textarea-icon-wrapper">
                  <Cpu className="input-icon textarea-icon" size={18} />
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any additional context, specific requirements, or questions?"
                  ></textarea>
                </div>
              </div>

              <div className="form-footer">
                <div>
                  <label className="checkbox-container">
                    <input 
                      type="checkbox" 
                      name="agreed"
                      checked={formData.agreed}
                      onChange={handleChange}
                    />
                    <span className="checkbox-text">
                      I confirm that I have the authority to proceed with integration and agree to collaborate 
                      on product feedback and share anonymized success metrics.
                    </span>
                  </label>
                  {errors.agreed && <span className="error-message block-error">{errors.agreed}</span>}
                </div>
                
                <div className="submit-container">
                  <button type="submit" className="submit-btn">Submit</button>
                </div>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactForm;
