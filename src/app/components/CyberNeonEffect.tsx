import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Cyberpunk color palette
const CYBER_COLORS = {
  cyan: '#00f0ff',
  purple: '#9d4edd',
  magenta: '#ff00aa',
  green: '#00ff88',
  orange: '#ffaa00',
};

interface DigitalRainDrop {
  id: number;
  x: number;
  delay: number;
  duration: number;
  chars: string[];
}

interface NeonShape {
  id: number;
  x: number;
  y: number;
  type: 'triangle' | 'hexagon' | 'circle' | 'diamond';
  size: number;
  color: string;
  delay: number;
  duration: number;
}

interface ElectricSpark {
  id: number;
  x: number;
  y: number;
  angle: number;
  color: string;
}

interface ClickPulse {
  id: number;
  x: number;
  y: number;
}

// Digital Rain Drop Component
const RainDrop: React.FC<{ drop: DigitalRainDrop }> = ({ drop }) => {
  return (
    <motion.div
      className="absolute top-0 font-mono text-xs pointer-events-none"
      style={{ left: `${drop.x}%` }}
      initial={{ y: '-100%', opacity: 0 }}
      animate={{ y: '100vh', opacity: [0, 1, 1, 0] }}
      transition={{
        duration: drop.duration,
        delay: drop.delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {drop.chars.map((char, i) => (
        <div
          key={i}
          className="leading-tight"
          style={{
            color: i === 0 ? CYBER_COLORS.cyan : `rgba(0, 240, 255, ${0.8 - i * 0.1})`,
            textShadow: i === 0 ? `0 0 10px ${CYBER_COLORS.cyan}` : 'none',
          }}
        >
          {char}
        </div>
      ))}
    </motion.div>
  );
};

// Neon Shape Component
const NeonShapeComponent: React.FC<{ shape: NeonShape }> = ({ shape }) => {
  const renderShape = () => {
    switch (shape.type) {
      case 'triangle':
        return (
          <svg viewBox="0 0 100 100" width={shape.size} height={shape.size}>
            <polygon
              points="50,10 90,90 10,90"
              fill="none"
              stroke={shape.color}
              strokeWidth="2"
            />
          </svg>
        );
      case 'hexagon':
        return (
          <svg viewBox="0 0 100 100" width={shape.size} height={shape.size}>
            <polygon
              points="50,5 90,25 90,75 50,95 10,75 10,25"
              fill="none"
              stroke={shape.color}
              strokeWidth="2"
            />
          </svg>
        );
      case 'circle':
        return (
          <svg viewBox="0 0 100 100" width={shape.size} height={shape.size}>
            <circle cx="50" cy="50" r="40" fill="none" stroke={shape.color} strokeWidth="2" />
          </svg>
        );
      case 'diamond':
        return (
          <svg viewBox="0 0 100 100" width={shape.size} height={shape.size}>
            <polygon
              points="50,5 95,50 50,95 5,50"
              fill="none"
              stroke={shape.color}
              strokeWidth="2"
            />
          </svg>
        );
    }
  };

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${shape.x}%`,
        top: `${shape.y}%`,
        filter: `drop-shadow(0 0 8px ${shape.color})`,
      }}
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{
        opacity: [0, 0.6, 0.3, 0.6, 0],
        scale: [0.5, 1, 0.8, 1, 0.5],
        rotate: [0, 90, 180, 270, 360],
        y: [0, -20, 10, -10, 0],
      }}
      transition={{
        duration: shape.duration,
        delay: shape.delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {renderShape()}
    </motion.div>
  );
};

// Electric Spark Component
const SparkComponent: React.FC<{ spark: ElectricSpark }> = ({ spark }) => {
  return (
    <motion.div
      className="fixed pointer-events-none"
      style={{ left: spark.x, top: spark.y }}
      initial={{ opacity: 1, scale: 1 }}
      animate={{
        opacity: 0,
        scale: 0,
        x: Math.cos(spark.angle) * 30,
        y: Math.sin(spark.angle) * 30,
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <svg width="10" height="10" viewBox="0 0 10 10">
        <line
          x1="0"
          y1="5"
          x2="10"
          y2="5"
          stroke={spark.color}
          strokeWidth="2"
          style={{ filter: `drop-shadow(0 0 5px ${spark.color})` }}
        />
      </svg>
    </motion.div>
  );
};

// Click Pulse Component
const ClickPulseComponent: React.FC<{ pulse: ClickPulse; onComplete: () => void }> = ({
  pulse,
  onComplete,
}) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed pointer-events-none" style={{ left: pulse.x, top: pulse.y }}>
      {/* Inner ring */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 3, opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          border: `2px solid ${CYBER_COLORS.cyan}`,
          boxShadow: `0 0 20px ${CYBER_COLORS.cyan}`,
        }}
      />
      {/* Outer ring */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 0.8 }}
        animate={{ scale: 5, opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          border: `1px solid ${CYBER_COLORS.magenta}`,
          boxShadow: `0 0 15px ${CYBER_COLORS.magenta}`,
        }}
      />
      {/* Electric lines */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <motion.div
          key={angle}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            width: 30,
            height: 2,
            background: `linear-gradient(90deg, ${CYBER_COLORS.cyan}, transparent)`,
            transform: `rotate(${angle}deg)`,
            transformOrigin: 'left center',
            boxShadow: `0 0 5px ${CYBER_COLORS.cyan}`,
          }}
        />
      ))}
    </div>
  );
};

// Cursor Glow Component
const CursorGlow: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  return (
    <motion.div
      className="fixed pointer-events-none z-[15]"
      animate={{ x: x - 60, y: y - 60 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      style={{
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(0,240,255,0.15) 0%, rgba(157,78,221,0.1) 40%, transparent 70%)`,
        filter: 'blur(3px)',
      }}
    />
  );
};

