import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GlobalBackground = () => {
 const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

 useEffect(() => {
 const handleMouseMove = (e) => {
 setMousePosition({
 x: e.clientX,
 y: e.clientY,
 });
 };

 window.addEventListener('mousemove', handleMouseMove);
 return () => {
 window.removeEventListener('mousemove', handleMouseMove);
 };
 }, []);

 // Generate 20 random particles
 // We use useMemo to prevent re-generating particles on every render/mouse move
 const particles = React.useMemo(() => {
 return Array.from({ length: 20 }).map((_, i) => ({
 id: i,
 x: Math.random() * 100, // vw
 y: Math.random() * 100, // vh
 size: Math.random() * 4 + 2, // 2px to 6px
 duration: Math.random() * 10 + 15, // 15s to 25s
 delay: Math.random() * 10,
 color: Math.random() > 0.5 ? '#5D3FD3' : '#FF8C00', // Deep Purple or Cyber Orange
 }));
 }, []);

 return (
 <div className="fixed inset-0 z-[-1] pointer-events-none transition-colors duration-500 bg-[#0D0D0D] overflow-hidden">
 
 {/* 1. Base SVG Dot Grid */}
 <div className="absolute inset-0 opacity-100">
 <svg width="100%" height="100%">
 <pattern id="global-dotGrid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
 <circle cx="2" cy="2" r="1.5" className="fill-[#1A1A1A]" />
 </pattern>
 <rect x="0" y="0" width="100%" height="100%" fill="url(#global-dotGrid)" />
 </svg>
 </div>

 {/* 2. Interactive Mouse Spotlight (Sharp Purple) */}
 <div 
 className="absolute inset-0 opacity-100 transition-opacity duration-300"
 style={{
 background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(93,63,211,0.15), transparent 40%)`
 }}
 />

 {/* 3. Animated Digital Dust */}
 <div className="absolute inset-0 opacity-100">
 {particles.map((particle) => (
 <motion.div
 key={particle.id}
 className="absolute rounded-full"
 style={{
 width: particle.size,
 height: particle.size,
 backgroundColor: particle.color,
 left: `${particle.x}vw`,
 top: `${particle.y}vh`,
 }}
 animate={{
 y: ['0vh', '-100vh'],
 x: ['0vw', `${Math.random() * 20 - 10}vw`],
 opacity: [0.1, 0.6, 0.1],
 }}
 transition={{
 duration: particle.duration,
 repeat: Infinity,
 ease: "linear",
 delay: particle.delay,
 }}
 />
 ))}
 </div>

 {/* 4. Film Grain / Noise Overlay (The Anime Vibe) */}
 <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay">
 <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
 <filter id="global-noise">
 <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
 <feColorMatrix type="matrix" values="1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 0.3 0" />
 </filter>
 <rect width="100%" height="100%" filter="url(#global-noise)" />
 </svg>
 </div>

 </div>
 );
};

export default GlobalBackground;


