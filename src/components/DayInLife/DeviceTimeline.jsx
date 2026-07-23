"use client";
import React, { useState, useEffect, useRef } from 'react';
import './DeviceTimeline.css';

// Performance-optimized Wrapper using Intersection Observer
const TimelineRow = ({ children }) => {
  const rowRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Optional: unobserve once visible to free up memory
          if (rowRef.current) observer.unobserve(rowRef.current);
        }
      },
      {
        threshold: 0.15, // Trigger when 15% of the card is visible
        rootMargin: "0px 0px -50px 0px" // Triggers slightly before completely entering the viewport
      }
    );

    if (rowRef.current) {
      observer.observe(rowRef.current);
    }

    return () => {
      if (rowRef.current) observer.unobserve(rowRef.current);
    };
  }, []);

  return (
    <div 
      ref={rowRef} 
      className={`timeline-row ${isVisible ? 'visible' : 'hidden'}`}
    >
      {children}
    </div>
  );
};

const DeviceTimeline = () => {
  const [showAll, setShowAll] = useState(false);

  const [timelineData, setTimelineData] = useState([
    {
      time: '08:30 AM',
      role: 'Maya - Monitoring Analyst',
      title: 'Starting the Day Blind',
      description: 'Maya begins every morning the same way - trying to understand what happened overnight. She checks emails, spreadsheets, dashboards, and messages from the previous shift. A few devices haven\'t checked in. Nothing seems critical... or so she hopes.',
      label: 'CURRENT REALITY',
      points: [
        'No single view of overnight device health',
        'Missing devices aren\'t immediately obvious',
        'Multiple systems must be checked manually',
        'Small issues can easily become major outages'
      ],
      activeTab: 'without',
      warning: "We don't know what's happening until someone finds it.",
      success: "Every device is monitored in real time. Overnight issues are automatically detected, prioritized, and displayed on a single dashboard before the team starts the day."
    },
    {
      time: '10:30 PM',
      role: 'Gihan - Operations Lead',
      title: 'The First Call Changes Everything',
      description: 'A customer reports devices that stopped working hours ago. The team scrambles to understand what happened. The outage didn\'t start with the customer call. That\'s just when they discovered it.',
      label: 'CURRENT REALITY',
      points: [
        'Customers detect issues first',
        'No early warning',
        'Manual investigation begins',
        'Every minute increases downtime'
      ],
      activeTab: 'without',
      warning: 'We only know there\'s a problem when the customer calls.',
      success: 'Real-time alerts notify the team as soon as abnormal behavior is detected, allowing issues to be resolved before customers are affected.'
    },
    {
      time: '01:00 PM',
      role: 'Tom - Reliability Engineer',
      title: 'Root-cause investigation',
      description: 'Tom begins searching for the root cause. Device logs, firmware history, network reports, and monitoring tools all hold pieces of the answer, but none of them are connected.',
      label: 'KEY TASKS',
      points: [
        'Multiple monitoring tools',
        'No single source of truth',
        'Slow root-cause analysis',
        'Slow root-cause analysis'
      ],
      activeTab: 'without',
      warning: 'Every clue is hidden in a different system.',
      success: 'DevicePulse.AI brings telemetry, logs, firmware history, and AI-powered insights together in one place, helping engineers identify the root cause within minutes.'
    },
    {
      time: '03:30 PM',
      role: 'Sofia - Field Engineer',
      title: 'Fixing Problems Without Visibility',
      description: 'Sofia travels to inspect devices without knowing exactly what\'s wrong. Every unnecessary visit wastes time, increases costs, and delays recovery for customers.',
      label: 'CURRENT REALITY',
      points: [
        'Limited diagnostic information',
        'Delayed recovery',
        'Unnecessary site visits',
        'Customers remain affected'
      ],
      activeTab: 'without',
      warning: 'fixing problems without knowing the real issue.',
      success: 'Remote diagnostics and AI recommendations identify the exact problem before dispatch, ensuring engineers arrive prepared with the right solution.'
    },
    {
      time: '06:00 PM',
      role: 'The Operations Team',
      title: 'The Day Finally Ends',
      description: 'The incident is finally resolved, but the day ends with scattered notes, unanswered questions, and no guarantee the same problem won\'t happen again tomorrow.',
      label: 'KEY TASKS',
      points: [
        'Knowledge stays with individuals',
        'Lessons aren\'t captured',
        'Repeated investigations',
        'Incidents continue to repeat'
      ],
      activeTab: 'without',
      warning: 'We solved today\'s issue, but tomorrow starts from zero.',
      success: 'Every incident is automatically recorded with timelines, root-cause insights, and recommended actions, enabling continuous improvement and preventing recurring problems.'
    }
  ]);

  const handleTabChange = (cardIndex, tabType) => {
    const updatedData = [...timelineData];
    updatedData[cardIndex].activeTab = tabType;
    setTimelineData(updatedData);
  };

  const visibleCards = showAll ? timelineData : timelineData.slice(0, 3);

  return (
    <div className="timeline-container">
      <header className="timeline-header">
        <div className="badge-container">
          <span className="badge">
            <span className="status-dot"></span>
            A DAY IN THE LIFE OF AN IOT OPERATIONS TEAM
          </span>
        </div>
        <h1>What Managing Connected Devices Looks Like Today</h1>
        <p>No dashboards. No alerts that matter. Just a fleet running quietly out of sight - until it isn't.</p>
      </header>

      <div className="timeline-wrapper">
        <div className="timeline-line"></div>
        
        <div className="cards-stack">
          {visibleCards.map((item, originalIndex) => (
            <TimelineRow key={originalIndex}>
              {/* Time Indicator Node */}
              <div className="time-node-container">
                <div className="time-badge">{item.time}</div>
                <div className="node-dot"></div>
              </div>

              {/* Card Container */}
              <div className="timeline-card">
                <span className="role-tag">{item.role}</span>
                <h2 className="card-title">{item.title}</h2>
                <p className="card-description">{item.description}</p>
                
                <span className="section-label">{item.label}</span>
                <ul className="points-list">
                  {item.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                {/* Desktop Dynamic View vs Mobile Staked Cards */}
                <div className="comparison-zone">
                  
                  {/* 1. Desktop Interactive Tabs Layout */}
                  <div className="desktop-tabs-container">
                    <div className="tab-header-row">
                      <button 
                        className={`tab-title ${item.activeTab === 'without' ? 'tab-active-without' : 'tab-inactive'}`}
                        onClick={() => handleTabChange(originalIndex, 'without')}
                      >
                        Without DevicePulse.AI
                      </button>
                      <button 
                        className={`tab-title ${item.activeTab === 'with' ? 'tab-active-with' : 'tab-inactive'}`}
                        onClick={() => handleTabChange(originalIndex, 'with')}
                      >
                        With DevicePulse.AI
                      </button>
                    </div>
                    
                    <div className="tab-content">
                      {item.activeTab === 'without' ? (
                        <div className="warning-box">
                          <svg className="warning-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                            <line x1="12" y1="9" x2="12" y2="13"/>
                            <line x1="12" y1="17" x2="12.01" y2="17"/>
                          </svg>
                          <span>{item.warning}</span>
                        </div>
                      ) : (
                        <div className="success-box">
                          <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                          <span>{item.success}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 2. Mobile Native Stacking Layout Cards */}
                  <div className="mobile-stack-container">
                    <div className="mobile-scenario-card status-without">
                      <div className="mobile-scenario-header">Without DevicePulse.AI</div>
                      <div className="warning-box">
                        <svg className="warning-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                          <line x1="12" y1="9" x2="12" y2="13"/>
                          <line x1="12" y1="17" x2="12.01" y2="17"/>
                        </svg>
                        <span>{item.warning}</span>
                      </div>
                    </div>

                    <div className="mobile-scenario-card status-with">
                      <div className="mobile-scenario-header">With DevicePulse.AI</div>
                      <div className="success-box">
                        <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>{item.success}</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </TimelineRow>
          ))}
        </div>
      </div>

      <div className="footer-actions">
        <button className="see-more-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'See Less' : 'See More'}
          <svg 
            className={`arrow-icon ${showAll ? 'rotate' : ''}`} 
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <p className="footer-pitch">
          <strong className="sound-familiar">Sound familiar?</strong> This is exactly why we built our platform.
        </p>
      </div>
    </div>
  );
};

export default DeviceTimeline;