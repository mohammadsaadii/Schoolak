"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import PublicLayout from "@/components/public/PublicLayout";
import AnimatedCounter from "@/components/public/AnimatedCounter";

import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  GraduationCap, 
  Calendar, 
  Bell, 
  ShieldCheck, 
  Heart, 
  Activity,
  ChevronRight
} from "lucide-react";

export default function Home() {
  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const smoothMouseX = useSpring(heroMouseX, springConfig);
  const smoothMouseY = useSpring(heroMouseY, springConfig);
  const dashboardX = useTransform(smoothMouseX, [-1, 1], [-10, 10]);
  const dashboardY = useTransform(smoothMouseY, [-1, 1], [-8, 8]);
  const layerOneX = useTransform(smoothMouseX, [-1, 1], [-18, 18]);
  const layerOneY = useTransform(smoothMouseY, [-1, 1], [-14, 14]);
  const layerTwoX = useTransform(smoothMouseX, [-1, 1], [12, -12]);
  const layerTwoY = useTransform(smoothMouseY, [-1, 1], [10, -10]);
  const heroRotateY = useTransform(smoothMouseX, [-1, 1], [-4, 4]);
  const heroRotateX = useTransform(smoothMouseY, [-1, 1], [4, -4]);

  const handleHeroVisualMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width;
    const relativeY = (event.clientY - bounds.top) / bounds.height;
    heroMouseX.set((relativeX - 0.5) * 2);
    heroMouseY.set((relativeY - 0.5) * 2);
  };

  const resetHeroVisualMove = () => {
    heroMouseX.set(0);
    heroMouseY.set(0);
  };

  return (
    <PublicLayout>
      <div className="gradient-bg-soft" style={{ minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
        {/* Subtle radial matrix texture underlay */}
        <div className="premium-grid-overlay" />

      {/* Hero Section */}
      <section className="hero" style={{ paddingTop: "11rem", paddingBottom: "8rem" }}>
        <div className="organic-glow glow-pulse-slow" style={{ top: "-10%", left: "-10%", opacity: 0.5 }} />
        <div className="container hero-grid">
          <div style={{ zIndex: 2 }}>
            {/* Tagline */}
            <div className="geometric-badge reveal-on-scroll reveal-fade-up">
              <Sparkles size={13} style={{ marginRight: "0.4rem" }} />
              Platform Orchestration
            </div>

            {/* Hero Headline */}
            <h1 className="hero-title reveal-on-scroll reveal-fade-up delay-100">
              Smart, Inclusive <br />
              <span className="gradient-text">School Orchestration</span>
            </h1>

            {/* Hero Subtitle */}
            <p className="hero-subtitle reveal-on-scroll reveal-fade-up delay-200">
              A highly curated digital ecosystem connecting students, parents, teachers, and leaders in perfect educational harmony. Engineered with clean, distraction-free typography to reduce cognitive load.
            </p>

            {/* Hero Buttons */}
            <div className="hero-buttons reveal-on-scroll reveal-fade-up delay-300">
              <a href="#trial" className="btn btn-primary">
                Start Free Trial
                <ArrowRight size={16} />
              </a>
              <a href="#demo" className="btn btn-secondary">
                <Play size={15} fill="currentColor" />
                Watch Demo
              </a>
            </div>
          </div>

          <motion.div
            className="hero-art-composition reveal-on-scroll reveal-scale delay-200"
            onMouseMove={handleHeroVisualMove}
            onMouseLeave={resetHeroVisualMove}
            style={{
              position: "relative",
              minHeight: "560px",
              perspective: "1400px",
              transformStyle: "preserve-3d",
            }}
          >
            <div
              className="organic-glow glow-pulse-slow"
              style={{
                width: "26rem",
                height: "26rem",
                top: "10%",
                right: "12%",
                opacity: 0.32,
                background:
                  "radial-gradient(circle, rgba(76, 184, 245, 0.22) 0%, rgba(247, 197, 72, 0.12) 45%, transparent 72%)",
              }}
            />

            <motion.div
              style={{
                x: dashboardX,
                y: dashboardY,
                rotateX: heroRotateX,
                rotateY: heroRotateY,
                position: "relative",
                zIndex: 4,
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 34, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                className="hero-image-shell"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="hero-image-card">
                  <img
                    src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80"
                    alt="Teacher guiding students in a bright classroom using collaborative learning materials"
                    className="hero-art-main"
                  />
                  <div className="hero-image-tint" />
                </div>
              </motion.div>
            </motion.div>

            {[
              {
                key: "progress",
                title: "Student progress",
                heading: "Aiden M.",
                detail: "Completed Visual Quiz (98%)",
                icon: <GraduationCap size={15} />,
                top: "9%",
                left: "-2%",
                x: layerOneX,
                y: layerOneY,
                delay: 0.32,
                accent: "rgba(76, 184, 245, 0.14)",
                iconColor: "#4CB8F5",
              },
              {
                key: "inclusivity",
                title: "Inclusivity Match",
                heading: "99.2% Positive Index",
                detail: "Support signals aligned",
                icon: <Heart size={15} />,
                bottom: "9%",
                right: "-1%",
                x: layerTwoX,
                y: layerTwoY,
                delay: 0.48,
                accent: "rgba(247, 197, 72, 0.18)",
                iconColor: "#F7C548",
              },
            ].map((card) => (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 26, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: card.delay }}
                className={`hero-floating-card hero-floating-card-${card.key}`}
                style={{
                  x: card.x,
                  y: card.y,
                  position: "absolute",
                  zIndex: 7,
                  top: card.top,
                  left: card.left,
                  right: card.right,
                  bottom: card.bottom,
                }}
              >
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 7.5 + card.delay * 2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ display: "flex", alignItems: "flex-start", gap: "0.8rem" }}
                >
                  <div
                    className="hero-floating-icon"
                    style={{
                      background: card.accent,
                      color: card.iconColor,
                    }}
                  >
                    {card.icon}
                  </div>
                  <div className="hero-floating-body">
                    <div className="hero-floating-label">
                      {card.title}
                    </div>
                    <div className="hero-floating-heading">
                      {card.key === "inclusivity" ? (
                        <>
                          <AnimatedCounter value={99.2} suffix="%" decimals={1} duration={1.15} useGrouping={false} /> Positive Index
                        </>
                      ) : (
                        card.heading
                      )}
                    </div>
                    <div className="hero-floating-detail">
                      {card.key === "progress" ? (
                        <>
                          Completed Visual Quiz (
                          <AnimatedCounter value={98} suffix="%" duration={1.05} useGrouping={false} />
                          )
                        </>
                      ) : (
                        card.detail
                      )}
                    </div>
                    {card.key === "progress" ? (
                      <div className="hero-floating-progress-track" aria-hidden="true">
                        <div className="hero-floating-progress-fill" />
                      </div>
                    ) : (
                      <div className="hero-floating-badge">Inclusive signal strong</div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Chapter 1: The Asymmetric Magazine Layout (Student Management & Teacher Tools) */}
      <section id="features" style={{ padding: "6rem 0", position: "relative" }}>
        <div className="container">
          <div className="section-header reveal-on-scroll reveal-fade-up">
            <div className="geometric-badge">Chapter One</div>
            <h2 className="section-title" style={{ fontSize: "3.25rem", letterSpacing: "-0.035em" }}>Student Management & Teacher Tools</h2>
            <p className="section-subtitle text-muted">
              Professional, highly structured interfaces for smart classroom administration and student development tracking.
            </p>
          </div>

          <div className="editorial-layout">
            <div className="editorial-text-col reveal-on-scroll reveal-fade-right">
              <div className="geometric-badge" style={{ background: "var(--primary-light)", color: "var(--primary)", borderColor: "var(--primary)" }}>Teacher Workspace</div>
              <h3 className="story-heading">Empowering Educators, Tracking Student Growth</h3>
              <p className="story-desc">
                Give teachers back their most valuable asset—time. Inside our robust Teacher Tools, educators can easily handle lesson plan management, schedule assignments, coordinate real-time grading, perform curriculum content upload, and manage classroom timetables. This syncs directly to the student portal for absolute clarity.
              </p>
              
              <ul className="fine-list">
                <li className="fine-list-item reveal-on-scroll reveal-fade-up delay-100">
                  <span className="fine-bullet">1</span>
                  <div>
                    <strong>Student Management:</strong> Curate digital learning paths, progress reports, accessibility configurations, and cognitive profiles.
                  </div>
                </li>
                <li className="fine-list-item reveal-on-scroll reveal-fade-up delay-200">
                  <span className="fine-bullet">2</span>
                  <div>
                    <strong>Teacher Tools:</strong> Centralized interface for advanced lesson planning, assignments distribution, micro-grading, and automated schedules.
                  </div>
                </li>
              </ul>

              <div style={{ marginTop: "2.5rem" }} className="reveal-on-scroll reveal-fade-up delay-300">
                <a href="#trial" className="btn btn-accent">
                  Explore Teacher Tools
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>

            {/* Asymmetrical Overlapping Image Collage */}
            <div className="editorial-image-col reveal-on-scroll reveal-fade-left delay-100">
              <div className="layered-composition">
                {/* Large main guidance photo wrapped in thick luxury frame */}
                <div className="premium-luxury-frame layered-image-back" style={{ width: "80%", height: "90%", border: "6px solid var(--background)" }}>
                  <img 
                    src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80" 
                    alt="Student using a laptop during guided classroom learning" 
                    style={{ height: "100%", objectFit: "cover" }}
                  />
                </div>
                {/* Layered guidance photo overlapping physically */}
                <div className="premium-luxury-frame layered-image-front" style={{ width: "55%", height: "70%", border: "6px solid var(--background)" }}>
                  <img 
                    src="https://images.unsplash.com/photo-1453733190371-0a9bedd82893?auto=format&fit=crop&w=600&q=80" 
                    alt="Teacher planning instruction with students nearby" 
                    style={{ height: "100%", objectFit: "cover" }}
                  />
                </div>
                {/* Layered active telemetry widget */}
                <div className="glassmorphism micro-ui-card float-y-slow" style={{ bottom: "2rem", left: "2rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>Aiden M.</span>
                    <span style={{ fontSize: "0.68rem", padding: "0.15rem 0.4rem", borderRadius: "6px", backgroundColor: "var(--primary-light)", color: "var(--primary)", fontWeight: 700 }}>Active Learner</span>
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>Assignment: Visual Geometry Plan</div>
                    <span style={{ fontSize: "0.68rem", padding: "0.15rem 0.4rem", borderRadius: "4px", backgroundColor: "var(--badge-bg)", color: "var(--badge-text)" }}>
                      Graded A- (<AnimatedCounter value={94} suffix="%" duration={1.05} useGrouping={false} />)
                    </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: Staggered Bento Dashboard (Operations, Financials & Mobile Access) */}
      <section className="spill-curve-container">
        <div className="container">
          <div className="section-header reveal-on-scroll reveal-fade-up">
            <div className="geometric-badge" style={{ background: "var(--accent-light)", color: "var(--accent)", borderColor: "var(--accent)" }}>Chapter Two</div>
            <h2 className="section-title" style={{ fontSize: "3.25rem", letterSpacing: "-0.035em" }}>School & Financial Management Cockpit</h2>
            <p className="section-subtitle">
              Administer your school ecosystem with absolute structural clarity. Staggered asymmetrical bento grids coordinate invoicing, role access, translation profiles, and mobile app channels.
            </p>
          </div>

          <div className="bento-grid-custom">
            {/* Bento Cell 1: Financial Management & Fee Tracking */}
            <div className="bento-cell tall reveal-on-scroll reveal-fade-up">
              <div>
                <div className="geometric-badge" style={{ marginBottom: "1rem" }}>Financials</div>
                <h4 style={{ fontSize: "1.75rem", marginBottom: "0.75rem", letterSpacing: "-0.025em" }}>Financial Management & Fee Tracking</h4>
                <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "2rem" }}>
                  Oversee tuition structures, coordinate student auto-billing pipelines, compile digital receipts, and track parents fee histories effortlessly.
                </p>
              </div>

              {/* Vertical CSS progress bars for Apple-like telemetry look */}
              <div className="insight-chart-placeholder" style={{ height: "140px", marginBottom: "1.5rem" }}>
                <div className="chart-bar" style={{ height: "45%" }} />
                <div className="chart-bar active" style={{ height: "75%" }} />
                <div className="chart-bar" style={{ height: "60%" }} />
                <div className="chart-bar active" style={{ height: "90%" }} />
                <div className="chart-bar" style={{ height: "50%" }} />
                <div className="chart-bar" style={{ height: "70%" }} />
                <div className="chart-bar active" style={{ height: "98%" }} />
              </div>

              <div style={{ borderTop: "1px solid var(--card-border)", paddingTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Fee Sync Index</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--accent)" }}>
                  <AnimatedCounter value={99.8} suffix="% Cleared" decimals={1} duration={1.2} useGrouping={false} />
                </span>
              </div>
            </div>

            {/* Bento Cell 2: School Management Dashboard */}
            <div className="bento-cell double-width reveal-on-scroll reveal-fade-up delay-100" style={{ gridColumn: "span 2", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "2rem" }}>
                <div style={{ maxWidth: "60%" }}>
                  <div className="geometric-badge" style={{ marginBottom: "1rem" }}>Administration</div>
                  <h4 style={{ fontSize: "1.85rem", marginBottom: "0.85rem", letterSpacing: "-0.02em" }}>Unified School Dashboard</h4>
                  <p style={{ fontSize: "0.95rem", color: "var(--text-muted)" }}>
                    Monitor enrollments, verify teacher schedules, adjust lesson allocations, and manage classroom metrics across an integrated institutional cockpit.
                  </p>
                </div>
                {/* Rotational compliance indicator */}
                <div style={{ position: "relative", width: "100px", height: "100px" }}>
                  <div className="rotating-seal">
                    System Active
                  </div>
                </div>
              </div>

              {/* Composition photo in grid */}
              <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "24px", overflow: "hidden", marginTop: "2rem" }}>
                <img 
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1000&q=80" 
                  alt="School administrators reviewing analytics and planning operations" 
                  style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }}
                />
                <div className="glassmorphism float-x-slow" style={{ position: "absolute", bottom: "1rem", left: "1rem", right: "1rem", padding: "1.25rem", borderRadius: "16px", border: "1px solid var(--card-border)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.82rem", fontWeight: 700 }}>Quarterly Enrollment Summary</span>
                    <span style={{ fontSize: "0.78rem", padding: "0.2rem 0.5rem", borderRadius: "6px", backgroundColor: "var(--primary-light)", color: "var(--primary)", fontWeight: 700 }}>
                      <AnimatedCounter value={452} suffix=" Students Enrolled" duration={1.15} />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Cell 3: Role-based Access Control */}
            <div className="bento-cell short reveal-on-scroll reveal-fade-up delay-200">
              <div>
                <div className="geometric-badge" style={{ marginBottom: "0.75rem" }}>Security</div>
                <h4 style={{ fontSize: "1.45rem", marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>Role-Based Access</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                  Strictly separate views and permissions for students, parents, teachers, and admins to protect institutional parameters.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", color: "var(--accent)" }}>
                <ShieldCheck size={18} />
                <span style={{ fontSize: "0.85rem", fontWeight: 700 }}>Secure Data Environment</span>
              </div>
            </div>

            {/* Bento Cell 4: Multi-language Support */}
            <div className="bento-cell short reveal-on-scroll reveal-fade-up delay-300">
              <div>
                <div className="geometric-badge" style={{ marginBottom: "0.75rem" }}>Inclusivity</div>
                <h4 style={{ fontSize: "1.45rem", marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>Multi-Language Support</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                  Instant, tap-translated newsletters, announcements, grade cards, and fee details to support diverse families.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                <span className="feature-tag">Spanish</span>
                <span className="feature-tag">French</span>
                <span className="feature-tag">Arabic</span>
              </div>
            </div>

            {/* Bento Cell 5: Mobile App Integration */}
            <div className="bento-cell short reveal-on-scroll reveal-fade-up delay-400">
              <div>
                <div className="geometric-badge" style={{ marginBottom: "0.75rem" }}>Native Apps</div>
                <h4 style={{ fontSize: "1.45rem", marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>Mobile App Support</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                  Instant push notifications, direct communications channels, and continuous schedule synchronizations.
                </p>
              </div>
              <div style={{ fontSize: "0.8rem", padding: "0.3rem 0.6rem", borderRadius: "6px", backgroundColor: "var(--badge-bg)", color: "var(--badge-text)", width: "max-content", fontWeight: 700 }}>
                iOS & Android Enabled
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Overlapping Magazine Narrative Layout (Connected Parent Portal) */}
      <section style={{ padding: "8rem 0", position: "relative" }}>
        <div className="container">
          <div className="section-header reveal-on-scroll reveal-fade-up">
            <div className="geometric-badge" style={{ backgroundColor: "rgba(244, 163, 64, 0.12)", color: "#F4A340", borderColor: "rgba(244, 163, 64, 0.28)" }}>Chapter Three</div>
            <h2 className="section-title" style={{ fontSize: "3.25rem", letterSpacing: "-0.035em" }}>Interactive Parent Portal</h2>
            <p className="section-subtitle">
              Keep families closely aligned with direct communications that go beyond cold administrative text. Real-time grades, instant attendance, messaging, notifications, and fee tracking are consolidated in one neat space.
            </p>
          </div>

          <div className="editorial-layout">
            {/* Asymmetrical parent-child photo collage */}
            <div className="editorial-image-col reveal-on-scroll reveal-fade-right">
              <div className="layered-composition">
                {/* Large cropped background photo */}
                <div className="premium-luxury-frame layered-image-back" style={{ width: "80%", height: "90%", border: "6px solid var(--background)" }}>
                  <img 
                    src="https://images.unsplash.com/photo-1516534775068-ba3e7458af70?auto=format&fit=crop&w=800&q=80" 
                    alt="Parent and child checking school updates together on a device" 
                    style={{ height: "100%", objectFit: "cover" }}
                  />
                </div>
                {/* Floating parent feed card overlapping physically */}
                <div className="glassmorphism layered-image-front float-y-slow" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem", height: "auto", border: "1px solid var(--card-border)", boxShadow: "0 35px 70px -15px rgba(52, 78, 65, 0.15)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", paddingBottom: "0.75rem", borderBottom: "1px solid var(--card-border)" }}>
                    <div className="float-icon" style={{ backgroundColor: "rgba(244, 163, 64, 0.16)", color: "#F4A340" }}>
                      <Bell size={15} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700 }}>Parent Portal Notification</span>
                      <span style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>Just now</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div style={{ fontSize: "0.8rem", lineHeight: 1.4, color: "var(--text-primary)" }}>
                      <strong>Ms. Clara:</strong> "Aiden completed his assignments with an A-! Attendance logged at 8:15 AM today."
                    </div>
                    <div style={{ display: "flex", gap: "0.35rem" }}>
                      <span style={{ fontSize: "0.68rem", padding: "0.15rem 0.4rem", borderRadius: "4px", backgroundColor: "var(--badge-bg)", color: "var(--badge-text)" }}>Grade Uploaded</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="editorial-text-col reveal-on-scroll reveal-fade-left delay-100">
              <div className="geometric-badge" style={{ backgroundColor: "rgba(244, 163, 64, 0.12)", color: "#F4A340", borderColor: "rgba(244, 163, 64, 0.28)" }}>Continuous Connection</div>
              <h3 className="story-heading">Micro-moments That Matter</h3>
              <p className="story-desc">
                Families are connected to daily progress with celebratory visual milestones and micro-moments. Direct messaging, parent approval signatures, forms controls, and notifications keep learning visible, eliminating school bureaucracy.
              </p>

              <ul className="fine-list">
                <li className="fine-list-item reveal-on-scroll reveal-fade-up delay-100">
                  <span className="fine-bullet">❤</span>
                  <div>
                    <strong>Grades & Attendance Check-ins:</strong> Automatic simplified summaries for parents, bypassing lengthy academic spreadsheets.
                  </div>
                </li>
                <li className="fine-list-item reveal-on-scroll reveal-fade-up delay-200">
                  <span className="fine-bullet">✉</span>
                  <div>
                    <strong>Fee Tracking & Messaging:</strong> One-tap invoice reviews, outstanding fee schedules, and direct secure dialogue windows with teachers.
                  </div>
                </li>
              </ul>

              <div style={{ marginTop: "2.5rem" }} className="reveal-on-scroll reveal-fade-up delay-300">
                <a href="#trial" className="btn btn-accent">
                  Explore Parent Portal
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4: Dark Telemetry & Real School AI Workflows */}
      <section id="ai-insights" style={{ background: "linear-gradient(180deg, #071521 0%, #0D2233 100%)", color: "#F8FAFC", padding: "10rem 0", position: "relative" }}>
        <div className="premium-grid-overlay" style={{ opacity: 0.05 }} />
        <div className="container">
          <div className="section-header reveal-on-scroll reveal-fade-up">
            <div className="geometric-badge" style={{ background: "rgba(76,184,245,0.14)", color: "#F8FAFC", borderColor: "rgba(76,184,245,0.2)" }}>Chapter Four</div>
            <h2 className="section-title" style={{ fontSize: "3.25rem", letterSpacing: "-0.035em", color: "#F8FAFC" }}>Actual Pedagogical AI Workflows</h2>
            <p className="section-subtitle" style={{ color: "#C7D4E4" }}>
              Dedicated educational AI engines built for school administrators, educators, and families.
            </p>
          </div>

          <div className="editorial-layout" style={{ gap: "5rem" }}>
            <div className="editorial-text-col reveal-on-scroll reveal-fade-right">
              <div className="geometric-badge" style={{ background: "rgba(247, 197, 72, 0.18)", color: "#F8FAFC", borderColor: "rgba(247, 197, 72, 0.2)" }}>Pedagogical Modules</div>
              <h3 className="story-heading" style={{ color: "#F8FAFC" }}>Targeted Classroom AI Operations</h3>
              <p className="story-desc" style={{ color: "#C7D4E4" }}>
                Our systems support actual daily learning tasks: from the **AI Lesson Planner** that coordinates personalized syllabi instantly, to the **School AI Chatbot** where parents ask about school information, outstanding fees, attendance, schedules, and events.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <ShieldCheck size={18} style={{ color: "var(--accent)" }} />
                  <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#F8FAFC" }}>Early Warning & Performance Prediction Engine</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <ShieldCheck size={18} style={{ color: "var(--accent)" }} />
                  <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#F8FAFC" }}>Automated Pedagogical Recommendations</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <ShieldCheck size={18} style={{ color: "var(--accent)" }} />
                  <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#F8FAFC" }}>Learning Pattern & Behavior Insights Telemetry</span>
                </div>
              </div>
            </div>

            {/* Deep telemetry cockpit image overlay */}
            <div className="editorial-image-col reveal-on-scroll reveal-fade-left delay-100">
              <div className="premium-luxury-frame" style={{ border: "1px solid rgba(250, 247, 242, 0.15)", backgroundColor: "rgba(255,255,255,0.05)" }}>
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" 
                  alt="School AI interface supporting lesson planning and academic insights" 
                  style={{ opacity: 0.65 }}
                />
                <div className="glassmorphism float-y-slow" style={{ position: "absolute", top: "2rem", left: "2rem", right: "2rem", padding: "1.5rem", border: "1px solid rgba(250, 247, 242, 0.15)", backgroundColor: "rgba(42, 61, 51, 0.85)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.88rem", color: "#F8FAFC" }}>AI Lesson Planner Sync</span>
                    <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.4rem", borderRadius: "6px", backgroundColor: "rgba(76, 184, 245, 0.26)", color: "#F8FAFC", fontWeight: 700 }}>Active Draft</span>
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#C7D4E4" }}>
                    <strong>Next Topic Forecast:</strong> "Intelligent adaptive coordinates map. Early Warning Systems cleared."
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section id="trial" className="cta animate-fade-in">
        <div className="container">
          <div className="cta-asymmetric-wrapper reveal-on-scroll reveal-fade-up">
            
            {/* Left Column: Asymmetrical Photo Collage & Overlapping Dashboard Widgets */}
            <div className="cta-collage-container">
              {/* Radial organic glow backer */}
              <div className="cta-collage-bg-shape" />

              {/* Main Background Portrait: Creative learning environment */}
              <img 
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80" 
                alt="Students collaborating around shared learning materials" 
                className="cta-collage-main"
              />

              {/* Secondary Overlapping Portrait: Cheerful classroom interaction */}
              <img 
                src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=800&q=80" 
                alt="Teacher guiding students through a focused classroom discussion" 
                className="cta-collage-sub"
              />

              {/* Floating Widget 1: Attendance Verification */}
              <div className="cta-floating-widget widget-attendance">
                <div className="widget-icon-box bg-accent-gradient">
                  <Calendar size={15} />
                </div>
                <div>
                  <span className="widget-text-main">Aiden Checked-In</span>
                  <span className="widget-text-sub">8:15 AM • Safe Attendance</span>
                </div>
              </div>

              {/* Floating Widget 2: Student Activity & Cognitive Speed */}
              <div className="cta-floating-widget widget-activity">
                <div className="widget-icon-box bg-primary-gradient">
                  <Activity size={15} />
                </div>
                <div>
                  <span className="widget-text-main">Cognitive Focus</span>
                  <span className="widget-text-sub">
                    +<AnimatedCounter value={24} suffix="% Stretched Today" duration={1.05} useGrouping={false} />
                  </span>
                </div>
              </div>

              {/* Floating Widget 3: Accommodations & Progress Diagnostics */}
              <div className="cta-floating-widget widget-badge">
                <div className="widget-icon-box bg-accent-gradient" style={{ background: "linear-gradient(135deg, #F4A340 0%, #F7C548 100%)" }}>
                  <Sparkles size={14} />
                </div>
                <div>
                  <span className="widget-text-main">Inclusivity Active</span>
                  <span className="widget-text-sub">Accommodations Sync Completed</span>
                </div>
              </div>
            </div>

            {/* Right Column: High-End Copy & Buttons */}
            <div className="cta-content-column">
              <div className="geometric-badge">Limited Institutional Admissions</div>
              <h2 className="cta-title">Shape the Future of Learning Today.</h2>
              <p className="cta-subtitle">
                Join forward-thinking school systems, dedicated educators, and families orchestrating a supportive, premium, and calm learning ecosystem.
              </p>
              
              <div className="cta-buttons">
                <a href="#trial" className="btn btn-primary">Start Free Trial Now</a>
                <a href="#pricing" className="btn btn-secondary">Request Institutional Quote</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      </div>
    </PublicLayout>
  );
}
