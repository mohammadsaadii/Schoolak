"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";

type AnimatedCounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  useGrouping?: boolean;
  className?: string;
};

function formatCounterValue(value: number, decimals: number, useGrouping: boolean) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping,
  }).format(value);
}

export default function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.35,
  useGrouping = true,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, {
    once: false,
    margin: "-10% 0px -10% 0px",
  });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setDisplayValue(0);
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const factor = 10 ** decimals;
        const rounded = Math.round(latest * factor) / factor;
        setDisplayValue(rounded);
      },
    });

    return () => controls.stop();
  }, [decimals, duration, isInView, value]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0.4, y: 12, scale: 0.98 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.4, y: 12, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: "inline-block", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}
    >
      {prefix}
      {formatCounterValue(displayValue, decimals, useGrouping)}
      {suffix}
    </motion.span>
  );
}
