import image_Screenshot_2026_05_24_151054_removebg_preview_1 from '@/imports/Screenshot_2026-05-24_151054-removebg-preview-1.png'
import image_Blue_Aesthetic_Color_Palette___Calm___Dreamy_Tones from '@/imports/Blue_Aesthetic_Color_Palette___Calm___Dreamy_Tones.jpg'
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-32 relative">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Side - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-8"
        >
          {/* Small label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/80"
          >
            <Sparkles className="w-4 h-4 text-[#5F86A6]" />
            <span className="text-sm text-[#5F86A6]" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Frontend Developer • UI Designer
            </span>
          </motion.div>

          <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.4 }}
  className="flex justify-center"
>
  <div className="relative">
    <img
      src={image_Screenshot_2026_05_24_151054_removebg_preview_1}
      alt="Hannah May R. Gentrolizo"
      className="w-72 h-72 lg:w-96 lg:h-96 object-cover rounded-2xl shadow-2xl"
    />

    {/* soft glow background */}
    <div className="absolute inset-0 -z-10 blur-2xl bg-gradient-to-r from-[#8FB6D8]/30 to-[#5F86A6]/30 rounded-2xl scale-110" />
  </div>
</motion.div>

          {/* Supporting Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl lg:text-2xl text-[#5F86A6] leading-relaxed max-w-2xl space-y-2"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <div>
              <span className="text-[#243A5E] font-semibold">
                Hannah May R. Gentrolizo
              </span>
            </div>
            <div>Bachelor of Science in Computer Science</div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToProjects}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#5F86A6] to-[#243A5E] text-white rounded-full overflow-hidden transition-all hover:shadow-2xl hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
                View My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#243A5E] to-[#5F86A6]"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>

            <button
              onClick={scrollToContact}
              className="group px-8 py-4 bg-white/60 backdrop-blur-sm border-2 border-[#5F86A6] text-[#5F86A6] rounded-full transition-all hover:bg-[#5F86A6] hover:text-white hover:shadow-xl hover:scale-105"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Let's Connect
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side - Floating Visual Elements */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          className="relative h-[600px] hidden lg:block"
        >
          {/* Main floating card */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-80 h-96 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-2xl p-6 overflow-hidden"
            animate={{
              y: [0, -20, 0],
              rotate: [-2, 2, -2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="space-y-4">
              <div className="h-8 w-32 bg-gradient-to-r from-[#8FB6D8] to-[#5F86A6] rounded-lg" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-[#CFE3F1] rounded" />
                <div className="h-4 w-4/5 bg-[#CFE3F1] rounded" />
                <div className="h-4 w-3/5 bg-[#CFE3F1] rounded" />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="h-20 bg-gradient-to-br from-[#8FB6D8]/50 to-[#5F86A6]/50 rounded-xl" />
                <div className="h-20 bg-gradient-to-br from-[#5F86A6]/50 to-[#243A5E]/50 rounded-xl" />
              </div>
            </div>
          </motion.div>

          {/* Secondary floating card */}
          <motion.div
            className="absolute top-1/2 right-1/4 w-64 h-32 rounded-2xl bg-white/30 backdrop-blur-lg border border-white/50 shadow-xl p-4"
            animate={{
              y: [0, 15, 0],
              rotate: [3, -3, 3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8FB6D8] to-[#5F86A6]" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-full bg-[#CFE3F1] rounded" />
                <div className="h-3 w-2/3 bg-[#CFE3F1] rounded" />
              </div>
            </div>
          </motion.div>

          {/* Code snippet card */}
          <motion.div
            className="absolute bottom-1/4 left-0 w-56 h-40 rounded-2xl bg-[#243A5E]/80 backdrop-blur-lg border border-white/20 shadow-2xl p-4 overflow-hidden"
            animate={{
              y: [0, -15, 0],
              rotate: [-3, 3, -3],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
          >
            <div className="space-y-2 font-mono text-xs">
              <div className="text-[#8FB6D8]">&lt;div className=&quot;</div>
              <div className="text-[#CFE3F1] pl-4">flex items-center</div>
              <div className="text-[#8FB6D8]">&quot;&gt;</div>
              <div className="text-[#CFE3F1] pl-4">&lt;Component /&gt;</div>
              <div className="text-[#8FB6D8]">&lt;/div&gt;</div>
            </div>
          </motion.div>

          {/* Floating dots */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-[#8FB6D8] to-[#5F86A6] rounded-full"
              style={{
                top: `${20 + i * 10}%`,
                left: `${10 + i * 8}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
