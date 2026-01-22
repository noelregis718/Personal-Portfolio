"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code, Cpu, Globe, Cloud, Terminal, Lightbulb, Monitor, Palette, Server, Database, Box, GitBranch, Hexagon, Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Footer } from "@/components/ui/footer";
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
    date: "JUL 2025 – DEC 2025",
    description: "Assisted in capital raising for startups by conducting market research, preparing investor pitch decks, and supporting due diligence and financial modeling for client mandates."
  },
  {
    company: "ZeTheta Algorithms",
    role: "Team Lead & AI Engineer Intern",
    location: "Mumbai, India",
    date: "MAY 2025 – JUL 2025",
    description: "Coordinated task execution, ensured integration across all services and dashboards, managed timelines, and verified project components. Led the design and integration of dynamic, role-based dashboards and live interview features, enhancing user experience and real-time data flow."
  },

  {
    company: "RDCC",
    role: "Platform Engineer Intern",
    location: "Gurugram, India",
    date: "APR 2025 – MAY 2025",
    description: "Unified coding on clouds for LLMs, Designing and Optimizing Platform Systems."
  },
  {
    company: "Cybtree",
    role: "AI Engineer Intern",
    location: "Noida, India",
    date: "MAR 2025 – APR 2025",
    description: "Developing an automated attack surface monitoring tool using AI based risk analysis."
  }
];

const PROCESS = [
  {
    title: "Research & Ideation",
    step: "01",
    description: "I start by understanding your brand, audience, and goals gathering insights and sparking ideas that will shape the foundation of the design.",
    icon: Lightbulb,
    color: "bg-[#f3ffe3]"
  },
  {
    title: "Concept Development",
    step: "02",
    description: "I start by understanding your brand, audience, and goals gathering insights and sparking ideas that will shape the foundation of the design.",
    icon: Monitor,
    color: "bg-[#fde4f9]"
  },
  {
    title: "Prototyping & Testing",
    step: "03",
    description: "I start by understanding your brand, audience, and goals gathering insights and sparking ideas that will shape the foundation of the design.",
    icon: Palette,
    color: "bg-[#ffeeeb]"
  }
];

const TECH_STACK = [
  { name: "JavaScript", icon: Code },
  { name: "React", icon: Code },
  { name: "Node.js", icon: Server },
  { name: "Python", icon: Code },
  { name: "PostgreSQL", icon: Database },
  { name: "AWS", icon: Cloud },
  { name: "Docker", icon: Box },
  { name: "Git", icon: GitBranch },
  { name: "Tailwind", icon: Palette },
  { name: "MongoDB", icon: Database },
  { name: "Express", icon: Server },
  { name: "HTML/CSS", icon: Code }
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
          <h2 className="text-3xl font-medium mb-12">Work showcase</h2>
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

        {/* Experience Section */}
        <section id="work" className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Left Column: Header & Intro */}
            <div className="lg:col-span-1">
              <h2 className="text-4xl md:text-5xl font-medium mb-6">My experiences</h2>
              <p className="text-gray-400 leading-relaxed mb-8 max-w-sm">
                I have had the pleasure to work with companies across a variety of industries.
                I&apos;m always interested in new, exciting and challenging adventures.
              </p>
              <Link
                href="/about-me"
                className="inline-block px-8 py-3 border border-white text-white rounded-xl font-medium hover:bg-white hover:text-black transition-colors"
              >
                More About Me
              </Link>
            </div>

            {/* Right Column: Timeline */}
            <div className="lg:col-span-2 relative">
              <div className="flex flex-col gap-0">
                {EXPERIENCE.map((exp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative flex flex-row items-stretch gap-3 md:gap-4"
                  >
                    {/* Date Column - Fixed width */}
                    <div className="w-[8.5rem] flex-shrink-0 text-right pt-[5px]">
                      <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase whitespace-nowrap block">
                        {exp.date}
                      </span>
                    </div>

                    {/* Timeline Dot Column */}
                    <div className="flex flex-col items-center pt-[6px]">
                      {/* Dot - slightly lower to center with text-10px and text-xl cap height */}
                      <div className="w-3 h-3 rounded-full bg-black border-2 border-white flex-shrink-0 z-10" />

                      {/* Line with gap - only if not last item */}
                      {i !== EXPERIENCE.length - 1 && (
                        <div className="w-[1px] bg-white flex-grow mt-3 mb-[6px]" />
                      )}
                    </div>

                    {/* Content Column */}
                    <div className="flex-1 pt-0 pb-8">
                      <h3 className="text-xl font-medium mb-1 leading-none">{exp.role} at {exp.company}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed mt-2">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Process Section */}
        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-medium max-w-2xl leading-[1.1]">
              My workflow is centered around being highly productive.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROCESS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`${item.color} rounded-[24px] p-6 flex flex-col justify-between group border-2 border-[#1d1d1d] relative overflow-hidden`}
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-full border-2 border-[#1d1d1d] flex items-center justify-center text-[#1d1d1d] bg-white transition-all duration-300">
                    <item.icon size={32} strokeWidth={1.5} />
                  </div>
                  <span className="text-xl font-medium text-[#1d1d1d]">{item.step}.</span>
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-medium mb-4 leading-tight text-[#1d1d1d]">{item.title}</h3>
                  <p className="text-[#1d1d1d] text-xl md:text-2xl leading-tight opacity-80">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>


        {/* Tech Stack Marquee Section */}
        <section className="mb-32 w-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center mb-10"
          >
            <p className="text-white/60 text-lg font-medium">Tools that power my every day:</p>
          </motion.div>

          <div className="relative w-full max-w-[100vw] overflow-hidden"
            style={{ maskImage: "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 12.5%, rgba(0,0,0,1) 87.5%, rgba(0,0,0,0) 100%)", WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 12.5%, rgba(0,0,0,1) 87.5%, rgba(0,0,0,0) 100%)" }}>
            <motion.div
              className="flex gap-12 w-max"
              animate={{ x: "-50%" }}
              transition={{
                duration: 20,
                ease: "linear",
                repeat: Infinity
              }}
            >
              {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                <div key={i} className="flex items-center gap-2 group cursor-default">
                  <div className="text-2xl font-bold font-sans text-white">{tech.name}</div>
                  <tech.icon size={24} className="text-white opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        {/* Footer */}
        <Footer
          logo={<Hexagon className="h-10 w-10 text-white" />}
          brandName="Noel Regis"
          socialLinks={[
            {
              icon: <Github className="h-5 w-5" />,
              href: "https://github.com/noelregis718",
              label: "GitHub",
            },
            {
              icon: <Linkedin className="h-5 w-5" />,
              href: "https://linkedin.com/in/noel-regis",
              label: "LinkedIn",
            },
            {
              icon: <Mail className="h-5 w-5" />,
              href: "mailto:noel.regis04@gmail.com",
              label: "Email",
            },
          ]}
          mainLinks={[
            { href: "/", label: "Home" },
            { href: "#projects", label: "Projects" },
            { href: "/about-me", label: "About Me" },
          ]}
          legalLinks={[
            { href: "/privacy", label: "Privacy" },
            { href: "/terms", label: "Terms" },
          ]}
          copyright={{
            text: "© 2026 Noel Regis",
            license: "All rights reserved",
          }}
        />

      </div>
    </main>
  );
}
