"Use client";
import Link from "next/link";
import React from "react";
import "./ctabanner.css";

const DevicePulseCTA = () => {
  return (
    <section className="pulse-cta" aria-labelledby="cta-title">
      <div className="pulse-cta__wrapper">
        
        {/* Visual Graphics Background/Section*/}
        <div className="pulse-cta__visual" aria-hidden="true">
          <div className="pulse-cta__grid"></div>
          <div className="pulse-cta__card pulse-cta__card--back"></div>
          <div className="pulse-cta__card pulse-cta__card--front"></div>
        </div>

        {/* Text and Interactive Content Container */}
        <div className="pulse-cta__content">
          <div className="pulse-cta__badge" role="status">
            <span className="pulse-cta__badge-indicator"></span>
            <span className="pulse-cta__badge-text">READY TO GET STARTED?</span>
          </div>

          <h2 id="cta-title" className="pulse-cta__title">
            Modern Problems Require Modern Solutions...
          </h2>
          
          <p className="pulse-cta__description">
                Request your demo today and discover how{" "}
                <strong style={{ fontWeight: 600 }}>DevicePulse.AI</strong>{" "}
                helps your business manage devices smarter and faster.
                </p>

          <Link href="/Book-demo" className="pulse-cta__btn">
          Request A Demo
        </Link>
        </div>

      </div>
    </section>
  );
};

export default DevicePulseCTA;