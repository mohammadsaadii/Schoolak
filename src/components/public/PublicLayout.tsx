import React from "react";
import PublicNavbar from "./PublicNavbar";
import PublicFooter from "./PublicFooter";
import PublicMotionController from "./PublicMotionController";

interface PublicLayoutProps {
  children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <PublicMotionController />
      <PublicNavbar />
      {children}
      <PublicFooter />
    </>
  );
}
