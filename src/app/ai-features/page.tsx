"use client";

import React from "react";
import PublicLayout from "@/components/public/PublicLayout";
import {
  ArrowRight,
  BookOpen,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
  Settings,
  Eye,
  Heart,
  Moon,
  Sun,
  ShieldCheck,
  Cpu,
  Globe,
  Users,
} from "lucide-react";

const aiFeatures = [
  {
    id: "lesson-planner",
    module: "AI Lesson Planner",
    title: "AI Lesson Planner for Custom Curriculum",
    description: "Teachers can generate, organize and improve lesson plans based on subject, grade level and student needs.",
    points: [
      "Weekly Timetable Drafts: Instantly generates full syllabus schedules with subjects, lesson steps, and quizzes.",
      "Accommodation Integration: Recommends visual spacing, high-contrast layouts, or tactile guides automatically.",
      "Custom Materials Drafts: Creates customized homework guidelines and resources in a single click.",
    ],
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "chatbot",
    module: "School AI Chatbot",
    title: "Continuous Assistance with School AI Chatbot",
    description: "A smart assistant that answers questions about the school, attendance, fees, teachers, events, announcements and general school information.",
    points: [
      "24/7 Guardian Assistance: Bypasses cold paperwork delays by giving rapid schedules and tuition balance guidelines.",
      "Staff Support Tools: Automates routine parent updates, freeing admins to handle complex operations.",
      "Data Synchronization: Pulls local events, calendar changes, and direct announcements securely in real time.",
    ],
    icon: MessageSquare,
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "performance-prediction",
    module: "Performance Prediction",
    title: "Proactive Performance Forecasts & Outcomes",
    description: "Predicts possible academic outcomes using grades, attendance and learning progress.",
    points: [
      "Machine Learning Paths: Forecasts student progress intervals 6 weeks out based on current submissions.",
      "Strategic Analytics: Identifies conceptual blocks, submission trends, and classroom quiz metrics.",
      "Proactive Support Plans: Enables educators to prepare tailored review workshops before tests.",
    ],
    icon: TrendingUp,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "early-warning",
    module: "Early Warning System",
    title: "Predictive Early Warning Indicators",
    description: "Detects at-risk students early using attendance, behavior, grades and progress patterns.",
    points: [
      "Surgical Risk Flagging: Tracks subtle changes in homework latency, disengagement signs, or check-in delays.",
      "Multi-Signal Correlation: Consolidated views linking attendance patterns with test completion speeds.",
      "Safe Notification Setup: Sends positive suggestions privately to educators without labeling students.",
    ],
    icon: AlertTriangle,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "recommendations",
    module: "Automated Recommendations",
    title: "Tailored Automated Recommendations",
    description: "Suggests helpful actions for teachers and school admins based on student data.",
    points: [
      "Adaptive UI Profiles: Recommends dyslexia typography, high-contrast layouts, or spacer values for student dashboards.",
      "Targeted Remedial Steps: Recommends strategic guides based on quiz strengths and conceptual gaps.",
      "Resource Optimizer: Highlights staffing changes or scheduling tweaks to match classroom priorities.",
    ],
    icon: Settings,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "learning-pattern",
    module: "Learning Pattern Analysis",
    title: "Comprehensive Learning Pattern Analysis",
    description: "Helps identify learning habits, strengths, weaknesses and repeated academic patterns.",
    points: [
      "Focus Interval Analysis: Measures study consistency, active research intervals, and core task completion speeds.",
      "Diagnostics Audit: Spotlights core curriculum friction points, allowing teachers to modify slides.",
      "Privacy-Centered Auditing: Securely calculates behavioral trends without tracking personal credentials.",
    ],
    icon: Eye,
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "behavior-insights",
    module: "Behavior Insights",
    title: "Wellness & Positive Behavior Insights",
    description: "Connects behavior notes with academic and attendance data to support better decisions.",
    points: [
      "Holistic Wellness Mapping: Combines counselor logs and check-in times to highlight positive wellness ratings.",
      "Dynamic Trend Tracking: Flags potential stress spikes by linking behavior logs with submission latency.",
      "Strategic Collaboration: Prepares direct dashboard summaries to support parent-teacher council alignments.",
    ],
    icon: Heart,
    image: "https://images.unsplash.com/photo-1496317899792-9d7dbcd928a1?auto=format&fit=crop&w=800&q=80",
  },
];

export default function AIFeaturesPage() {
  return (
    <PublicLayout>
      <main className="features-page">

      {/* Hero Section */}
      <section className="hero container">
        <div className="hero-copy reveal">
          <span className="eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
            <Cpu size={14} /> Intelligent School Support
          </span>
          <h1>
            AI Features That{" "}
            <span>Support Every Student.</span>
          </h1>
          <p>
            Smart tools that help schools plan lessons, answer questions, predict
            performance and support students before problems grow.
          </p>

          <div className="hero-buttons">
            <a className="primary-btn" href="#lesson-planner">
              Explore AI Features <ArrowRight size={17} />
            </a>
            <a className="secondary-btn" href="#chatbot">
              Try AI Chatbot
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <img
            src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1200&q=80"
            alt="AI-powered school support dashboard on a laptop in a learning environment"
          />

          <div className="floating-card top">
            <BookOpen size={18} style={{ color: "var(--brand-primary)" }} />
            <div>
              <strong>AI Lesson Planner</strong>
              <span>Grade 4 Science drafted</span>
            </div>
          </div>

          <div className="floating-card middle">
            <MessageSquare size={18} style={{ color: "var(--brand-sky)" }} />
            <div>
              <strong>School AI Chatbot</strong>
              <span>Tuition question answered</span>
            </div>
          </div>

          <div className="floating-card bottom">
            <AlertTriangle size={18} style={{ color: "#F4A340" }} />
            <div>
              <strong>Early Warning System</strong>
              <span>Reading latency flagged</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature chips navigation */}
      <section className="feature-chips container reveal">
        {aiFeatures.map((feature) => (
          <a href={`#${feature.id}`} key={feature.id}>
            {feature.module}
          </a>
        ))}
      </section>

      {/* AI Features list section */}
      <section className="features-list container">
        {aiFeatures.map((feature, index) => {
          const Icon = feature.icon;
          const reverse = index % 2 !== 0;

          return (
            <article
              id={feature.id}
              className={`feature-section reveal ${reverse ? "reverse" : ""}`}
              key={feature.id}
            >
              <div className="feature-image">
                <img src={feature.image} alt={feature.title} />
                <div className="mini-ui-card">
                  <Icon size={20} style={{ color: "var(--brand-primary)" }} />
                  <div>
                    <strong>{feature.title}</strong>
                    <span>{feature.module}</span>
                  </div>
                </div>
              </div>

              <div className="feature-content">
                <span className="eyebrow">{feature.module}</span>
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>

                <ul>
                  {feature.points.map((point) => (
                    <li key={point}>
                      <ShieldCheck size={18} style={{ color: "var(--brand-green)" }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      <section className="final-cta container reveal">
        <div>
          <span className="eyebrow">Ready to deploy educational intelligence?</span>
          <h2>Connect admins, educators and families with proactive support.</h2>
          <p>
            Experience a smart, fully compliant platform crafted for modern institutional growth.
          </p>
        </div>
        <a className="primary-btn" href="/#trial">
          Start Free Trial <ArrowRight size={17} />
        </a>
      </section>

      </main>
    </PublicLayout>
  );
}
