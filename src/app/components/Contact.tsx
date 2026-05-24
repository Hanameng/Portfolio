import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Mail, Github, Facebook, Instagram} from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "gentrolizo.hannahmay2@gmail.com",
      href: "mailto:gentrolizo.hannahmay2@gmail.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/hanameng",
      href: "https://github.com/hanameng",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "hannahmay.dev",
      href: "https://www.instagram.com/hanamenggg/",
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "Connect with me",
      href: "https://www.facebook.com/hannah.may.gentrolizo",
    },
  ];

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-32 relative"
    >
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#8FB6D8]/30 to-[#5F86A6]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#5F86A6]/20 to-[#243A5E]/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Main Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl bg-white/50 backdrop-blur-xl border border-white/60 shadow-2xl p-8 lg:p-12 overflow-hidden"
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5" />

          <div className="relative space-y-8"/>
            {/* Header */}
            <div className="text-center space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl lg:text-5xl text-[#243A5E]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Let's Build Something Meaningful Together
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-[#5F86A6]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Feel free to reach out through any of the following channels
              </motion.p>
            </div>

            {/* Contact Links Grid */}
            <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="group relative flex items-center gap-4 p-4 lg:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/80 shadow-lg hover:shadow-xl hover:bg-white/80 transition-all hover:scale-[1.02]"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8FB6D8] to-[#5F86A6] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <link.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-xs uppercase tracking-wider text-[#5F86A6] mb-1"
                      style={{ fontFamily: "Manrope, sans-serif" }}
                    >
                      {link.label}
                    </div>
                    <div
                      className="text-sm text-[#243A5E] truncate"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {link.value}
                    </div>
                  </div>

                  {/* Arrow icon on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg
                      className="w-5 h-5 text-[#5F86A6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                </motion.a>
              ))}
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

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-[#5F86A6]" style={{ fontFamily: "Inter, sans-serif" }}>
            Designed & Built with passion by{" "}
            <span className="text-[#243A5E]" style={{ fontFamily: "Playfair Display, serif" }}>
              Hannah May R. Gentrolizo
            </span>
          </p>
          <p className="text-sm text-[#5F86A6] mt-2" style={{ fontFamily: "Manrope, sans-serif" }}>
            © 2026 All rights reserved
          </p>
        </motion.div>
      </div>
    </div>
  );
}
