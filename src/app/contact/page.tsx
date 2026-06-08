"use client";

import React from "react";
import PublicLayout from "@/components/public/PublicLayout";
import ContactSection from "@/components/public/ContactSection";

export default function ContactPage() {
  return (
    <PublicLayout>
      <main className="features-page">
        <ContactSection />
      </main>
    </PublicLayout>
  );
}
