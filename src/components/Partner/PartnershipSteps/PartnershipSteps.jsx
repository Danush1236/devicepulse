'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Fingerprint, Activity, Brain, FileText } from 'lucide-react';
import './PartnershipSteps.css';

const steps = [
  {
    step: 'STEP 01',
    title: 'Device connects to your environment.',
    icon: Cpu,
  },
  {
    step: 'STEP 2',
    title: 'Device Authority establishes a trusted device identity and manages certificates.',
    icon: Fingerprint,
  },
  {
    step: 'STEP 3',
    title: 'DevicePulse.AI continuously monitors fleet health.',
    icon: Activity,
  },
  {
    step: 'STEP 4',
    title: 'AI identifies device failures and root causes.',
    icon: Brain,
  },
  {
    step: 'STEP 5',
    title: 'Operational and identity evidence is recorded to support compliance and auditing.',
    icon: FileText,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function PartnershipSteps() {
  return (
    <section className="partnership-section">
      <div className="partnership-container">
        {/* Header Section */}
        <div className="partnership-header">
          <div className="partnership-badge">
            <span className="badge-dot" />
            <span className="badge-text">HOW THE PARTNERSHIP WORKS</span>
          </div>
          <h2 className="partnership-title">Two Platforms. One Trusted Device Lifecycle.</h2>
          <p className="partnership-subtitle">
            This isn't a feature gap. These are structural advantages that compound over time – in data, in operations, and in compliance evidence.
          </p>
        </div>

        {/* Timeline List Section */}
        <div className="timeline-wrapper">
          <div className="timeline-line" />
          
          <motion.div 
            className="timeline-items"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div key={index} className="timeline-item" variants={itemVariants}>
                  <div className="timeline-icon-container">
                    <div className="timeline-icon-circle">
                      <IconComponent size={22} strokeWidth={1.8} />
                    </div>
                  </div>
                  <div className="partnership-card">
                    <span className="card-step">{item.step}</span>
                    <p className="card-title">{item.title}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}