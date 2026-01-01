import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useAnimation } from 'motion/react';

interface FleeingItem {
  id: number;
  x: number;
  y: number;
  icon: 'apple' | 'star' | 'book' | 'atom' | 'lightbulb';
  size: number;
  color: string;
}

const ICONS = {
  apple: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C13.1 2 14 2.9 14 4V5.26C15.24 5.59 16.39 6.21 17.34 7.04L18 6.38L19.41 7.8L18.62 8.59C19.22 9.63 19.59 10.79 19.68 12H21V14H19.68C19.59 15.21 19.22 16.37 18.62 17.41L19.41 18.2L18 19.62L17.34 18.96C16.39 19.79 15.24 20.41 14 20.74V22H12V20.74C10.76 20.41 9.61 19.79 8.66 18.96L8 19.62L6.59 18.2L7.38 17.41C6.78 16.37 6.41 15.21 6.32 14H5V12H6.32C6.41 10.79 6.78 9.63 7.38 8.59L6.59 7.8L8 6.38L8.66 7.04C9.61 6.21 10.76 5.59 12 5.26V4C12 2.9 12.9 2 14 2H12Z"/>
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/>
    </svg>
  ),
  book: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V4C20 2.9 19.1 2 18 2ZM6 4H11V12L8.5 10.5L6 12V4Z"/>
    </svg>
  ),
  atom: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 11C12.55 11 13 11.45 13 12S12.55 13 12 13 11 12.55 11 12 11.45 11 12 11M12 2C13.1 2 14 2.9 14 4C17.86 4 21 7.14 21 11C21 12.1 20.1 13 19 13V14C19 17.86 15.86 21 12 21S5 17.86 5 14V13C3.9 13 3 12.1 3 11C3 7.14 6.14 4 10 4C10 2.9 10.9 2 12 2Z"/>
    </svg>
  ),
  lightbulb: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9C5 11.38 6.19 13.47 8 14.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V14.74C17.81 13.47 19 11.38 19 9C19 5.13 15.87 2 12 2ZM9 21C9 21.55 9.45 22 10 22H14C14.55 22 15 21.55 15 21V20H9V21Z"/>
    </svg>
  ),
};

const COLORS = ['#00f0ff', '#9d4edd', '#ff00aa', '#00ff88', '#ffaa00'];

function generateItems(count: number): FleeingItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    icon: Object.keys(ICONS)[Math.floor(Math.random() * Object.keys(ICONS).length)] as FleeingItem['icon'],
    size: 20 + Math.random() * 30,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }));
}

interface FleeingIconProps {
  item: FleeingItem;
  mousePos: { x: number; y: number } | null;
  containerRef: React.RefObject<HTMLDivElement>;
}

function FleeingIcon({ item, mousePos, containerRef }: FleeingIconProps) {
  const [position, setPosition] = useState({ x: item.x, y: item.y });
  const controls = useAnimation();
  const fleeDistance = 150;
  const fleeSpeed = 0.15;

  useEffect(() => {
    if (!mousePos || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const itemX = (position.x / 100) * rect.width;
    const itemY = (position.y / 100) * rect.height;

    const dx = itemX - mousePos.x;
    const dy = itemY - mousePos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < fleeDistance) {
      const angle = Math.atan2(dy, dx);
      const force = (fleeDistance - distance) / fleeDistance;

      let newX = position.x + Math.cos(angle) * force * fleeSpeed * 100;
      let newY = position.y + Math.sin(angle) * force * fleeSpeed * 100;

      // Keep within bounds with bounce
      if (newX < 5) newX = 5 + Math.random() * 10;
      if (newX > 95) newX = 95 - Math.random() * 10;
      if (newY < 5) newY = 5 + Math.random() * 10;
      if (newY > 95) newY = 95 - Math.random() * 10;

      setPosition({ x: newX, y: newY });
    }
  }, [mousePos, position, containerRef]);

  return (
    <motion.div
      animate={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        rotate: [0, 10, -10, 0],
      }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 15,
        rotate: { duration: 0.5 }
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-125 transition-transform"
      style={{
        width: item.size,
        height: item.size,
        color: item.color,
        filter: `drop-shadow(0 0 10px ${item.color}50)`,
      }}
    >
      {ICONS[item.icon]}
    </motion.div>
  );
}

interface FleeingGraphicsProps {
  itemCount?: number;
  className?: string;
}

export function FleeingGraphics({ itemCount = 15, className = '' }: FleeingGraphicsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [items] = useState(() => generateItems(itemCount));
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos(null);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {items.map((item) => (
        <FleeingIcon
          key={item.id}
          item={item}
          mousePos={mousePos}
          containerRef={containerRef as React.RefObject<HTMLDivElement>}
        />
      ))}

      {/* Mouse Cursor Glow */}
      {mousePos && (
        <motion.div
          className="absolute pointer-events-none rounded-full"
          animate={{
            left: mousePos.x,
            top: mousePos.y,
            scale: [1, 1.2, 1],
          }}
          transition={{ scale: { duration: 0.5, repeat: Infinity } }}
          style={{
            width: 100,
            height: 100,
            marginLeft: -50,
            marginTop: -50,
            background: 'radial-gradient(circle, rgba(0,240,255,0.2) 0%, transparent 70%)',
          }}
        />
      )}
    </div>
  );
}

export default FleeingGraphics;
