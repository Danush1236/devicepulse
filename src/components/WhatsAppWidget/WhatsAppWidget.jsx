"use client";
import React from "react";
import "./WhatsAppWidget.css";

const WhatsAppWidget = () => {
  // Country code + number without spaces, '+', or dashes
  const phoneNumber = "94750395802";
  const message = encodeURIComponent("Hi there! I’d like to get started with DevicePulse.AI. Can you help me understand how it can improve my operations?");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-floating-container"
      aria-label="Chat on WhatsApp"
    >
      {/* Animated Text Bubble */}
      <div className="wa-text-bubble">
        Ready to get started? Let’s chat
      </div>

      {/* WhatsApp Circular Button with Pulse Effect */}
      <div className="wa-icon-button">
        <img src="/images/Home/whatsapp new.png" alt="WhatsApp" />
      </div>
    </a>
  );
};

export default WhatsAppWidget;