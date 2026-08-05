"use client";

import React, { useState, useCallback, useMemo, useEffect } from "react";
import Image from "next/image";
import { 
  User, 
  Mail, 
  Phone, 
  Globe2, 
  Building2, 
  AlertCircle,
  ExternalLink,
  CheckCircle2,
  MapPin,
  Users,
  DollarSign,
  Monitor,
  Cpu,
  Settings
} from "lucide-react";
import "./Bookdemo.css";

const TRUSTED_LOGOS = [
  { name: "AWS", src: "/images/Home/aws.png" },
  { name: "Azure", src: "/images/Home/azure.png" },
  { name: "Google Cloud", src: "/images/Home/googlecloud.png" },
  { name: "Kubernetes", src: "/images/Home/kubernetes.png" },
  { name: "Databricks", src: "/images/Home/databricks.png" },
  { name: "Snowflake", src: "/images/Home/snowflake.png" },
];

export default function DemoBookingForm() {
  // --- LOADING STATES ---
  const [isLoading, setIsLoading] = useState(true);
  const [isImageLoading, setIsImageLoading] = useState(true);

  // --- FORM STATES ---
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    companyWebsite: "",
    headquartersAddress: "",
    numberOfEmployees: "",
    annualRevenueCurrency: "USD",
    annualRevenueAmount: "",
    numberOfLocations: "",
    devicesToManage: "",
    deviceTypes: "",
    additionalRequirements: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  // Simulate initial data/page load for the Skeleton
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const validateSingleField = useCallback((name, value) => {
    switch (name) {
      case "firstName":
        if (!value.trim()) return "First name is required";
        return "";
      case "lastName":
        if (!value.trim()) return "Last name is required";
        return "";
      case "email":
        if (!value) return "Work email address is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address";
        return "";
      case "company":
        if (!value.trim()) return "Company name is required";
        return "";
      case "numberOfEmployees":
        if (!value) return "Please select your company size";
        return "";
      case "devicesToManage":
        if (!value) return "Please select the fleet size";
        return "";
      case "agree":
        if (!value) return "You must confirm to proceed";
        return "";
      case "phone":
        if (value && !/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/.test(value)) {
          return "Enter a valid phone number";
        }
        return "";
      case "companyWebsite":
        if (value && !/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i.test(value)) {
          return "Enter a valid web URL";
        }
        return "";
      case "annualRevenueAmount":
        if (value && (isNaN(value) || Number(value) < 0)) {
          return "Enter a valid positive amount";
        }
        return "";
      case "numberOfLocations":
        if (value && (isNaN(value) || Number(value) < 1)) {
          return "Enter a valid number of locations";
        }
        return "";
      default:
        return "";
    }
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setForm((prev) => ({ ...prev, [name]: fieldValue }));

    if (submitStatus.message) {
      setSubmitStatus({ type: "", message: "" });
    }

    setTouched((prevTouched) => {
      if (prevTouched[name]) {
        const errorMsg = validateSingleField(name, fieldValue);
        setErrors((prevErrors) => ({ ...prevErrors, [name]: errorMsg }));
      }
      return prevTouched;
    });
  }, [submitStatus.message, validateSingleField]);

  const handleBlur = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateSingleField(name, fieldValue);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  }, [validateSingleField]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: "", message: "" });

    const allTouched = Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    const newErrors = {};
    Object.keys(form).forEach((key) => {
      const error = validateSingleField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitStatus({ 
        type: "error", 
        message: "Please fill out all required fields accurately." 
      });
      return;
    }

    const scheduleId = "YOUR_UNIQUE_SCHEDULE_ID";
    const fullName = `${form.firstName} ${form.lastName}`.trim();
    const calendarUrl = `https://calendar.google.com/calendar/appointments/schedules/${scheduleId}?cn=${encodeURIComponent(fullName)}&em=${encodeURIComponent(form.email)}`;
    
    const calendarWindow = window.open("about:blank", "_blank");
    setIsSubmitting(true);

    try {
      if (calendarWindow) {
        calendarWindow.location.href = calendarUrl;
      }
      setSubmitStatus({ 
        type: "success", 
        message: "Details saved! Redirecting to select a meeting slot..." 
      });
    } catch (apiError) {
      if (calendarWindow) calendarWindow.close();
      setSubmitStatus({ 
        type: "error", 
        message: "An error occurred while submitting. Please try again." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const logoElements = useMemo(() => {
    return TRUSTED_LOGOS.map((logo) => (
      <Image
        key={logo.name}
        className="dpf-logo-item"
        src={logo.src}
        alt={logo.name}
        width={120}
        height={40}
        style={{ objectFit: "contain" }}
      />
    ));
  }, []);

  // --- SKELETON RENDER ---
  if (isLoading) {
    return (
      <div className="dpf-wrapper">
        <div className="dpf-grid">
          <div className="dpf-left">
            <div className="dpf-skeleton dpf-skeleton-image" style={{ marginBottom: "48px" }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div className="dpf-skeleton dpf-skeleton-text" style={{ width: "60%", marginBottom: "28px" }} />
              <div className="dpf-logo-row" style={{ width: "100%", gap: "32px", justifyContent: "center" }}>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="dpf-skeleton" style={{ width: "70px", height: "40px", borderRadius: "8px" }} />
                ))}
              </div>
            </div>
          </div>
          <div className="dpf-right">
            <div className="dpf-skeleton dpf-skeleton-heading" />
            <div className="dpf-skeleton dpf-skeleton-text" style={{ marginBottom: "28px", height: "48px" }} />
            <div className="dpf-card">
              <div className="dpf-skeleton dpf-skeleton-text" style={{ width: "30%", height: "24px", marginBottom: "8px" }} />
              <div className="dpf-skeleton dpf-skeleton-text" style={{ width: "50%", marginBottom: "24px" }} />
              <div className="dpf-field-row">
                <div className="dpf-skeleton dpf-skeleton-input" />
                <div className="dpf-skeleton dpf-skeleton-input" />
              </div>
              <div className="dpf-field-row">
                <div className="dpf-skeleton dpf-skeleton-input" />
                <div className="dpf-skeleton dpf-skeleton-input" />
              </div>
              <div className="dpf-skeleton dpf-skeleton-input" style={{ marginBottom: "32px", height: "80px" }} />
              <div className="dpf-skeleton dpf-skeleton-input" style={{ height: "50px", borderRadius: "32px", marginTop: "24px" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- MAIN RENDER ---
  return (
    <div className="dpf-wrapper">
      <div className="dpf-grid">

        {/* LEFT SIDE */}
        <div className="dpf-left">
          <div className="dpf-mockup">
            {/* Image specific skeleton while Next.js loads the source */}
            {isImageLoading && (
              <div className="dpf-skeleton dpf-skeleton-image" style={{ position: "absolute", top: 0, left: 0 }} />
            )}
            <Image
              className="dpf-mockup-img"
              src="/images/Bookdemo/demo.svg"
              alt="DevicePulse.AI dashboard preview"
              
              width={600}
              height={400}
              sizes="(max-width: 1024px) 100vw, 50vw"
              onLoad={() => setIsImageLoading(false)}
              style={{ opacity: isImageLoading ? 0 : 1, transition: "opacity 0.3s ease" }}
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
            Tell us about your organization so we can tailor the live demonstration to your technical requirements and fleet scope.
          </p>

          <form className="dpf-card" onSubmit={handleSubmit} noValidate>

            {submitStatus.message && (
              <div className={`dpf-alert dpf-alert-${submitStatus.type}`} role="alert">
                {submitStatus.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                <span>{submitStatus.message}</span>
              </div>
            )}

            {/* CATEGORY 1: CONTACT INFORMATION */}
            <div className="dpf-section">
              <h2 className="dpf-section-title">1. Contact Information</h2>
              <p className="dpf-section-subtitle">Who should we send the confirmation and meeting invite to?</p>
              <hr className="dpf-divider" />

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <label htmlFor="dpf-firstName" className="dpf-label">First Name *</label>
                  <div className={`dpf-input-wrapper ${errors.firstName && touched.firstName ? "dpf-input-error-state" : ""}`}>
                    <User className="dpf-input-icon" size={18} />
                    <input
                      id="dpf-firstName"
                      name="firstName"
                      autoComplete="given-name"
                      className="dpf-input dpf-has-icon"
                      type="text"
                      placeholder="e.g. Sarah"
                      value={form.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                  </div>
                  {errors.firstName && touched.firstName && (
                    <span className="dpf-error-text">{errors.firstName}</span>
                  )}
                </div>

                <div className="dpf-field">
                  <label htmlFor="dpf-lastName" className="dpf-label">Last Name *</label>
                  <div className={`dpf-input-wrapper ${errors.lastName && touched.lastName ? "dpf-input-error-state" : ""}`}>
                    <User className="dpf-input-icon" size={18} />
                    <input
                      id="dpf-lastName"
                      name="lastName"
                      autoComplete="family-name"
                      className="dpf-input dpf-has-icon"
                      type="text"
                      placeholder="e.g. Connor"
                      value={form.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                  </div>
                  {errors.lastName && touched.lastName && (
                    <span className="dpf-error-text">{errors.lastName}</span>
                  )}
                </div>
              </div>

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <label htmlFor="dpf-email" className="dpf-label">Work Email Address *</label>
                  <div className={`dpf-input-wrapper ${errors.email && touched.email ? "dpf-input-error-state" : ""}`}>
                    <Mail className="dpf-input-icon" size={18} />
                    <input
                      id="dpf-email"
                      name="email"
                      autoComplete="email"
                      className="dpf-input dpf-has-icon"
                      type="email"
                      placeholder="sarah@company.com"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                  </div>
                  {errors.email && touched.email && (
                    <span className="dpf-error-text">{errors.email}</span>
                  )}
                </div>

                <div className="dpf-field">
                  <label htmlFor="dpf-phone" className="dpf-label">Phone Number</label>
                  <div className={`dpf-input-wrapper ${errors.phone && touched.phone ? "dpf-input-error-state" : ""}`}>
                    <Phone className="dpf-input-icon" size={18} />
                    <input
                      id="dpf-phone"
                      name="phone"
                      autoComplete="tel"
                      className="dpf-input dpf-has-icon"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                  {errors.phone && touched.phone && (
                    <span className="dpf-error-text">{errors.phone}</span>
                  )}
                </div>
              </div>
            </div>

            {/* CATEGORY 2: COMPANY DETAILS */}
            <div className="dpf-section">
              <h2 className="dpf-section-title">2. Company Details</h2>
              <p className="dpf-section-subtitle">Basic details about your organization</p>
              <hr className="dpf-divider" />

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <label htmlFor="dpf-company" className="dpf-label">Company Name *</label>
                  <div className={`dpf-input-wrapper ${errors.company && touched.company ? "dpf-input-error-state" : ""}`}>
                    <Building2 className="dpf-input-icon" size={18} />
                    <input
                      id="dpf-company"
                      name="company"
                      autoComplete="organization"
                      className="dpf-input dpf-has-icon"
                      type="text"
                      placeholder=" SenzMate Pvt Ltd"
                      value={form.company}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                  </div>
                  {errors.company && touched.company && (
                    <span className="dpf-error-text">{errors.company}</span>
                  )}
                </div>

                <div className="dpf-field">
                  <label htmlFor="dpf-companyWebsite" className="dpf-label">Company Website</label>
                  <div className={`dpf-input-wrapper ${errors.companyWebsite && touched.companyWebsite ? "dpf-input-error-state" : ""}`}>
                    <Globe2 className="dpf-input-icon" size={18} />
                    <input
                      id="dpf-companyWebsite"
                      name="companyWebsite"
                      className="dpf-input dpf-has-icon"
                      type="url"
                      placeholder="https://www.company.com"
                      value={form.companyWebsite}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                  {errors.companyWebsite && touched.companyWebsite && (
                    <span className="dpf-error-text">{errors.companyWebsite}</span>
                  )}
                </div>
              </div>

              <div className="dpf-full-field">
                <label htmlFor="dpf-headquartersAddress" className="dpf-label">Headquarters Address</label>
                <div className="dpf-input-wrapper">
                  <MapPin className="dpf-input-icon" size={18} />
                  <input
                    id="dpf-headquartersAddress"
                    name="headquartersAddress"
                    className="dpf-input dpf-has-icon"
                    type="text"
                    placeholder="Street Address, City, Country"
                    value={form.headquartersAddress}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* CATEGORY 3: SIZE OF COMPANY */}
            <div className="dpf-section">
              <h2 className="dpf-section-title">3. Size of Company</h2>
              <p className="dpf-section-subtitle">Helps us understand your organizational scale</p>
              <hr className="dpf-divider" />

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <label htmlFor="dpf-numberOfEmployees" className="dpf-label">Number of Employees *</label>
                  <div className={`dpf-input-wrapper ${errors.numberOfEmployees && touched.numberOfEmployees ? "dpf-input-error-state" : ""}`}>
                    <Users className="dpf-input-icon" size={18} />
                    <select
                      id="dpf-numberOfEmployees"
                      name="numberOfEmployees"
                      className="dpf-select dpf-has-icon"
                      value={form.numberOfEmployees}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    >
                      <option value="">Select Employee Range</option>
                      <option value="1-10">1 - 10 employees</option>
                      <option value="11-50">11 - 50 employees</option>
                      <option value="51-200">51 - 200 employees</option>
                      <option value="201-500">201 - 500 employees</option>
                      <option value="500+">500+ employees</option>
                    </select>
                  </div>
                  {errors.numberOfEmployees && touched.numberOfEmployees && (
                    <span className="dpf-error-text">{errors.numberOfEmployees}</span>
                  )}
                </div>

                <div className="dpf-field">
                  <label htmlFor="dpf-annualRevenueAmount" className="dpf-label">Annual Revenue</label>
                  <div className="dpf-currency-split">
                    <select
                      id="dpf-annualRevenueCurrency"
                      name="annualRevenueCurrency"
                      className="dpf-select dpf-currency-select"
                      value={form.annualRevenueCurrency}
                      onChange={handleChange}
                    >
                      <option value="USD">USD ($)</option>
                      <option value="LKR">LKR (Rs)</option>
                    </select>

                    <div className={`dpf-input-wrapper ${errors.annualRevenueAmount && touched.annualRevenueAmount ? "dpf-input-error-state" : ""}`}>
                      <DollarSign className="dpf-input-icon" size={18} />
                      <input
                        id="dpf-annualRevenueAmount"
                        name="annualRevenueAmount"
                        className="dpf-input dpf-has-icon"
                        type="number"
                        min="0"
                        placeholder="Enter amount"
                        value={form.annualRevenueAmount}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </div>
                  </div>
                  {errors.annualRevenueAmount && touched.annualRevenueAmount && (
                    <span className="dpf-error-text">{errors.annualRevenueAmount}</span>
                  )}
                </div>
              </div>

              <div className="dpf-full-field">
                <label htmlFor="dpf-numberOfLocations" className="dpf-label">Number of Locations / Sites</label>
                <div className={`dpf-input-wrapper ${errors.numberOfLocations && touched.numberOfLocations ? "dpf-input-error-state" : ""}`}>
                  <Building2 className="dpf-input-icon" size={18} />
                  <input
                    id="dpf-numberOfLocations"
                    name="numberOfLocations"
                    className="dpf-input dpf-has-icon"
                    type="number"
                    min="1"
                    placeholder="e.g. 5"
                    value={form.numberOfLocations}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>
                {errors.numberOfLocations && touched.numberOfLocations && (
                  <span className="dpf-error-text">{errors.numberOfLocations}</span>
                )}
              </div>
            </div>

            {/* CATEGORY 4: IMPLEMENTATION DETAILS */}
            <div className="dpf-section">
              <h2 className="dpf-section-title">4. Implementation Details</h2>
              <p className="dpf-section-subtitle">Technical requirements for your device fleet</p>
              <hr className="dpf-divider" />

              <div className="dpf-field-row">
                <div className="dpf-field">
                  <label htmlFor="dpf-devicesToManage" className="dpf-label">Devices to be Managed *</label>
                  <div className={`dpf-input-wrapper ${errors.devicesToManage && touched.devicesToManage ? "dpf-input-error-state" : ""}`}>
                    <Monitor className="dpf-input-icon" size={18} />
                    <select
                      id="dpf-devicesToManage"
                      name="devicesToManage"
                      className="dpf-select dpf-has-icon"
                      value={form.devicesToManage}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    >
                      <option value="">Select Fleet Size</option>
                      <option value="1-50">1 - 50 devices</option>
                      <option value="51-200">51 - 200 devices</option>
                      <option value="201-1000">201 - 1,000 devices</option>
                      <option value="1000+">1,000+ devices</option>
                    </select>
                  </div>
                  {errors.devicesToManage && touched.devicesToManage && (
                    <span className="dpf-error-text">{errors.devicesToManage}</span>
                  )}
                </div>

                <div className="dpf-field">
                  <label htmlFor="dpf-deviceTypes" className="dpf-label">Device Types</label>
                  <div className="dpf-input-wrapper">
                    <Cpu className="dpf-input-icon" size={18} />
                    <select
                      id="dpf-deviceTypes"
                      name="deviceTypes"
                      className="dpf-select dpf-has-icon"
                      value={form.deviceTypes}
                      onChange={handleChange}
                    >
                      <option value="">Select Primary Device Type</option>
                      <option value="Sensors">Sensors</option>
                      <option value="Smart Meters">Smart Meters</option>
                      <option value="Industrial Equipment">Industrial Equipment</option>
                      <option value="Security Devices">Security Devices</option>
                      <option value="Environmental Monitors">Environmental Monitors</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="dpf-full-field">
                <label htmlFor="dpf-additionalRequirements" className="dpf-label">Additional Requirements</label>
                <div className="dpf-input-wrapper dpf-textarea-wrapper">
                  <Settings className="dpf-input-icon dpf-textarea-icon" size={18} />
                  <textarea
                    id="dpf-additionalRequirements"
                    name="additionalRequirements"
                    className="dpf-textarea dpf-has-icon"
                    placeholder="Tell us about specific integrations, compliance needs, or custom workflows..."
                    value={form.additionalRequirements}
                    onChange={handleChange}
                  />
                </div>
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
                  onBlur={handleBlur}
                  required
                />
                <label htmlFor="dpf-agree" className="dpf-checkbox-label">
                  I confirm that I am authorized to share these technical details and agree to participate in a brief post-demo discussion regarding platform requirements. *
                </label>
              </div>
              {errors.agree && touched.agree && (
                <span className="dpf-error-text choice-error">{errors.agree}</span>
              )}
            </div>

            {/* ACTION & HELPER TEXT */}
            <div className="dpf-actions">
              <button type="submit" className="dpf-btn" disabled={isSubmitting}>
                {isSubmitting ? "Reserving Slot..." : "Schedule a Demo"}
                <ExternalLink size={16} style={{ marginLeft: "8px" }} />
              </button>
              <p className="dpf-helper-text">
                <strong>Next Step:</strong> You will pick a convenient date & time slot on our calendar right after submitting this form.
              </p>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}