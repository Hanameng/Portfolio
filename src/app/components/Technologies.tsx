import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import {
  Code2,
  FileJson,
  Palette,
  Globe,
  Scissors,
  Code,
  Braces,
  GitBranch,
  Github,
  Figma,
  PenTool,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Technology {
  name: string;
  icon: LucideIcon;
  position: { x: number; y: number };
}

export default function Technologies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredTech, setHoveredTech] = useState<string | null>(
    null,
  );

  const technologies: Technology[] = [
    { name: "React", icon: Code2, position: { x: 20, y: 20 } },
    {
      name: "JavaScript",
      icon: FileJson,
      position: { x: 70, y: 15 },
    },
    {
      name: "Tailwind CSS",
      icon: Palette,
      position: { x: 35, y: 35 },
    },
    { name: "HTML/CSS", icon: Globe, position: { x: 15, y: 50 } },
    { name: "Python", icon: Code, position: { x: 35, y: 65 } },
    { name: "C++", icon: Braces, position: { x: 65, y: 70 } },
    {
      name: "Git",
      icon: GitBranch,
      position: { x: 25, y: 90 },
    },
    {
      name: "GitHub",
      icon: Github,
      position: { x: 75, y: 90 },
    },
    { name: "Figma", icon: Figma, position: { x: 50, y: 50 } },
    {
      name: "Canva",
      icon: PenTool,
      position: { x: 55, y: 25 },
    },
  ];

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-32 relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#8FB6D8]/20 to-[#5F86A6]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#5F86A6]/20 to-[#243A5E]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 space-y-6"
        >
          <span
            className="text-[#5F86A6] uppercase tracking-wider text-sm"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            My Digital Arsenal
          </span>
          <h2
            className="text-5xl lg:text-7xl text-[#243A5E] leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Technologies Behind My Work
          </h2>
          <p
            className="text-xl text-[#5F86A6] max-w-2xl mx-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Tools and technologies I use to design and develop digital experiences.
          </p>
        </motion.div>

        {/* Technology Constellation */}
        <div className="relative h-[600px] lg:h-[700px]">
          {/* Connection lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
          >
            {technologies.map((tech, i) => {
              if (i < technologies.length - 1) {
                const nextTech = technologies[i + 1];
                return (
                  <motion.line
                    key={`line-${i}`}
                    x1={`${tech.position.x}%`}
                    y1={`${tech.position.y}%`}
                    x2={`${nextTech.position.x}%`}
                    y2={`${nextTech.position.y}%`}
                    stroke="url(#gradient)"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      isInView
                        ? { pathLength: 1, opacity: 0.3 }
                        : {}
                    }
                    transition={{
                      duration: 1.5,
                      delay: i * 0.1,
                    }}
                  />
                );
              }
              return null;
            })}
            <defs>
              <linearGradient
                id="gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#8FB6D8" />
                <stop offset="100%" stopColor="#5F86A6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Technology Nodes */}
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              className="absolute"
              style={{
                left: `${tech.position.x}%`,
                top: `${tech.position.y}%`,
                transform: "translate(-50%, -50%)",
                zIndex: 2,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 200,
              }}
              onMouseEnter={() => setHoveredTech(tech.name)}
              onMouseLeave={() => setHoveredTech(null)}
            >
              <motion.div
                className="relative group cursor-pointer"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3 + index * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                }}
                whileHover={{ scale: 1.2, zIndex: 10 }}
              >
                {/* Glow effect on hover */}
                {hoveredTech === tech.name && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#8FB6D8] to-[#5F86A6] rounded-3xl blur-xl opacity-60"
                    initial={{ scale: 0 }}
                    animate={{ scale: 2 }}
                    transition={{ duration: 0.3 }}
                  />
                )}

                {/* Main node */}
                <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-2xl flex flex-col items-center justify-center gap-2 p-4 transition-all group-hover:bg-white/60 group-hover:shadow-3xl">
                  {/* Icon */}
                  <tech.icon
                    className="w-10 h-10 lg:w-12 lg:h-12 text-[#5F86A6] group-hover:text-[#243A5E] transition-colors"
                    strokeWidth={1.5}
                  />

                  {/* Name */}
                  <div
                    className="text-xs lg:text-sm text-[#243A5E] text-center leading-tight"
                    style={{
                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    {tech.name}
                  </div>

                  {/* Floating particles around node */}
                  {hoveredTech === tech.name &&
                    [...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1.5 h-1.5 bg-gradient-to-r from-[#8FB6D8] to-[#5F86A6] rounded-full"
                        style={{
                          top: "50%",
                          left: "50%",
                        }}
                        animate={{
                          x: [
                            0,
                            Math.cos((i * Math.PI * 2) / 6) *
                              60,
                          ],
                          y: [
                            0,
                            Math.sin((i * Math.PI * 2) / 6) *
                              60,
                          ],
                          opacity: [1, 0],
                          scale: [1, 0],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                </div>

                {/* Connection pulse effect */}
                {hoveredTech === tech.name && (
                  <motion.div
                    className="absolute inset-0 rounded-3xl border-2 border-[#5F86A6]"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          ))}

          {/* Floating abstract shapes */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`shape-${i}`}
              className="absolute w-20 h-20 border border-white/30 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear",
                delay: i * 2,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}