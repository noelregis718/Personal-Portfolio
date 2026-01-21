"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code, Cpu, Globe, Cloud, Terminal } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const PROJECTS = [
  {
    title: "VoteHub",
    description: "A full-stack web app for creating, managing, and participating in live polls with real-time results.",
    tech: ["Node.js", "Express", "React", "PostgreSQL"],
    link: "https://github.com/noelregis718/Voting_app"
  },
  {
    title: "Novel AI",
    description: "A modern web application for AI detection and plagiarism checking with advanced LLMs.",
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
    company: "ZeTheta Algorithms",
    role: "Team Lead",
    location: "Mumbai, India",
    date: "June 2025 – July 2025",
    description: "Coordinated task execution, ensured integration across all services, managed timelines, and verified all project components."
  },
  {
    company: "ZeTheta Algorithms",
    role: "AI Engineer Intern",
    location: "Mumbai, India",
    date: "May 2025 – June 2025",
    description: "Led the design and integration of dynamic, role-based dashboards and live interview features, enhancing user experience."
  }
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/20 selection:text-white pb-24">

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 ${scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 flex justify-between items-center">
          <Link href="/" className="text-lg md:text-2xl font-normal text-white hover:text-gray-300 transition-colors">Home</Link>
          <div className="flex gap-8 text-lg md:text-2xl font-normal text-white">
            <a href="mailto:noel.regis04@gmail.com" className="hover:text-gray-300 transition-colors">Email</a>
            <a href="https://linkedin.com/in/noelregis" target="_blank" className="hover:text-gray-300 transition-colors">LinkedIn</a>
            <a href="/resume.pdf" target="_blank" className="hover:text-gray-300 transition-colors">Resume</a>
            <Link href="#projects" className="hover:text-gray-300 transition-colors">Projects</Link>
            <Link href="/about-me" className="hover:text-gray-300 transition-colors">About me</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 md:px-20 pt-32 md:pt-48">

        {/* Intro Section */}
        <section className="flex flex-col gap-16 mb-32">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl font-normal leading-[1.1] tracking-tight max-w-4xl"
          >
            I&apos;m Noel, a product designer <br className="hidden md:block" />
            based in India, crafting thoughtful <br className="hidden md:block" />
            and creative solutions from 0 to 1.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-wrap gap-3"
          >
            <a href="mailto:noel.regis04@gmail.com" className="px-6 py-3 bg-[#007aff] text-white rounded-full font-medium text-sm hover:opacity-90 transition-opacity">
              Email
            </a>
            <a href="https://linkedin.com/in/noelregis" target="_blank" className="px-6 py-3 bg-[#1c1c1e] text-white rounded-full font-medium text-sm hover:bg-[#2c2c2e] transition-colors">
              LinkedIn
            </a>
            <a href="/resume.pdf" target="_blank" className="px-6 py-3 bg-[#1c1c1e] text-white rounded-full font-medium text-sm hover:bg-[#2c2c2e] transition-colors">
              Resume
            </a>
          </motion.div>

          {/* Video / Visual Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="w-full h-[400px] md:h-[600px] bg-[#0a0a0a] rounded-[24px] overflow-hidden relative border border-white/5"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-gray-600 font-medium">Visual / Video Placeholder</span>
            </div>
            {/* Gradient overlay to match the subtle depth in reference */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-32">
          <h2 className="text-3xl font-medium mb-12">Case studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-[#1c1c1e] rounded-[24px] aspect-[1.4] mb-6 overflow-hidden relative">
                  {/* Placeholder for project image */}
                  <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center text-gray-600">
                    {i === 0 ? <Globe size={48} opacity={0.5} /> : <Cpu size={48} opacity={0.5} />}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-medium group-hover:text-[#007aff] transition-colors">{project.title}</h3>
                  <p className="text-gray-400 text-base">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience / Awards Section */}
        <section id="work" className="mb-32">
          <h2 className="text-3xl font-medium mb-12">Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border-t border-white/10 pt-6"
              >
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-medium">{exp.role}</h3>
                  <span className="text-sm text-gray-500">{exp.date}</span>
                </div>
                <div className="text-white text-base mb-4">{exp.company}</div>
                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 text-gray-500 text-sm">
          <div>
            <span className="block text-white mb-4 md:mb-0">Pages</span>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="#work" className="hover:text-white transition-colors">About me</Link>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <span className="text-white block md:hidden mb-2">Contact</span>
            <a href="mailto:noel.regis04@gmail.com" className="hover:text-white transition-colors">Email</a>
            <a href="https://linkedin.com/in/noelregis" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="/resume.pdf" target="_blank" className="hover:text-white transition-colors">Resume</a>
          </div>
        </footer>

      </div>
    </main>
  );
}
