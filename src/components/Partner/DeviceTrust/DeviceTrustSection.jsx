import React from 'react';
import { Activity, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import './DeviceTrustSection.css';

export default function DeviceTrustSection() {
  const cardsData = [
    {
      number: "01",
      title: "Is My Device Working?",
      brand: "DevicePulse.AI",
      subtext: "Fleet health & operations",
      colorClass: "blue",
      IconComponent: Activity,
      list: [
        "AI finds the exact root cause — not just which device broke",
        "Spots problems early, before your customers notice",
        "Our team monitors your fleet 24/7 — no night shift for you",
        "Cuts support tickets by 50–70%"
      ],
      badge: "Up to 95% root-cause accuracy"
    },
    {
      number: "02",
      title: "Is My Device Who It Says It Is?",
      brand: "Device Authority · KeyScaler",
      subtext: "Device identity & certificates",
      colorClass: "dark-blue",
      IconComponent: Lock,
      list: [
        "Every device gets a verified digital identity — automatically",
        "Certificates renew themselves so devices never silently stop working",
        "Meets EU CRA and US Executive Order 14028 requirements",
        "SBOM-driven supply-chain identity assurance"
      ],
      badge: "11M+ authentications · 49 countries"
    },
    {
      number: "03",
      title: "Can I Prove It To A Regulator?",
      brand: "Both partners together",
      subtext: "Compliance & audit evidence",
      colorClass: "green",
      IconComponent: ShieldCheck,
      list: [
        "Every alert, fix and certificate update is automatically logged",
        "Ready-to-export reports for EU CRA, NIS2, DORA, ISO 27001",
        "One complete audit trail — not pieces spread across three tools",
        "Penalties for non-compliance reach €15M or 2.5% of global turnover"
      ],
      badge: "CRA reporting live 11 Sep 2026"
    }
  ];

  return (
    <section className="device-trust-container">
      {/* Top Header Section */}
      <div className="device-trust-header">
        <div className="pill-badge">
          <span className="dot"></span>
          <span>WHY THIS PARTNERSHIP MATTERS</span>
        </div>
        <h2>Complete Device Trust, Health, And Compliance In One Platform</h2>
        <p>
          Managing connected devices requires more than monitoring device health.<br className="desktop-br" />
          Every connected device raises three critical questions:
        </p>
      </div>

      {/* Grid of Cards */}
      <div className="device-trust-grid">
        {cardsData.map((card, index) => {
          const CardIcon = card.IconComponent;
          return (
            <div key={index} className="trust-card">
              <div className="card-top-row">
                <span className="card-number">{card.number}</span>
                <div className={`card-icon ${card.colorClass}`}>
                  <CardIcon size={20} strokeWidth={2.2} />
                </div>
              </div>

              <h3 className="card-title">{card.title}</h3>

              <div className="card-brand-info">
                <div className={`brand-name ${card.colorClass}`}>{card.brand}</div>
                <div className="brand-subtext">{card.subtext}</div>
              </div>

              <ul className="card-checklist">
                {card.list.map((item, idx) => (
                  <li key={idx}>
                    <div className={`check-icon ${card.colorClass}`}>
                      <CheckCircle2 size={16} strokeWidth={2} />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={`card-footer-badge ${card.colorClass}`}>
                {card.badge}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}