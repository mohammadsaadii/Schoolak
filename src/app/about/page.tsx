"use client";

import React from "react";
import PublicLayout from "@/components/public/PublicLayout";
import AnimatedCounter from "@/components/public/AnimatedCounter";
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
  GraduationCap,
  Sparkles,
  XCircle,
  CheckCircle2,
  Smartphone,
  Tablet,
  Laptop,
} from "lucide-react";

export default function AboutPage() {
  return (
    <PublicLayout>
      <main className="features-page">

      {/* SECTION 1 - HERO */}
      <section className="hero container">
        <div className="hero-copy reveal">
          <span className="eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
            <GraduationCap size={14} /> Smart Inclusive Education
          </span>
          <h1>
            Reimagining How Schools <br />
            <span>Learn, Connect and Grow.</span>
          </h1>
          <p>
            We help schools reduce complexity and create more time for education,
            communication and student success through one connected platform.
          </p>

          <div className="hero-buttons">
            <a className="primary-btn" href="#mission">
              Explore Platform <ArrowRight size={17} />
            </a>
            <a className="secondary-btn" href="/#demo">
              Watch Story
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
            alt="Modern school leadership team working in an educational planning space"
          />

          <div className="floating-card top" style={{ right: "8%", top: "6%" }}>
            <Users size={18} style={{ color: "var(--brand-primary)" }} />
            <div>
              <strong>Teacher Workspace</strong>
              <span><AnimatedCounter value={12} suffix=" Active Lessons Syncing" duration={1.05} /></span>
            </div>
          </div>

          <div className="floating-card middle" style={{ left: "4%", top: "34%" }}>
            <MessageSquare size={18} style={{ color: "var(--brand-sky)" }} />
            <div>
              <strong>Parent Portal</strong>
              <span>IEP Accommodations live</span>
            </div>
          </div>

          <div className="floating-card bottom" style={{ right: "4%", bottom: "8%" }}>
            <Sparkles size={18} style={{ color: "var(--brand-green)" }} />
            <div>
              <strong>AI Insights Active</strong>
              <span>Proactive learning warnings ok</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 - OUR MISSION */}
      <section id="mission" className="features-list container">
        <article className="feature-section reveal">
          <div className="feature-image">
            <img 
              src="https://images.unsplash.com/photo-1491841651911-c44c30c34548?auto=format&fit=crop&w=800&q=80" 
              alt="Teacher leading a focused lesson planning session with digital tools" 
            />
            <div className="mini-ui-card">
              <Heart size={20} style={{ color: "#F4A340" }} />
              <div>
                <strong>Our Mission</strong>
                <span>Smart inclusive ecosystem</span>
              </div>
            </div>
          </div>

          <div className="feature-content">
            <span className="eyebrow">Our Mission</span>
            <h2>Connecting Education into Harmony</h2>
            <p>
              To help schools move from disconnected systems and paperwork into one
              smart inclusive ecosystem. We believe that administration, teachers, parents, and students deserve a platform built specifically for inclusive, modern education.
            </p>
            <ul>
              <li>
                <ShieldCheck size={18} style={{ color: "var(--brand-green)" }} />
                <span>Unify school dashboards and operational profiles</span>
              </li>
              <li>
                <ShieldCheck size={18} style={{ color: "var(--brand-green)" }} />
                <span>Build safe real-time parent-teacher coordination</span>
              </li>
              <li>
                <ShieldCheck size={18} style={{ color: "var(--brand-green)" }} />
                <span>Deploy safe FERPA/COPPA compliant software systems</span>
              </li>
            </ul>
          </div>
        </article>
      </section>

      {/* SECTION 3 - PROBLEM VS SOLUTION */}
      <section className="container reveal" style={{ padding: "80px 0" }}>
        <div style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "36px",
          padding: "54px",
          boxShadow: "var(--shadow)",
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px" }} className="reverse">
            {/* Traditional Challenges */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "rgba(244, 163, 64, 0.15)", display: "grid", placeItems: "center", color: "#F4A340" }}>
                  <XCircle size={18} />
                </div>
                <h3 style={{ margin: 0, fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em" }}>Traditional Challenges</h3>
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.98rem", lineHeight: 1.6 }}>
                Disconnected school software platforms leave school communities isolated, leading to manual errors and delays:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "16px" }}>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <AlertTriangle size={18} style={{ color: "#F4A340", marginTop: "2px", flexShrink: 0 }} />
                  <span>Endless paperwork and manual forms that isolate important information.</span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <AlertTriangle size={18} style={{ color: "#F4A340", marginTop: "2px", flexShrink: 0 }} />
                  <span>Fragmented, disconnected platforms that force double log-ins and delays.</span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <AlertTriangle size={18} style={{ color: "#F4A340", marginTop: "2px", flexShrink: 0 }} />
                  <span>Communication delays between guardians, counselors, and educators.</span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <AlertTriangle size={18} style={{ color: "#F4A340", marginTop: "2px", flexShrink: 0 }} />
                  <span>Difficult IEP reporting that compromises dynamic student support files.</span>
                </li>
              </ul>
            </div>

            {/* Scoolakk Solutions */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "rgba(123, 201, 111, 0.16)", display: "grid", placeItems: "center", color: "var(--brand-green)" }}>
                  <CheckCircle2 size={18} />
                </div>
                <h3 style={{ margin: 0, fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em" }}>SCHOOLAK Solutions</h3>
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.98rem", lineHeight: 1.6 }}>
                Unified workflows, pro-active student support profiles, and smart educational tools in one ecosystem:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "16px" }}>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <ShieldCheck size={18} style={{ color: "var(--brand-green)", marginTop: "2px", flexShrink: 0 }} />
                  <span>Connected digital student workflows with real-time dynamic syncs.</span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <ShieldCheck size={18} style={{ color: "var(--brand-green)", marginTop: "2px", flexShrink: 0 }} />
                  <span>Smart administrative automations that reduce workload constraints.</span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <ShieldCheck size={18} style={{ color: "var(--brand-green)", marginTop: "2px", flexShrink: 0 }} />
                  <span>Instant parent engagement feeds with translation options.</span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text)", fontWeight: 600 }}>
                  <ShieldCheck size={18} style={{ color: "var(--brand-green)", marginTop: "2px", flexShrink: 0 }} />
                  <span>Proactive AI performance recommendations and warning signals.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 - CORE VALUES */}
      <section className="container reveal" style={{ padding: "80px 0" }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <span className="eyebrow">Our Foundation</span>
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.05em", margin: 0 }}>Core Values</h2>
          <p style={{ color: "var(--muted)", maxWidth: "600px", margin: "16px auto 0" }}>
            The principles guiding how we build software solutions to empower institutions worldwide.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px"
        }}>
          {/* Card 1 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "16px", backgroundColor: "rgba(76, 184, 245, 0.14)", display: "grid", placeItems: "center", color: "var(--brand-primary)" }}>
              <Users size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: "1.35rem", margin: "0 0 10px", fontWeight: 800 }}>Inclusivity</h4>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
                Crafting visual guides, spacer settings, and layout tools so that every student can access education.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "16px", backgroundColor: "rgba(123, 201, 111, 0.14)", display: "grid", placeItems: "center", color: "var(--brand-green)" }}>
              <Sparkles size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: "1.35rem", margin: "0 0 10px", fontWeight: 800 }}>Innovation</h4>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
                Developing proactive lesson templates, automated syllabus assistants, and real-time school chatbots.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "16px", backgroundColor: "rgba(244, 163, 64, 0.12)", display: "grid", placeItems: "center", color: "#F4A340" }}>
              <Eye size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: "1.35rem", margin: "0 0 10px", fontWeight: 800 }}>Clarity</h4>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
                Removing clutter and system overhead to allow educators, families, and admins to act with absolute trust.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "16px", backgroundColor: "rgba(76, 184, 245, 0.14)", display: "grid", placeItems: "center", color: "var(--brand-sky)" }}>
              <Heart size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: "1.35rem", margin: "0 0 10px", fontWeight: 800 }}>Connection</h4>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
                Fostering tight collaborations between home and classroom to create a supportive community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - WHY SCOOLAKK */}
      <section className="features-list container reveal">
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <span className="eyebrow">Platform Superiority</span>
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.05em", margin: 0 }}>Why SCHOOLAK?</h2>
        </div>

        <article className="feature-section">
          <div className="feature-image">
            <img 
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80" 
              alt="School team reviewing a premium digital education platform together" 
            />
            <div className="mini-ui-card">
              <Cpu size={20} style={{ color: "var(--brand-primary)" }} />
              <div>
                <strong>Why SCHOOLAK</strong>
                <span>AI built for education</span>
              </div>
            </div>
          </div>

          <div className="feature-content" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <span className="eyebrow">The SCHOOLAK Advantage</span>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "24px" }}>
              <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(123, 201, 111, 0.16)", color: "var(--brand-green)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Sparkles size={16} />
                </div>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: "1.1rem", fontWeight: 800 }}>AI Built for Education</h4>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.88rem" }}>Surgical lesson generators, secure school assistants, and early warning indexes calibrated specifically for pedagogical standards.</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(76, 184, 245, 0.14)", color: "var(--brand-primary)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Users size={16} />
                </div>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: "1.1rem", fontWeight: 800 }}>Human-Centered Design</h4>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.88rem" }}>Clean glassmorphic dashboards designed to remove cognitive clutter and streamline data updates instantly.</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(244, 163, 64, 0.15)", color: "#F4A340", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Settings size={16} />
                </div>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: "1.1rem", fontWeight: 800 }}>Role-Based Adaptive Access</h4>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.88rem" }}>Dedicated logins optimized specifically for what student, teacher, admin, or parent profiles require.</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(123, 201, 111, 0.16)", color: "var(--brand-green)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Globe size={16} />
                </div>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: "1.1rem", fontWeight: 800 }}>Multilingual Support</h4>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.88rem" }}>Automatic translations for parent dashboards, facilitating smooth collaboration with guardians globally.</p>
                </div>
              </li>
            </ul>
          </div>
        </article>
      </section>

      {/* SECTION 6 - PLATFORM ECOSYSTEM */}
      <section className="container reveal" style={{ padding: "80px 0" }}>
        <div style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "36px",
          padding: "54px",
          boxShadow: "var(--shadow)",
          textAlign: "center"
        }}>
          <span className="eyebrow">Connected Platform</span>
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.05em", margin: "10px 0" }}>Ecosystem Devices Collage</h2>
          <p style={{ color: "var(--muted)", maxWidth: "600px", margin: "0 auto 40px" }}>
            A fully synchronized digital environment that operates flawlessly across desktop, tablet, and mobile browsers.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
            marginTop: "30px"
          }}>
            {/* Device 1 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "rgba(76, 184, 245, 0.14)", display: "grid", placeItems: "center", color: "var(--brand-primary)" }}>
                <Laptop size={26} />
              </div>
              <h4 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 800 }}>Teacher Workspace</h4>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                Fully optimized desktop planner for lesson generation and reporting.
              </p>
            </div>

            {/* Device 2 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "rgba(123, 201, 111, 0.14)", display: "grid", placeItems: "center", color: "var(--brand-green)" }}>
                <Tablet size={26} />
              </div>
              <h4 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 800 }}>Parent Portal</h4>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                Tablet dashboard detailing feed updates and check-in history.
              </p>
            </div>

            {/* Device 3 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "rgba(244, 163, 64, 0.12)", display: "grid", placeItems: "center", color: "#F4A340" }}>
                <Smartphone size={26} />
              </div>
              <h4 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 800 }}>Student App</h4>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                Mobile-first layout custom-fit with visual guides and preferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 - STATS */}
      <section className="container reveal" style={{ padding: "80px 0" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "24px"
        }}>
          {/* Stat 1 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            alignItems: "center"
          }}>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 700, textTransform: "uppercase" }}>Students Supported</span>
            <strong style={{ fontSize: "3.5rem", fontWeight: 900, color: "var(--brand-primary)", letterSpacing: "-0.05em" }}>
              <AnimatedCounter value={45000} suffix="+" duration={1.25} />
            </strong>
            <div style={{ width: "100%", height: "4px", borderRadius: "99px", backgroundColor: "rgba(76, 184, 245, 0.15)", position: "relative" }}>
              <div style={{ width: "85%", height: "100%", borderRadius: "99px", backgroundColor: "var(--brand-primary)" }} />
            </div>
          </div>

          {/* Stat 2 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            alignItems: "center"
          }}>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 700, textTransform: "uppercase" }}>Teachers Connected</span>
            <strong style={{ fontSize: "3.5rem", fontWeight: 900, color: "var(--brand-green)", letterSpacing: "-0.05em" }}>
              <AnimatedCounter value={2500} suffix="+" duration={1.2} />
            </strong>
            <div style={{ width: "100%", height: "4px", borderRadius: "99px", backgroundColor: "rgba(123, 201, 111, 0.16)", position: "relative" }}>
              <div style={{ width: "70%", height: "100%", borderRadius: "99px", backgroundColor: "var(--brand-green)" }} />
            </div>
          </div>

          {/* Stat 3 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            alignItems: "center"
          }}>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 700, textTransform: "uppercase" }}>Schools Empowered</span>
            <strong style={{ fontSize: "3.5rem", fontWeight: 900, color: "#F4A340", letterSpacing: "-0.05em" }}>
              <AnimatedCounter value={180} suffix="+" duration={1.1} />
            </strong>
            <div style={{ width: "100%", height: "4px", borderRadius: "99px", backgroundColor: "rgba(244, 163, 64, 0.15)", position: "relative" }}>
              <div style={{ width: "65%", height: "100%", borderRadius: "99px", backgroundColor: "#F4A340" }} />
            </div>
          </div>

          {/* Stat 4 */}
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "28px",
            padding: "36px",
            boxShadow: "var(--shadow)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            alignItems: "center"
          }}>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 700, textTransform: "uppercase" }}>Parent Interactions</span>
            <strong style={{ fontSize: "3.5rem", fontWeight: 900, color: "var(--brand-primary)", letterSpacing: "-0.05em" }}>
              <AnimatedCounter value={1.2} suffix="M+" decimals={1} duration={1.15} useGrouping={false} />
            </strong>
            <div style={{ width: "100%", height: "4px", borderRadius: "99px", backgroundColor: "rgba(76, 184, 245, 0.15)", position: "relative" }}>
              <div style={{ width: "90%", height: "100%", borderRadius: "99px", backgroundColor: "var(--brand-primary)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 - CTA */}
      <section className="final-cta container reveal">
        <div>
          <span className="eyebrow">Start simplifying school operations</span>
          <h2>Ready to transform school experiences?</h2>
          <p>
            Build a smarter, more connected, and highly inclusive educational environment today.
          </p>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <a className="primary-btn" href="/#trial">
            Start Free Trial <ArrowRight size={17} />
          </a>
          <a className="secondary-btn" href="/#trial">
            Book Demo
          </a>
        </div>
      </section>

      </main>
    </PublicLayout>
  );
}