// Main CyberNeonEffect Component
export const CyberNeonEffect: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [sparks, setSparks] = useState<ElectricSpark[]>([]);
  const [pulses, setPulses] = useState<ClickPulse[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const sparkIdRef = useRef(0);
  const pulseIdRef = useRef(0);
  const lastSparkTime = useRef(0);

  // Generate digital rain drops
  const digitalRain: DigitalRainDrop[] = React.useMemo(() => {
    const chars = '01アイウエオカキクケコサシスセソタチツテト∞∑∏√∂∫'.split('');
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 5,
      chars: Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]),
    }));
  }, []);

  // Generate neon shapes
  const neonShapes: NeonShape[] = React.useMemo(() => {
    const types: NeonShape['type'][] = ['triangle', 'hexagon', 'circle', 'diamond'];
    const colors = [CYBER_COLORS.cyan, CYBER_COLORS.purple, CYBER_COLORS.magenta];
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      y: Math.random() * 80 + 10,
      type: types[Math.floor(Math.random() * types.length)],
      size: 30 + Math.random() * 40,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 4,
      duration: 6 + Math.random() * 6,
    }));
  }, []);

  // Handle mouse move
  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    setIsHovering(true);

    const now = Date.now();
    if (now - lastSparkTime.current > 80) {
      lastSparkTime.current = now;

      // Create electric sparks
      const sparkCount = 2 + Math.floor(Math.random() * 2);
      const newSparks: ElectricSpark[] = Array.from({ length: sparkCount }, () => ({
        id: sparkIdRef.current++,
        x: e.clientX + (Math.random() - 0.5) * 20,
        y: e.clientY + (Math.random() - 0.5) * 20,
        angle: Math.random() * Math.PI * 2,
        color: Math.random() > 0.5 ? CYBER_COLORS.cyan : CYBER_COLORS.magenta,
      }));

      setSparks((prev) => [...prev.slice(-20), ...newSparks]);
    }
  }, []);

  // Handle click
  const handleClick = useCallback((e: MouseEvent) => {
    const newPulse: ClickPulse = {
      id: pulseIdRef.current++,
      x: e.clientX,
      y: e.clientY,
    };
    setPulses((prev) => [...prev, newPulse]);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  // Clean up old sparks
  useEffect(() => {
    const interval = setInterval(() => {
      setSparks((prev) => prev.slice(-10));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleClick, handleMouseLeave]);

  const removePulse = useCallback((id: number) => {
    setPulses((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <>
      {/* Digital Rain */}
      <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden opacity-30">
        {digitalRain.map((drop) => (
          <RainDrop key={drop.id} drop={drop} />
        ))}
      </div>

      {/* Neon Shapes */}
      <div className="fixed inset-0 pointer-events-none z-[3] overflow-hidden" style={{ top: '70px' }}>
        {neonShapes.map((shape) => (
          <NeonShapeComponent key={shape.id} shape={shape} />
        ))}
      </div>

      {/* Cursor Glow */}
      {isHovering && <CursorGlow x={mousePos.x} y={mousePos.y} />}

      {/* Electric Sparks */}
      <AnimatePresence>
        {sparks.map((spark) => (
          <SparkComponent key={spark.id} spark={spark} />
        ))}
      </AnimatePresence>

      {/* Click Pulses */}
      <AnimatePresence>
        {pulses.map((pulse) => (
          <ClickPulseComponent key={pulse.id} pulse={pulse} onComplete={() => removePulse(pulse.id)} />
        ))}
      </AnimatePresence>

      {/* Scan Line Effect (CSS-based) */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] opacity-5"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 240, 255, 0.1) 2px,
            rgba(0, 240, 255, 0.1) 4px
          )`,
        }}
      />
    </>
  );
};

export default CyberNeonEffect;
