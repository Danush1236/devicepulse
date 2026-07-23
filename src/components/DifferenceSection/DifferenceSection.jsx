"use client";
import "./DifferenceSection.css";
import {ShieldAlert,Check,X,Bot,} from "lucide-react";

const DifferenceSection = () => {
  return (
    <section className="difference-section">
      <div className="difference-container">

        <div className="difference-badge">
          <span className="badge-dot"></span>
          THE DIFFERENCE
        </div>

        <h2>
          See the Difference <span>DevicePulse.AI</span> Makes
        </h2>

        <p className="difference-subtitle">
          From manual monitoring to smart control. Let's see how{" "}
          <strong style={{ fontWeight: 600 }}>DevicePulse.AI</strong>{" "}
          helps.
        </p>

        <div className="comparison-wrapper">
          <div className="comparison-card traditional">
            <div className="card-title red">
            <ShieldAlert size={20} strokeWidth={2.2} />
            <span>Traditional Approach</span>
            </div>

            <ul className="traditional-list">
                <li>
                    <X className="list-icon negative" />
                    <span>Searching for device status manually</span>
                </li>

                <li>
                    <X className="list-icon negative" />
                    <span>Problems discovered too late</span>
                </li>

                <li>
                    <X className="list-icon negative" />
                    <span>Multiple disconnected tools</span>
                </li>

                <li>
                    <X className="list-icon negative" />
                    <span>Manual reports</span>
                </li>

                <li>
                    <X className="list-icon negative" />
                    <span>Hours spent investigating</span>
                </li>
                </ul>

          </div>

          <div className="comparison-card devicepulse">
            <div className="card-title blue">
            <Bot size={20} strokeWidth={2.2} />
            <span>DevicePulse.AI</span>
            </div>

            <ul className="positive">
            <li>
                <Check className="list-icon" />
                <span>See every device in real time</span>
            </li>

            <li>
                <Check className="list-icon" />
                <span>Instant alerts before issues grow</span>
            </li>

            <li>
                <Check className="list-icon" />
                <span>One unified dashboard</span>
            </li>

            <li>
                <Check className="list-icon" />
                <span>Automatic reports and insights</span>
            </li>

            <li>
                <Check className="list-icon" />
                <span>Faster decisions with complete visibility</span>
            </li>
            </ul>

          </div>

        </div>

      </div>
    </section>
  );
};

export default DifferenceSection;