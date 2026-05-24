import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Award, Code, Palette } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { label: "Projects Built", value: "6", icon: Code },
    { label: "Technologies", value: "10+", icon: Palette },
    { label: "Years Experience", value: "2", icon: Award },
  ];

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-32"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-[#5F86A6] uppercase tracking-wider text-sm"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Get to know me
          </span>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2
              className="text-5xl lg:text-6xl text-[#243A5E] leading-tight"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Crafting Digital Experiences with Purpose
            </h2>

            <div
              className="space-y-4 text-lg text-[#5F86A6]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <p>
                I'm{" "}
                <span className="text-[#243A5E] font-semibold">
                  Hannah May R. Gentrolizo
                </span>
                , a Computer Science student intersted on
                Frontend Development and UI Design.
              </p>

              <p>
                I enjoy building clean, user-friendly interfaces
                that balance aesthetics and functionality. My
                experience includes working on student projects
                and collaborating in tech communities, where I
                continue to learn and improve my craft through
                real-world problem solving.
              </p>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.6 + index * 0.1,
                }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-xl transition-all hover:shadow-2xl hover:scale-[1.02]">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#8FB6D8]/0 to-[#5F86A6]/0 group-hover:from-[#8FB6D8]/10 group-hover:to-[#5F86A6]/10 transition-all duration-500" />

                  <div className="relative flex items-center gap-6">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8FB6D8] to-[#5F86A6] flex items-center justify-center shadow-lg">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div
                        className="text-4xl lg:text-5xl text-[#243A5E] mb-1"
                        style={{
                          fontFamily: "Playfair Display, serif",
                        }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="text-[#5F86A6] text-sm uppercase tracking-wider"
                        style={{
                          fontFamily: "Manrope, sans-serif",
                        }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Decorative floating element */}
            <motion.div
              className="absolute -right-20 top-1/2 w-40 h-40 bg-gradient-to-br from-[#8FB6D8]/20 to-[#5F86A6]/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}