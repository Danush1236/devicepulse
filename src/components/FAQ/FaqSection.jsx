"use client";
import React, { useState } from 'react';
import './FaqSection.css';

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default like the image

  const faqData = [
    {
      question: 'What is DevicePulse.AI?',
      answer: 'DevicePulse.AI is an AI-powered IoT device monitoring and diagnostics platform that enables real-time tracking, analysis, and management of connected devices.',
    },
    {
      question: 'How does DevicePulse.AI improve IoT device maintenance?',
      answer: 'It leverages predictive analytics and real-time telemetry to identify anomalies, scheduling maintenance before critical failures occur.',
    },
    {
      question: 'Can DevicePulse.AI detect issues before devices fail?',
      answer: 'Yes, our machine learning models analyze historical and incoming sensor data to flag potential failure points well in advance.',
    },
    {
      question: 'Does DevicePulse.AI integrate with existing IoT platforms?',
      answer: 'Absolutely. We support seamless integrations with AWS IoT, Azure IoT Hub, Google Cloud IoT, and custom MQTT architectures.',
    },
    {
      question: 'How does the AI Navigator help with troubleshooting?',
      answer: 'The AI Navigator provides contextual root-cause analysis and step-by-step guidance to field technicians during diagnostic routines.',
    },
    {
      question: 'Can DevicePulse.AI be used during manufacturing and testing?',
      answer: 'Yes, it can profile baseline metrics during the automated hardware testing phases to catch hardware defects before shipment.',
    },
    {
      question: 'Can DevicePulse.AI run on-premise?',
      answer: 'We provide flexible deployment models including hybrid and fully isolated on-premise environments for enterprise compliance.',
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-container">
      {/* Top Tag */}
      <div className="faq-tag">
        <span className="tag-dot"></span>
        <span className="tag-text">FAQ</span>
      </div>

      {/* Header */}
      <h2 className="faq-heading">Frequently Asked Questions</h2>
      <p className="faq-subtext">
       Have questions about DevicePulse.AI? Find clear answers about features, capabilities, and device operations.
      </p>

      {/* Accordion Wrapper */}
      <div className="faq-accordion">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`faq-item ${isOpen ? 'active' : ''}`}
              onClick={() => toggleAccordion(index)}
            >
              <div className="faq-header-row">
                <h3 className="faq-question">{item.question}</h3>
                <div className="faq-icon-wrapper">
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="faq-arrow-icon"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
              <div className={`faq-answer-pane ${isOpen ? 'show' : ''}`}>
                <p className="faq-answer">{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer link */}
      <p className="faq-footer-text">
        Didn't find your answer? <a href="/Contact-Us" className="faq-link">Contact Us</a>
      </p>
    </section>
  );
};

export default FaqSection;