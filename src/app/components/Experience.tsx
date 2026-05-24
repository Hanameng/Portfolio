import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  Briefcase,
  Users,
  Calendar,
} from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const experience = {
    organization: "Google Developer Student Club USTP",
    role: "Project Coordinator",
    period: "2023 – 2024",
    achievements: [
      {
        icon: Users,
        title: "Team Leadership",
        description:
          "Led cross-functional teams to deliver impactful community projects",
      },
      {
        icon: Briefcase,
        title: "Project Organization",
        description:
          "Coordinated multiple tech initiatives and workshops for student developers",
      },
      {
        icon: Calendar,
        title: "Event Collaboration",
        description:
          "Organized and executed technical events reaching 200+ students",
      },
    ],
  };

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-32 relative"
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-[#8FB6D8]/20 to-[#5F86A6]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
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
            Journey
          </span>
          <h2
              className="text-5xl lg:text-6xl text-[#243A5E] leading-tight"
              style={{ fontFamily: "Playfair Display, serif" }}
          >
            Experience & Leadership
          </h2>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#8FB6D8] via-[#5F86A6] to-[#243A5E] transform md:-translate-x-1/2" />

          {/* Main experience card */}
          <div className="relative pl-12 md:pl-0">
            {/* Timeline dot */}
            <motion.div
              className="absolute left-0 md:left-1/2 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#8FB6D8] to-[#5F86A6] border-4 border-[#EDF4FA] transform md:-translate-x-1/2"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {/* Pulsing ring */}
              <motion.div
                className="absolute inset-0 rounded-full bg-[#8FB6D8]"
                animate={{
                  scale: [1, 2, 2],
                  opacity: [0.5, 0, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            </motion.div>

            {/* Content */}
            <div className="md:ml-12 lg:ml-16">
              <motion.div
                className="relative rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-2xl p-8 lg:p-10 overflow-hidden group hover:shadow-3xl transition-all"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#8FB6D8]/0 to-[#5F86A6]/0 group-hover:from-[#8FB6D8]/5 group-hover:to-[#5F86A6]/5 transition-all duration-500" />

                <div className="relative space-y-6">
                  {/* Header */}
                  <div className="space-y-3">
                    {/* Period badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#8FB6D8]/30 to-[#5F86A6]/30 border border-white/60">
                      <Calendar className="w-4 h-4 text-[#243A5E]" />
                      <span
                        className="text-sm text-[#243A5E]"
                        style={{
                          fontFamily: "Manrope, sans-serif",
                        }}
                      >
                        {experience.period}
                      </span>
                    </div>

                    {/* Role */}
                    <h3
                      className="text-3xl lg:text-4xl text-[#243A5E]"
                      style={{
                        fontFamily: "Playfair Display, serif",
                      }}
                    >
                      {experience.role}
                    </h3>

                    {/* Organization */}
                    <p
                      className="text-xl text-[#5F86A6]"
                      style={{
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {experience.organization}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-[#5F86A6]/30 to-transparent" />

                  {/* Achievements Grid */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {experience.achievements.map(
                      (achievement, index) => (
                        <motion.div
                          key={achievement.title}
                          initial={{ opacity: 0, y: 20 }}
                          animate={
                            isInView ? { opacity: 1, y: 0 } : {}
                          }
                          transition={{
                            duration: 0.5,
                            delay: 0.7 + index * 0.1,
                          }}
                          className="group/card relative"
                        >
                          <div className="relative p-6 rounded-2xl bg-white/30 backdrop-blur-sm border border-white/50 hover:bg-white/50 transition-all">
                            {/* Icon */}
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8FB6D8] to-[#5F86A6] flex items-center justify-center mb-4 group-hover/card:scale-110 transition-transform">
                              <achievement.icon className="w-6 h-6 text-white" />
                            </div>

                            {/* Content */}
                            <h4
                              className="text-lg text-[#243A5E] mb-2"
                              style={{
                                fontFamily:
                                  "Manrope, sans-serif",
                              }}
                            >
                              {achievement.title}
                            </h4>
                            <p
                              className="text-sm text-[#5F86A6] leading-relaxed"
                              style={{
                                fontFamily: "Inter, sans-serif",
                              }}
                            >
                              {achievement.description}
                            </p>
                          </div>
                        </motion.div>
                      ),
                    )}
                  </div>
                </div>

                {/* Floating accent */}
                <motion.div
                  className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#8FB6D8]/20 to-[#5F86A6]/20 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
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
        </motion.div>

        {/* Additional decorative elements */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-[#8FB6D8] to-[#5F86A6] rounded-full"
            style={{
              top: `${30 + i * 20}%`,
              left: `${10 + i * 30}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </div>
  );
}