"use client";

import React from "react";
import PublicLayout from "@/components/public/PublicLayout";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CreditCard,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Moon,
  Smartphone,
  Sun,
  Users,
  X,
  ShieldCheck,
  Bell,
  BarChart3,
  UserRoundCheck,
  Heart,
} from "lucide-react";

const features = [
  {
    id: "student-management",
    module: "Module One",
    title: "Student Management",
    description:
      "Manage every student journey from enrollment to progress reports in one clear, organized profile.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    icon: GraduationCap,
    points: [
      "Student profiles with academic, social and behavior notes",
      "Enrollment and registration management",
      "Attendance tracking with alerts",
      "Progress reports and parent information",
    ],
  },
  {
    id: "teacher-tools",
    module: "Module Two",
    title: "Teacher Tools",
    description:
      "Give teachers a clean workspace for schedules, lesson plans, assignments, grading and communication.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    icon: BookOpen,
    points: [
      "Class schedules and lesson plan management",
      "Assignment creation and submission tracking",
      "Grade entry and content uploads",
      "Student notes and staff communication",
    ],
  },
  {
    id: "parent-portal",
    module: "Module Three",
    title: "Parent Portal",
    description:
      "Keep families connected with real-time updates about grades, attendance, behavior, payments and school messages.",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80",
    icon: MessageCircle,
    points: [
      "Real-time grades, attendance and behavior visibility",
      "Structured messaging with teachers and school",
      "Notifications and announcements",
      "Fee tracking and payment status",
    ],
  },
  {
    id: "school-dashboard",
    module: "Module Four",
    title: "School Management Dashboard",
    description:
      "A calm command center for admins to monitor students, staff, classes, reports and school performance.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    icon: LayoutDashboard,
    points: [
      "Full analytics and automated reports",
      "Staff, class and grade overview",
      "Performance comparison across classes",
      "Data-driven school decisions",
    ],
  },
  {
    id: "financial-management",
    module: "Module Five",
    title: "Financial Management",
    description:
      "Organize tuition, payments, receipts, installments, expenses and overdue alerts with a simple finance workflow.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    icon: CreditCard,
    points: [
      "Tuition tracking per student",
      "Payment collection and receipts",
      "Installment plans and expenses",
      "Overdue payment alerts and summaries",
    ],
  },
  {
    id: "platform-access",
    module: "Module Six",
    title: "Platform Access",
    description:
      "Access the system from web and mobile with Arabic and English support and secure role-based access.",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    icon: Smartphone,
    points: [
      "Web application",
      "Mobile application for iOS and Android",
      "Arabic and English support",
      "Roles for student, parent, teacher and admin",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <PublicLayout>
      <main className="features-page">

      {/* Hero Section */}
      <section className="hero container">
        <div className="hero-copy reveal">
          <span className="eyebrow">Complete School Operating System</span>
          <h1>
            Every Feature Your School Needs,{" "}
            <span>Beautifully Connected.</span>
          </h1>
          <p>
            Manage students, teachers, parents, attendance, grades, payments,
            communication and insights from one smart platform.
          </p>

          <div className="hero-buttons">
            <a className="primary-btn" href="#student-management">
              Explore Features <ArrowRight size={17} />
            </a>
            <a className="secondary-btn" href="/#demo">
              Watch Overview
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <img
            src="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=1200&q=80"
            alt="Students and educators engaging in a connected school environment"
          />

          <div className="floating-card top">
            <UserRoundCheck size={18} />
            <div>
              <strong>Student Profile</strong>
              <span>Attendance, grades, behavior</span>
            </div>
          </div>

          <div className="floating-card middle">
            <BarChart3 size={18} />
            <div>
              <strong>Live Dashboard</strong>
              <span>School insights in real time</span>
            </div>
          </div>

          <div className="floating-card bottom">
            <Bell size={18} />
            <div>
              <strong>Parent Alert</strong>
              <span>New attendance update sent</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature chips navigation */}
      <section className="feature-chips container reveal">
        {features.map((feature) => (
          <a href={`#${feature.id}`} key={feature.id}>
            {feature.title}
          </a>
        ))}
      </section>

      <section className="features-list container">
        {features.map((feature, index) => {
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
                  <Icon size={20} />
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
                      <ShieldCheck size={18} />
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
          <span className="eyebrow">Ready to simplify school operations?</span>
          <h2>Build a smarter, more connected school experience.</h2>
          <p>
            A complete system for administration, teachers, parents and students.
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
