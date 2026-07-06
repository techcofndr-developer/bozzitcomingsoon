"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type SketchType = "pencil" | "bezier" | "crops" | "guides" | "logo";

export default function SignatureSketch() {
  const [sketchIndex, setSketchIndex] = useState(0);
  const [isDrawing, setIsDrawing] = useState(true);

  const sketches: SketchType[] = ["pencil", "bezier", "crops", "guides", "logo"];

  useEffect(() => {
    // Cycle sketches every 16 seconds
    const interval = setInterval(() => {
      // Step 1: Start erasing (animate out)
      setIsDrawing(false);

      // Step 2: After erase animation finishes, switch to next sketch and redraw
      setTimeout(() => {
        setSketchIndex((prev) => (prev + 1) % sketches.length);
        setIsDrawing(true);
      }, 1000); // 1s erase/fade-out gap
    }, 16000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const currentSketch = sketches[sketchIndex];

  // Easing presets for drawing lines
  const drawTransition = {
    duration: 2.2,
    ease: [0.16, 1, 0.3, 1] as const, // premium custom cubic-bezier
  };


  const lineStyle = {
    stroke: "#1F1F1F",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
      <svg
        viewBox="0 0 1000 600"
        className="w-full h-full opacity-[0.14]" // Keep it subtle and understated
        fill="none"
      >
        <AnimatePresence mode="wait">
          {isDrawing && (
            <motion.g key={currentSketch}>
              {/* === 1. PENCIL STROKE === */}
              {currentSketch === "pencil" && (
                <g>
                  {/* Two overlapping strokes to simulate physical sketchy hand drawing */}
                  <motion.path
                    d="M 120,320 Q 280,480 460,180 T 820,380 S 900,280 940,300"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />
                  <motion.path
                    d="M 122,321 Q 278,478 462,182 T 819,379 S 902,282 938,299"
                    {...lineStyle}
                    strokeWidth={0.7}
                    opacity={0.6}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.15 }}
                  />
                  <motion.text
                    x="130"
                    y="310"
                    fill="#1F1F1F"
                    fontSize="9"
                    fontFamily="monospace"
                    letterSpacing="1px"
                    opacity={0.4}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    SKETCH_049 // FREEHAND_PROPULSION
                  </motion.text>
                </g>
              )}

              {/* === 2. BÉZIER CURVE === */}
              {currentSketch === "bezier" && (
                <g>
                  {/* The curve itself */}
                  <motion.path
                    d="M 180,420 C 320,80 680,520 820,180"
                    stroke="#1F1F1F"
                    strokeWidth={1.2}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />

                  {/* Handle Line 1 */}
                  <motion.line
                    x1="180"
                    y1="420"
                    x2="320"
                    y2="80"
                    {...lineStyle}
                    strokeDasharray="4 4"
                    opacity={0.5}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.2 }}
                  />

                  {/* Handle Line 2 */}
                  <motion.line
                    x1="820"
                    y1="180"
                    x2="680"
                    y2="520"
                    {...lineStyle}
                    strokeDasharray="4 4"
                    opacity={0.5}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.2 }}
                  />

                  {/* Anchor Handle Dots */}
                  <motion.circle
                    cx="320"
                    cy="80"
                    r="3.5"
                    fill="none"
                    stroke="#1F1F1F"
                    strokeWidth={1}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.7 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ delay: 0.8, type: "spring" }}
                  />
                  <motion.circle
                    cx="680"
                    cy="520"
                    r="3.5"
                    fill="none"
                    stroke="#1F1F1F"
                    strokeWidth={1}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.7 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ delay: 0.8, type: "spring" }}
                  />

                  {/* Endpoint Dots */}
                  <motion.circle
                    cx="180"
                    cy="420"
                    r="2.5"
                    fill="#1F1F1F"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ delay: 0.5 }}
                  />
                  <motion.circle
                    cx="820"
                    cy="180"
                    r="2.5"
                    fill="#1F1F1F"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ delay: 0.5 }}
                  />

                  {/* Technical details typography */}
                  <motion.text
                    x="335"
                    y="85"
                    fill="#1F1F1F"
                    fontSize="8"
                    fontFamily="monospace"
                    opacity={0.5}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 1 }}
                  >
                    CTRL_PT_A (320, 80)
                  </motion.text>
                  <motion.text
                    x="695"
                    y="525"
                    fill="#1F1F1F"
                    fontSize="8"
                    fontFamily="monospace"
                    opacity={0.5}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 1 }}
                  >
                    CTRL_PT_B (680, 520)
                  </motion.text>
                </g>
              )}

              {/* === 3. CROP MARKS & REGISTER === */}
              {currentSketch === "crops" && (
                <g>
                  {/* Center Calibration Target */}
                  <motion.circle
                    cx="500"
                    cy="300"
                    r="18"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />
                  <motion.line
                    x1="460"
                    y1="300"
                    x2="540"
                    y2="300"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />
                  <motion.line
                    x1="500"
                    y1="260"
                    x2="500"
                    y2="340"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />

                  {/* Top-Left Crop Marks */}
                  <motion.path
                    d="M 60,100 L 60,60 L 100,60"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.1 }}
                  />
                  {/* Top-Right Crop Marks */}
                  <motion.path
                    d="M 940,100 L 940,60 L 900,60"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.1 }}
                  />
                  {/* Bottom-Left Crop Marks */}
                  <motion.path
                    d="M 60,500 L 60,540 L 100,540"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.1 }}
                  />
                  {/* Bottom-Right Crop Marks */}
                  <motion.path
                    d="M 940,500 L 940,540 L 900,540"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.1 }}
                  />

                  <motion.text
                    x="500"
                    y="370"
                    fill="#1F1F1F"
                    fontSize="8"
                    fontFamily="monospace"
                    textAnchor="middle"
                    letterSpacing="2px"
                    opacity={0.4}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    ALIGNMENT_PLATE_V1.02 // SWISS_METRICS
                  </motion.text>
                </g>
              )}

              {/* === 4. ALIGNMENT GUIDES === */}
              {currentSketch === "guides" && (
                <g>
                  {/* Major Horizontal Axis */}
                  <motion.line
                    x1="40"
                    y1="220"
                    x2="960"
                    y2="220"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />

                  {/* Major Vertical Axis */}
                  <motion.line
                    x1="320"
                    y1="60"
                    x2="320"
                    y2="540"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />

                  {/* Grid divisions (cross marks) */}
                  <motion.path
                    d="M 315,120 L 325,120 M 315,320 L 325,320 M 315,420 L 325,420 M 120,215 L 120,225 M 520,215 L 520,225 M 720,215 L 720,225"
                    {...lineStyle}
                    opacity={0.4}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.3 }}
                  />

                  {/* Info Labels */}
                  <motion.text
                    x="330"
                    y="210"
                    fill="#1F1F1F"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                    opacity={0.5}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    INTERSECT (X: 320.00, Y: 220.00)
                  </motion.text>
                  <motion.text
                    x="330"
                    y="235"
                    fill="#1F1F1F"
                    fontSize="7"
                    fontFamily="monospace"
                    opacity={0.4}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    GRID_SNAP: 12px // ROT_LOCK: 0.00deg
                  </motion.text>
                </g>
              )}

              {/* === 5. LOGO GEOMETRY === */}
              {currentSketch === "logo" && (
                <g>
                  {/* Left Circle Arc */}
                  <motion.circle
                    cx="430"
                    cy="330"
                    r="55"
                    {...lineStyle}
                    strokeDasharray="3 3"
                    opacity={0.4}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />
                  <motion.path
                    d="M 375,330 A 55,55 0 0,1 485,330"
                    stroke="#1F1F1F"
                    strokeWidth={1.5}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.2 }}
                  />

                  {/* Right Circle Arc */}
                  <motion.circle
                    cx="570"
                    cy="330"
                    r="55"
                    {...lineStyle}
                    strokeDasharray="3 3"
                    opacity={0.4}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />
                  <motion.path
                    d="M 515,330 A 55,55 0 0,1 625,330"
                    stroke="#1F1F1F"
                    strokeWidth={1.5}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.2 }}
                  />

                  {/* Center-to-Center Construction Axis */}
                  <motion.line
                    x1="350"
                    y1="330"
                    x2="650"
                    y2="330"
                    {...lineStyle}
                    opacity={0.3}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={drawTransition}
                  />

                  {/* Vertical Center Guides */}
                  <motion.line
                    x1="430"
                    y1="250"
                    x2="430"
                    y2="410"
                    {...lineStyle}
                    opacity={0.3}
                    strokeDasharray="2 2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.3 }}
                  />
                  <motion.line
                    x1="570"
                    y1="250"
                    x2="570"
                    y2="410"
                    {...lineStyle}
                    opacity={0.3}
                    strokeDasharray="2 2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.3 }}
                  />

                  {/* Radius Dimension Lines */}
                  <motion.line
                    x1="430"
                    y1="330"
                    x2="468"
                    y2="290"
                    {...lineStyle}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ pathLength: 0 }}
                    transition={{ ...drawTransition, delay: 0.6 }}
                  />
                  <motion.circle
                    cx="468"
                    cy="290"
                    r="2"
                    fill="#1F1F1F"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ delay: 1 }}
                  />

                  <motion.text
                    x="475"
                    y="288"
                    fill="#1F1F1F"
                    fontSize="7"
                    fontFamily="monospace"
                    opacity={0.5}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 1.1 }}
                  >
                    R = 55.00px
                  </motion.text>

                  <motion.text
                    x="500"
                    y="400"
                    fill="#1F1F1F"
                    fontSize="8"
                    fontFamily="monospace"
                    textAnchor="middle"
                    letterSpacing="1px"
                    opacity={0.4}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 1 }}
                  >
                    BOZZIT_LOGOMARK // GEOMETRIC_CONSTRUCTION
                  </motion.text>
                </g>
              )}
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
    </div>
  );
}
