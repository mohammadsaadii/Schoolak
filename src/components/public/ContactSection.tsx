"use client";

import Image from "next/image";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import oldPhoneImage from "@/app/images/contact/old-phone.png";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-120px" });

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, x: -45 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -45 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.badge}>
            <Phone size={14} />
            Contact Us
          </span>

         
          <form className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="full-name">Full Name</label>
                <input id="full-name" type="text" placeholder="Your full name" />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email-address">Email Address</label>
                <input
                  id="email-address"
                  type="email"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="school-name">School Name</label>
                <input
                  id="school-name"
                  type="text"
                  placeholder="Your school name"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone-number">Phone Number</label>
                <input id="phone-number" type="tel" placeholder="+961 ..." />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="Tell us what your school needs..."
              />
            </div>

            <button type="button" className={`${styles.submit} btn btn-primary`}>
              Send Message
              <ArrowRight size={17} />
            </button>

            <p className={styles.privacyNote}>
              We&apos;ll only use your information to contact you about
              SCHOOLAK.
            </p>
          </form>

          <div className={styles.infoRow}>
            <div className={styles.infoItem}>
              <Mail size={17} />
              <div>
                <strong>Email</strong>
                <span>hello@schoolak.com</span>
              </div>
            </div>

            <div className={styles.infoItem}>
              <Phone size={17} />
              <div>
                <strong>Phone</strong>
                <span>+1 (800) 555-SCHOOL</span>
              </div>
            </div>

            <div className={styles.infoItem}>
              <MapPin size={17} />
              <div>
                <strong>Location</strong>
                <span>Education Innovation Hub</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 45 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 45 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className={styles.phoneDropArea}
            initial={{ y: -500, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: -120, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 72,
              damping: 11,
              mass: 1.16,
              delay: 0.18,
            }}
          >
            <motion.div
              className={styles.phoneSwing}
              animate={
                isInView
                  ? {
                      rotate: [5.2, -4.6, 3.1, -2.3, 1.6, -1, 0.35],
                    }
                  : {}
              }
              transition={{
                duration: 8.4,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: 0.95,
              }}
              style={{ transformOrigin: "top center" }}
            >
              <Image
                src={oldPhoneImage}
                alt="Hanging contact telephone"
                width={620}
                height={920}
                className={styles.phoneImage}
                draggable={false}
                priority
              />
            </motion.div>
          </motion.div>

          <div className={styles.phoneShadow} />

          <motion.div
            className={styles.floatingPill}
            initial={{ opacity: 0, scale: 0.82, y: 18 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.82, y: 18 }}
            transition={{ delay: 1.15, duration: 0.55 }}
          >
            <MessageCircle size={15} />
            New Message
          </motion.div>

          <motion.div
            className={`${styles.floatingIcon} ${styles.pillBell}`}
            initial={{ opacity: 0, scale: 0.82, y: 10 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.82, y: 10 }}
            transition={{ delay: 1.32, duration: 0.5 }}
          >
            <Bell size={15} />
          </motion.div>

          <motion.div
            className={`${styles.floatingIcon} ${styles.pillSend}`}
            initial={{ opacity: 0, scale: 0.82, y: 12 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.82, y: 12 }}
            transition={{ delay: 1.45, duration: 0.5 }}
          >
            <Send size={15} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
  
