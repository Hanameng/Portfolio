import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  gradient: string;
  features: string[];
  liveUrl: string;
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const projects: Project[] = [
    {
      title: "Centsible",
      description:
        "A personal finance tracking system that allows users to monitor expenses and manage budgeting efficiently",
      technologies: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "Chart.js",
      ],
      gradient: "from-[#8FB6D8] to-[#5F86A6]",
      features: [
        "Real-time expense tracking",
        "Interactive budget visualization",
        "Category-based analytics",
        "Financial goal setting",
      ],
      liveUrl: "https://centsible-app-j6a9.vercel.app/",
    },
    {
      title: "Lumiere Lens",
      description:
        "An elegant photography booking platform that connects photographers with clients through a seamless, visually stunning experience.",
      technologies: [
        "React",
        "Tailwind CSS",
        "TypeScript",
        "Framer Motion",
      ],
      gradient: "from-[#5F86A6] to-[#243A5E]",
      features: [
        "Portfolio showcase system",
        "Booking calendar integration",
        "Client management dashboard",
        "Image gallery with filters",
      ],
      liveUrl: "https://lumierelens.web.app/",
    },
    {
      title: "CapSort",
      description:
        "A comprehensive capstone project management system designed to streamline the sorting, archiving, and retrieval of academic research.",
      technologies: ["React", "Python", "CSS3", "Database"],
      gradient: "from-[#243A5E] to-[#5F86A6]",
      features: [
        "Advanced search & filtering",
        "Document categorization",
        "Archive management",
        "User role permissions",
      ],
      liveUrl: "https://capsortustpcdo.vercel.app/",
    },
    {
      title: "Aureva",
      description:
        "A student-focused job platform that helps working students find flexible job opportunities that match their schedules, skills, and academic responsibilities.",
      technologies: ["PHP", "Javascript"],
      gradient: "from-[#243A5E] to-[#5F86A6]",
      features: [
        "Advanced search & filtering",
        "Document categorization",
        "Archive management",
        "User role permissions",
      ],
      liveUrl: "https://aureva.kaisen.cloud/",
    },
    {
      title: "TaskFlow",
      description:
        "Task management application built for students to organize assignments, projects, and academic responsibilities with ease.",
      technologies: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "Local Storage",
      ],
      gradient: "from-[#8FB6D8] to-[#243A5E]",
      features: [
        "Drag & drop task organization",
        "Priority-based sorting",
        "Due date reminders",
        "Progress tracking",
      ],
      liveUrl: "https://student-task-tracker-gamma.vercel.app/",
    },
  ];

  return (
    <div ref={ref} className="min-h-screen px-6 py-32">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24 space-y-6"
        >
          <span
            className="text-[#5F86A6] uppercase tracking-wider text-sm"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Projects
          </span>
          <h2
            className="text-5xl lg:text-7xl text-[#243A5E] leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Feature Projects
          </h2>
          <p
            className="text-xl text-[#5F86A6] max-w-2xl mx-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            A selected collection of my projects and design
            work.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: Project;
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-full"
    >
      {/* Glow effect */}
      <div
        className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
      />

      {/* Card container */}
      <div className="relative h-full rounded-2xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-lg overflow-hidden transition-all group-hover:shadow-xl">
        {/* Content */}
        <div className="relative flex flex-col h-full">
          {/* Simplified Mockup */}
          <div
            className={`h-32 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
          >
            <div className="w-12 h-12 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <div className="w-6 h-6 bg-white/40 rounded-lg" />
            </div>
          </div>

          {/* Project Info */}
          <div className="flex-1 p-4 space-y-3">
            {/* Title */}
            <h3
              className="text-xl text-[#243A5E] group-hover:text-[#5F86A6] transition-colors"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p
              className="text-xs text-[#5F86A6] leading-relaxed line-clamp-2"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <div
                  key={tech}
                  className="px-2.5 py-1 rounded-full bg-white/50 backdrop-blur-sm border border-white/60 text-xs text-[#243A5E]"
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="p-4 pt-0 flex gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <button
                className="group/btn w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-[#5F86A6] to-[#243A5E] text-white rounded-full transition-all hover:shadow-lg hover:scale-105 text-xs"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                View
                <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
              </button>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}