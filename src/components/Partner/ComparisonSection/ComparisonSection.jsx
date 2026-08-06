import React from 'react';
import { CheckCircle2, MinusCircle, XCircle } from 'lucide-react';
import './ComparisonSection.css';

const comparisonData = [
  {
    capability: "AI root-cause diagnosis (not just alerting)",
    ourValue: "Up to 95% accuracy",
    ourStatus: "check",
    competitorValue: "Partial / build-your-own on all 6 competitors",
    competitorStatus: "minus",
  },
  {
    capability: "Automated device identity & certificate lifecycle",
    ourValue: "KeyScaler — 11M+ auths, 49 countries",
    ourStatus: "check",
    competitorValue: "Not provided by any of the 6 competitors",
    competitorStatus: "cross",
  },
  {
    capability: "Unified health + identity evidence pack",
    ourValue: "CRA-notification reports + certificate logs",
    ourStatus: "check",
    competitorValue: "Not available from any competitor pairing",
    competitorStatus: "cross",
  },
  {
    capability: "24/7 managed fleet operations",
    ourValue: "Included — 99.95% SLA",
    ourStatus: "check",
    competitorValue: "All 6 competitors: software only, self-operated",
    competitorStatus: "cross",
  },
  {
    capability: "Mid-market price (10K–100K devices)",
    ourValue: "$80–150K ACV, transparent",
    ourStatus: "check",
    competitorValue: "Dev tools: per-device unpredictable. Enterprise: $500K+",
    competitorStatus: "minus",
  },
  {
    capability: "Regulatory compliance readiness (EU CRA, NIS2...)",
    ourValue: "Aligned workflows ahead of Sep 2026 deadline",
    ourStatus: "check",
    competitorValue: "Partial infra certs only — compliance is your job",
    competitorStatus: "minus",
  },
];

export default function ComparisonSection() {
  const renderIcon = (status) => {
    switch (status) {
      case 'check':
        return <CheckCircle2 className="icon icon-check" size={18} />;
      case 'minus':
        return <MinusCircle className="icon icon-minus" size={18} />;
      case 'cross':
        return <XCircle className="icon icon-cross" size={18} />;
      default:
        return null;
    }
  };

  return (
    <section className="comparison-section">
      <div className="comparison-container">
        
        {/* Header Section */}
        <div className="comparison-header">
          <div className="comparison-badge">
            <span className="badge-dot"></span>
            HOW WE COMPARE
          </div>
          <h2 className="comparison-title">
            Operators running 10's of thousands of Devices
          </h2>
          <p className="comparison-subtitle">
            Any sector where connected devices must perform, stay trusted, and comply with regulations — without building a 24/7 internal operations team.
          </p>
        </div>

        {/* Table Container */}
        <div className="comparison-table-wrapper">
          <div className="comparison-table">
            
            {/* Table Header */}
            <div className="table-row table-head">
              <div className="col col-capability">CAPABILITY</div>
              <div className="col col-primary">DEVICEPULSE.AI + DEVICE AUTHORITY</div>
              <div className="col col-competitors">ALL 6 COMPETITORS</div>
            </div>

            {/* Table Body */}
            {comparisonData.map((item, index) => (
              <div key={index} className="table-row">
                <div className="col col-capability">
                  <span>{item.capability}</span>
                </div>
                
                <div className="col col-primary">
                  <div className="cell-content">
                    {renderIcon(item.ourStatus)}
                    <span>{item.ourValue}</span>
                  </div>
                </div>

                <div className="col col-competitors">
                  <div className="cell-content">
                    {renderIcon(item.competitorStatus)}
                    <span>{item.competitorValue}</span>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}