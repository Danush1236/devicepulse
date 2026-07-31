import React from 'react';
import { 
  HeartPulse, 
  Factory, 
  ShoppingCart, 
  Landmark, 
  Plug, 
  Bus 
} from 'lucide-react';
import './IndustriesSection.css';

const industriesData = [
  {
    id: 'healthcare',
    icon: HeartPulse,
    title: 'Healthcare',
    description: 'Medical device fleets, infusion pumps, patient monitors',
    iconBg: '#FEE2E2',
    iconColor: '#EF4444',
  },
  {
    id: 'manufacturing',
    icon: Factory,
    title: 'Manufacturing',
    description: 'Assembly lines, predictive maintenance, OT/IT convergence',
    iconBg: '#FEF3C7',
    iconColor: '#D97706',
  },
  {
    id: 'retail',
    icon: ShoppingCart,
    title: 'Retail',
    description: 'POS terminals, kiosks, smart shelf and RFID',
    iconBg: '#F3E8FF',
    iconColor: '#8B5CF6',
  },
  {
    id: 'smart-buildings',
    icon: Landmark,
    title: 'Smart Buildings',
    description: 'HVAC, access control, energy management',
    iconBg: '#E0F2FE',
    iconColor: '#0284C7',
  },
  {
    id: 'utilities',
    icon: Plug,
    title: 'Utilities',
    description: 'Smart meters, grid sensors, distribution automation',
    iconBg: '#D1FAE5',
    iconColor: '#10B981',
  },
  {
    id: 'transportation',
    icon: Bus,
    title: 'Transportation',
    description: 'Fleet telematics, passenger info, EV charging',
    iconBg: '#E0F2FE',
    iconColor: '#0284C7',
  },
];

const IndustriesSection = () => {
  return (
    <section className="industries-section">
      <div className="industries-container">
        {/* Header Content */}
        <div className="industries-header">
          <div className="badge">
            <span className="badge-dot"></span>
            <span className="badge-text">INDUSTRIES</span>
          </div>
          <h2 className="title">What No One Else In The Market Offers.</h2>
          <p className="subtitle">
            Scored against 14 capabilities across 6 mid-market alternatives. These are the six that matter most to a fleet operator facing a compliance deadline.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="industries-grid">
          {industriesData.map((item) => {
            const IconComponent = item.icon;
            return (
              <div className="industry-card" key={item.id}>
                <div 
                  className="icon-box" 
                  style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                >
                  <IconComponent size={24} strokeWidth={2} />
                </div>
                <div className="card-content">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-description">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;