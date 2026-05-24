import { motion } from 'motion/react';

interface NavigationProps {
  activeSection: string;
}

export default function Navigation({ activeSection }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'technologies', label: 'Technologies' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="relative">
        {/* Glassmorphism background */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-xl rounded-full border border-white/60 shadow-2xl" />

        <div className="relative flex items-center gap-1 px-6 py-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="relative px-5 py-2 group"
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute inset-0 bg-gradient-to-r from-[#8FB6D8]/50 to-[#5F86A6]/50 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={`relative z-10 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'text-[#243A5E]'
                    : 'text-[#5F86A6] group-hover:text-[#243A5E]'
                }`}
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
