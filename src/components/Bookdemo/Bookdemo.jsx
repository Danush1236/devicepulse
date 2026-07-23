"use client";

import "./Bookdemo.css";
import React, { useState, useCallback, useMemo, useEffect } from "react";
// Import Lucide icons
import { 
  User, 
  Mail, 
  Phone, 
  Globe2, 
  Building2, 
  MessageSquareText,
  AlertCircle,
  ExternalLink,
  CheckCircle2
} from "lucide-react";

const trustedLogos = [
  { name: "AWS", src: "/images/Home/aws.png" },
  { name: "Azure", src: "/images/Home/azure.png" },
  { name: "Google Cloud", src: "/images/Home/googlecloud.png" },
  { name: "Kubernetes", src: "/images/Home/kubernetes.png" },
  { name: "Databricks", src: "/images/Home/databricks.png" },
  { name: "Snowflake", src: "/images/Home/snowflake.png" },
];

export default function DemoBookingForm() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    company: "",
    interest: "",
    agree: false,
  });

  // Track field-specific error messages
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  // Simulate asset/API fetch on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // 1. Memoized validation logic
  const validateField = useCallback((name, value) => {
    let errorMsg = "";

    switch (name) {
      case "email":
        if (!value) {
          errorMsg = "Email address is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          errorMsg = "Please enter a valid email address";
        }
        break;

      case "phone":
        if (value && !/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/.test(value)) {
          errorMsg = "Please enter a valid phone number format";
        }
        break;

      case "firstName":
      case "lastName":
        if (!value.trim()) {
          errorMsg = "This field cannot be empty";
        }
        break;

      case "country":
        if (!value) {
          errorMsg = "Please select your country";
        }
        break;

      case "company":
        if (!value.trim()) {
          errorMsg = "Company name is required";
        }
        break;

      case "agree":
        if (!value) {
          errorMsg = "You must agree to the terms to proceed";
        }
        break;

      default:
        break;
    }

    setErrors((prev) => (prev[name] === errorMsg ? prev : { ...prev, [name]: errorMsg }));
    return errorMsg;
  }, []);

  // 2. Change handler
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setForm((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    setSubmitStatus((prev) => (prev.message ? { type: "", message: "" } : prev));
    
    validateField(name, fieldValue);
  }, [validateField]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: "", message: "" });

    // Validate all fields
    const formErrors = {};
    Object.keys(form).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) {
        formErrors[key] = error;
      }
    });

    if (Object.keys(formErrors).length > 0) {
      setSubmitStatus({ 
        type: "error", 
        message: "Please correct the errors in the form before submitting." 
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Step A: Send user data to your API or CRM endpoint here if needed
      console.log("Form submitted successfully:", form);
      
      // Step B: Build Google Calendar URL with pre-filled Name and Email parameters
      const scheduleId = "YOUR_UNIQUE_SCHEDULE_ID";
      const fullName = `${form.firstName} ${form.lastName}`.trim();
      
      const calendarUrl = `https://calendar.google.com/calendar/appointments/schedules/${scheduleId}?cn=${encodeURIComponent(fullName)}&em=${encodeURIComponent(form.email)}`;

      // Step C: Open Google Calendar scheduling page in a NEW TAB
      window.open(calendarUrl, "_blank", "noopener,noreferrer");

      // Step D: Show success message in current window
      setSubmitStatus({ 
        type: "success", 
        message: "Your details have been saved! The Google Calendar scheduler has opened in a new tab for you to pick a time." 
      });

    } catch (apiError) {
      setSubmitStatus({ 
        type: "error", 
        message: "A network issue occurred. Please check your connection and try again." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Memoized logo row
  const logoElements = useMemo(() => {
    return trustedLogos.map((logo) => (
      <img
        key={logo.name}
        className="dpf-logo-item"
        src={logo.src}
        alt={logo.name}
        loading="lazy"
        decoding="async"
        width="120" 
        height="40"
      />
    ));
  }, []);

  // SKELETON LOADING STATE
  if (isLoading) {
    return (
      <div className="dpf-wrapper">
        <div className="dpf-grid">

          {/* LEFT SIDE SKELETON */}
          <div className="dpf-left">
            <div className="dpf-mockup">
              <div className="dpf-skeleton dpf-skeleton-mockup"></div>
            </div>

            <div className="dpf-trusted" style={{ marginTop: '24px' }}>
              <div className="dpf-skeleton dpf-skeleton-title" style={{ width: '85%' }}></div>
              <div className="dpf-logo-row" style={{ marginTop: '16px' }}>
                {[...Array(6)].map((_, idx) => (
                  <div key={idx} className="dpf-skeleton dpf-skeleton-logo"></div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE SKELETON FORM */}
          <div className="dpf-right">
            <div className="dpf-skeleton dpf-skeleton-title" style={{ width: '90%', height: '36px' }}></div>
            <div className="dpf-skeleton dpf-skeleton-text"></div>
            <div className="dpf-skeleton dpf-skeleton-text short" style={{ marginBottom: '24px' }}></div>

            <div className="dpf-card">
              <div className="dpf-skeleton dpf-skeleton-title" style={{ width: '40%', height: '24px', marginBottom: '16px' }}></div>

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <div className="dpf-skeleton dpf-skeleton-label"></div>
                  <div className="dpf-skeleton dpf-skeleton-input"></div>
                </div>
                <div className="dpf-field">
                  <div className="dpf-skeleton dpf-skeleton-label"></div>
                  <div className="dpf-skeleton dpf-skeleton-input"></div>
                </div>
              </div>

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <div className="dpf-skeleton dpf-skeleton-label"></div>
                  <div className="dpf-skeleton dpf-skeleton-input"></div>
                </div>
                <div className="dpf-field">
                  <div className="dpf-skeleton dpf-skeleton-label"></div>
                  <div className="dpf-skeleton dpf-skeleton-input"></div>
                </div>
              </div>

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <div className="dpf-skeleton dpf-skeleton-label"></div>
                  <div className="dpf-skeleton dpf-skeleton-input"></div>
                </div>
                <div className="dpf-field">
                  <div className="dpf-skeleton dpf-skeleton-label"></div>
                  <div className="dpf-skeleton dpf-skeleton-input"></div>
                </div>
              </div>

              <div className="dpf-full-field">
                <div className="dpf-skeleton dpf-skeleton-label" style={{ width: '60%' }}></div>
                <div className="dpf-skeleton dpf-skeleton-textarea"></div>
              </div>

              <div className="dpf-checkbox-column" style={{ marginTop: '16px' }}>
                <div className="dpf-checkbox-row" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="dpf-skeleton dpf-skeleton-checkbox"></div>
                  <div className="dpf-skeleton dpf-skeleton-text" style={{ width: '85%', marginBottom: 0 }}></div>
                </div>
              </div>

              <div className="dpf-actions" style={{ marginTop: '24px', textAlign: 'right' }}>
                <div className="dpf-skeleton dpf-skeleton-button"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // STANDARD CONTENT RENDER
  return (
    <div className="dpf-wrapper">
      <div className="dpf-grid">

        {/* LEFT SIDE */}
        <div className="dpf-left">
          <div className="dpf-mockup">
            <img
              className="dpf-mockup-img"
              src="/images/Bookdemo/demo.svg"
              alt="DevicePulse.AI dashboard on tablet"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width="600"
              height="400"
            />
          </div>

          <div className="dpf-trusted">
            <h3 className="dpf-trusted-title">
              Trusted and Loved by our <span>Partners & Platforms</span>
            </h3>

            <div className="dpf-logo-row">
              {logoElements}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="dpf-right">
          <h1 className="dpf-heading">
            Book Your Personalized <span className="dpf-brand">DevicePulse.AI</span> Demo
          </h1>

          <p className="dpf-subheading">
            Discover how DevicePulse.AI helps organizations monitor, manage,
            and optimize their IoT fleet from a single intelligent platform.
          </p>

          <form className="dpf-card" onSubmit={handleSubmit} noValidate>
            <h2 className="dpf-card-title">Company Information</h2>
            <hr className="dpf-divider" />

            {/* Global Alert Notification Banner */}
            {submitStatus.message && (
              <div className={`dpf-alert dpf-alert-${submitStatus.type}`}>
                {submitStatus.type === "success" ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            {/* NAME */}
            <div className="dpf-field-row">
              <div className="dpf-field">
                <label htmlFor="dpf-firstName" className="dpf-label">First Name</label>
                <div className={`dpf-input-wrapper ${errors.firstName ? "dpf-input-error-state" : ""}`}>
                  <User className="dpf-input-icon" size={18} />
                  <input
                    id="dpf-firstName"
                    name="firstName"
                    autoComplete="given-name"
                    className="dpf-input dpf-has-icon"
                    type="text"
                    placeholder="Enter Your First Name"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                {errors.firstName && <span className="dpf-error-text">{errors.firstName}</span>}
              </div>

              <div className="dpf-field">
                <label htmlFor="dpf-lastName" className="dpf-label">Last Name</label>
                <div className={`dpf-input-wrapper ${errors.lastName ? "dpf-input-error-state" : ""}`}>
                  <User className="dpf-input-icon" size={18} />
                  <input
                    id="dpf-lastName"
                    name="lastName"
                    autoComplete="family-name"
                    className="dpf-input dpf-has-icon"
                    type="text"
                    placeholder="Enter Your Last Name"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
                {errors.lastName && <span className="dpf-error-text">{errors.lastName}</span>}
              </div>
            </div>

            {/* EMAIL PHONE */}
            <div className="dpf-field-row">
              <div className="dpf-field">
                <label htmlFor="dpf-email" className="dpf-label">Email Address</label>
                <div className={`dpf-input-wrapper ${errors.email ? "dpf-input-error-state" : ""}`}>
                  <Mail className="dpf-input-icon" size={18} />
                  <input
                    id="dpf-email"
                    name="email"
                    autoComplete="email"
                    className="dpf-input dpf-has-icon"
                    type="email"
                    placeholder="Enter Your Email Address"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                {errors.email && <span className="dpf-error-text">{errors.email}</span>}
              </div>

              <div className="dpf-field">
                <label htmlFor="dpf-phone" className="dpf-label">Phone Number</label>
                <div className={`dpf-input-wrapper ${errors.phone ? "dpf-input-error-state" : ""}`}>
                  <Phone className="dpf-input-icon" size={18} />
                  <input
                    id="dpf-phone"
                    name="phone"
                    autoComplete="tel"
                    className="dpf-input dpf-has-icon"
                    type="tel"
                    placeholder="Enter Your Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                {errors.phone && <span className="dpf-error-text">{errors.phone}</span>}
              </div>
            </div>

            {/* COUNTRY COMPANY */}
            <div className="dpf-field-row">
              <div className="dpf-field">
                <label htmlFor="dpf-country" className="dpf-label">Country</label>
                <div className={`dpf-input-wrapper ${errors.country ? "dpf-input-error-state" : ""}`}>
                  <Globe2 className="dpf-input-icon" size={18} />
                  <select
                    id="dpf-country"
                    name="country"
                    autoComplete="country"
                    className="dpf-select dpf-has-icon"
                    value={form.country}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Your Country</option>
                    <option value="LK">Sri Lanka</option>
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="IN">India</option>
                    <option value="AU">Australia</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                {errors.country && <span className="dpf-error-text">{errors.country}</span>}
              </div>

              <div className="dpf-field">
                <label htmlFor="dpf-company" className="dpf-label">Company Name</label>
                <div className={`dpf-input-wrapper ${errors.company ? "dpf-input-error-state" : ""}`}>
                  <Building2 className="dpf-input-icon" size={18} />
                  <input
                    id="dpf-company"
                    name="company"
                    autoComplete="organization"
                    className="dpf-input dpf-has-icon"
                    type="text"
                    placeholder="Enter Your Company Name"
                    value={form.company}
                    onChange={handleChange}
                    required
                  />
                </div>
                {errors.company && <span className="dpf-error-text">{errors.company}</span>}
              </div>
            </div>

            {/* MESSAGE */}
            <div className="dpf-full-field">
              <label htmlFor="dpf-interest" className="dpf-label">
                What information are you interested in?
              </label>
              <div className="dpf-input-wrapper dpf-textarea-wrapper">
                <MessageSquareText className="dpf-input-icon dpf-textarea-icon" size={18} />
                <textarea
                  id="dpf-interest"
                  name="interest"
                  className="dpf-textarea dpf-has-icon"
                  placeholder="Any additional context, specific requirements, or questions?"
                  value={form.interest}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* CHECKBOX */}
            <div className="dpf-checkbox-column">
              <div className="dpf-checkbox-row">
                <input
                  id="dpf-agree"
                  name="agree"
                  type="checkbox"
                  className="dpf-checkbox"
                  checked={form.agree}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="dpf-agree" className="dpf-checkbox-label">
                  I confirm that I have the authority to proceed with
                  integration and agree to collaborate on product feedback
                  and share anonymized success metrics.
                </label>
              </div>
              {errors.agree && <span className="dpf-error-text choice-error">{errors.agree}</span>}
            </div>

            {/* BUTTON */}
            <div className="dpf-actions">
              <button type="submit" className="dpf-btn" disabled={isSubmitting}>
                {isSubmitting ? "Opening Scheduler..." : "Continue to Schedule"}
                <ExternalLink size={16} style={{ marginLeft: "8px", inlineSize: "auto" }} />
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}