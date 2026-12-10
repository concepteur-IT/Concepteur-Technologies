"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("cookie_consent");
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    window.dispatchEvent(new Event("cookie_consent_update"));
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie_consent", "declined");
    setVisible(false);
  };

  return (
    <div className="rd">
      <AnimatePresence>
        {visible && (
          <motion.section
            role="dialog"
            aria-label="Cookie preferences"
            className="cookie-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3>
              Your <em>cookie</em> preferences
            </h3>
            <p>
              We use cookies to improve your experience, analyze site traffic and
              support our marketing efforts. By clicking “Accept cookies” you
              consent to their use. Read our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> to learn how we
              protect your data.
            </p>
            <div className="cookie-actions">
              <button type="button" className="btn btn--line" onClick={handleDecline}>
                Reject all
              </button>
              <button type="button" className="btn btn--solid" onClick={handleAccept}>
                Accept cookies
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
