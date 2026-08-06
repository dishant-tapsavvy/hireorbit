import React from "react";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Trophy,
} from "lucide-react";

import "./Placement.css";
import { placementData } from "./placementData";

export default function Placement() {
  const {
    companies,
    features,
    floatingCards,
    stats,
    studentImage,
  } = placementData;

  return (
    <section className="placement-section">

      <div className="placement-bg-circle circle-1"></div>
      <div className="placement-bg-circle circle-2"></div>

      <div className="placement-container">

        {/* ================= Header ================= */}

        <div className="placement-header">

          <span className="placement-badge">

            <Sparkles size={16} />

            100% Placement Assistance

          </span>

          <h2>

            We Don't Just Train,

            <br />

            <span>We Build Careers.</span>

          </h2>

          <p>

            Learn from industry experts, work on real-time
            projects, crack interviews confidently, and get
            complete placement support until you are hired.

          </p>

        </div>

        {/* ================= Main Grid ================= */}

        <div className="placement-grid">

          {/* ================= Left ================= */}

          <div className="placement-left">

            <div className="placement-card">

              <h3>

                Everything You Need To Get Hired

              </h3>

              <div className="feature-list">

                {features.map((feature, index) => (

                  <div
                    className="feature-item"
                    key={index}
                  >

                    <CheckCircle2
                      size={20}
                      className="feature-icon"
                    />

                    <span>{feature}</span>

                  </div>

                ))}

              </div>

              <div className="placement-buttons">

                <a
                  href="/contact"
                  className="primary-btn-placement"
                >

                  Contact Placement Team

                  <ArrowRight size={18} />

                </a>

                <a
                  href="/courses"
                  className="secondary-btn-placement"
                >

                  Explore Courses

                </a>

              </div>

            </div>

          </div>

          {/* ================= Center ================= */}

          <div className="placement-center">

            <div className="student-wrapper">

              <div className="student-glow"></div>

              <img
                src={studentImage}
                alt="HireOrbit Student"
                className="student-image"
              />

              {floatingCards.map((card, index) => (

                <div
                  key={index}
                  className={`floating-card floating-${index + 1}`}
                >

                  <div className="floating-icon">

                    {index === 0 && <GraduationCap size={18} />}

                    {index === 1 && <BadgeCheck size={18} />}

                    {index === 2 && <BriefcaseBusiness size={18} />}

                    {index === 3 && <Trophy size={18} />}

                  </div>

                  <div>

                    <strong>

                      {card.title}

                    </strong>

                    <small>

                      {card.subtitle}

                    </small>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* ================= Right ================= */}

          <div className="placement-right">

            <div className="company-card-box">

              <div className="company-title">

                <Building2 size={24} />

                <h3>

                  Top Hiring Companies

                </h3>

              </div>

              <div className="company-grid">

                {companies.map((company, index) => (

                  <a
                    key={index}
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="company-card"
                  >

                    <img
                      src={company.logo}
                      alt={company.name}
                    />

                    <span>

                      {company.name}

                    </span>

                  </a>

                ))}              </div>
            </div>
          </div>

        </div>

        {/* ================= Statistics ================= */}

        <div className="placement-stats">

          {stats.map((item, index) => (

            <div
              className="stat-card"
              key={index}
            >

              <h2>

                {item.number}

              </h2>

              <p>

                {item.label}

              </p>

            </div>

          ))}

        </div>

        {/* ================= Bottom CTA ================= */}

        <div className="placement-bottom">

          <div>

            <h2>

              Ready To Start Your IT Career?

            </h2>

            <p>

              Join HireOrbit Institute today and get
              industry-focused training with complete
              placement assistance.

            </p>

          </div>

          <div className="placement-bottom-buttons">

            <a
              href="/contact"
              className="primary-btn-placement"
            >

              Enroll Now

              <ArrowRight size={18} />

            </a>

            <a
              href="/courses"
              className="secondary-btn-placement"
            >

              View Courses

            </a>

          </div>

        </div>

      </div>

    </section>

  );
}