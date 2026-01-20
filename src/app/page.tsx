"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight, Code, Cpu, Globe, Database, Cloud, Terminal } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const PROJECTS = [
  {
    title: "VoteHub",
    description: "A full-stack web app for creating, managing, and participating in live polls with real-time results. It emphasizes ease of use, scalability, and secure voting.",
    tech: ["Node.js", "Express", "React", "PostgreSQL"],
    link: "https://github.com/noelregis718/Voting_app"
  },
  {
    title: "Novel AI",
    description: "A modern web application for AI detection and plagiarism checking. It leverages advanced AI models to help users verify the originality of their content.",
    tech: ["React", "Express", "Winston API", "Advanced LLMs"],
    link: "#"
  }
];

const EXPERIENCE = [
  {
    company: "Marquee Equity",
    role: "Investment Banking Fellow",
    location: "Delhi, India",
    date: "July 2025 – December 2025",
    description: "Assisted in capital raising for startups by conducting market research, preparing investor pitch decks, and supporting due diligence."
  },
  {
    company: "ZeTheta Algorithms Private Limited",
    role: "Team Lead",
    location: "Mumbai, India",
    date: "June 2025 – July 2025",
    description: "Coordinated task execution, ensured integration across all services, managed timelines, and verified all project components."
  },
  {
    company: "ZeTheta Algorithms Private Limited",
    role: "AI Engineer Intern",
    location: "Mumbai, India",
    date: "May 2025 – June 2025",
    description: "Led the design and integration of dynamic, role-based dashboards and live interview features, enhancing user experience."
  }
];

const SKILLS = [
  { category: "Frontend", items: ["JavaScript", "Tailwind", "React.js", "Next.js", "Angular"] },
  { category: "Backend & APIs", items: ["Node.js", "Express", "Python", "FastAPI", "WebSocket", "GraphQL"] },
  { category: "AI/ML Systems", items: ["OpenAI", "Claude", "Gemini", "RAG Pipelines", "LangChain"] },
  { category: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Nginx"] },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen px-6 md:px-12 lg:px-24 py-24 selection:bg-blue-100">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 md:px-12 lg:px-24 py-6 flex justify-between items-center ${scrolled ? "bg-white/80 backdrop-blur-md border-b border-gray-100" : "bg-transparent"}`}>
        <Link href="/" className="text-xl font-bold tracking-tighter">NR</Link>
        <div className="flex gap-8 text-sm font-medium text-gray-500">
          <Link href="#work" className="hover:text-black transition-colors">Work</Link>
          <Link href="#projects" className="hover:text-black transition-colors">Projects</Link>
          <Link href="#skills" className="hover:text-black transition-colors">Skills</Link>
          <a href="mailto:noel.regis04@gmail.com" className="hover:text-black transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mt-20 flex flex-col items-start max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-8">
            Hello, I&apos;m <br />
            <span className="text-blue-600">Noel Regis.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl leading-relaxed mb-10">
            Platform Engineer & Full-Stack Developer specializing in AI integration,
            scalable architectures, and premium user experiences.
            Currently based in Asansol, West Bengal.
          </p>
          <div className="flex gap-6">
            <a href="https://github.com/noelregis718" target="_blank" className="p-3 glass-card rounded-full hover:scale-110 transition-transform">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/noelregis" target="_blank" className="p-3 glass-card rounded-full hover:scale-110 transition-transform">
              <Linkedin size={24} />
            </a>
            <a href="mailto:noel.regis04@gmail.com" className="p-3 glass-card rounded-full hover:scale-110 transition-transform">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section id="work" className="mt-48">
        <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-12">Experience</h2>
        <div className="space-y-24">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="text-sm font-medium text-gray-400 w-48">{exp.date}</div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{exp.role}</h3>
                <div className="text-lg font-medium text-gray-600 mb-4">{exp.company} • {exp.location}</div>
                <p className="text-gray-500 max-w-xl leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mt-48">
        <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card rounded-[32px] p-8 group hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
                  {i === 0 ? <Globe size={24} /> : <Cpu size={24} />}
                </div>
                <a href={project.link} target="_blank" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowUpRight size={20} />
                </a>
              </div>
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-500 mb-8 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tag, j) => (
                  <span key={j} className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="mt-48 mb-48">
        <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-12">Expertise</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {SKILLS.map((skill, i) => (
            <div key={i}>
              <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
                {skill.category === "Frontend" && <Code size={16} />}
                {skill.category === "Backend & APIs" && <Terminal size={16} />}
                {skill.category === "AI/ML Systems" && <Cpu size={16} />}
                {skill.category === "Cloud & DevOps" && <Cloud size={16} />}
                {skill.category}
              </h3>
              <ul className="space-y-3">
                {skill.items.map((item, j) => (
                  <li key={j} className="text-gray-500 text-sm hover:text-black transition-colors cursor-default">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 pt-12 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>© 2026 Noel Regis. Built with passion and code.</div>
        <div className="flex gap-8">
          <a href="https://github.com/noelregis718" className="hover:text-black">GitHub</a>
          <a href="https://linkedin.com/in/noelregis" className="hover:text-black">LinkedIn</a>
          <a href="mailto:noel.regis04@gmail.com" className="hover:text-black">Email</a>
        </div>
      </footer>
    </main>
  );
}
