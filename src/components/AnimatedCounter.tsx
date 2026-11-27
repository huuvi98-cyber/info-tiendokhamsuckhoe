import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  className?: string;
  replayKey?: number;
}

function formatVietnameseNumber(value: number, decimals: number): string {
  if (decimals === 0) {
    return Math.round(value).toLocaleString('vi-VN');
  }
  return value.toLocaleString('vi-VN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function AnimatedCounter({
  target,
  decimals = 0,
  duration = 1650,
  delay = 0,
  suffix = '',
  className = '',
  replayKey = 0,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(target);
      setSettled(true);
      return;
    }

    setDisplayValue(0);
    setSettled(false);

    let rafId = 0;
    let startTime: number | null = null;
    const timeoutId = window.setTimeout(() => {
      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth easeOutQuart for brisk start and crisp landing on final digits
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = target * eased;

        setDisplayValue(current);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
          setSettled(true);
        }
      };

      rafId = window.requestAnimationFrame(step);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration, delay, replayKey]);

  return (
    <motion.span
      className={`inline-block tabular-nums ${className}`}
      animate={settled ? { scale: [1, 1.045, 1] } : { scale: 1 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
    >
      {formatVietnameseNumber(displayValue, decimals)}
      {suffix}
    </motion.span>
  );
}
