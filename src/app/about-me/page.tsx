"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import RotatingEarth from "@/components/ui/wireframe-dotted-globe";
import BookCard from "@/components/ui/book-card";

export default function AboutMe() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8 }
    };

    return (
        <main className="min-h-screen bg-black text-white selection:bg-white/20 selection:text-white pb-24">
            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 ${scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"}`}>
                <div className="max-w-[1400px] mx-auto px-6 md:px-20 flex justify-between items-center">
                    <Link href="/" className="text-lg md:text-2xl font-normal text-white hover:text-gray-300 transition-colors">Home</Link>
                    <div className="flex gap-8 text-lg md:text-2xl font-normal text-white">
                        <a href="mailto:noel.regis04@gmail.com" className="hover:text-gray-300 transition-colors">Email</a>
                        <a href="https://linkedin.com/in/noelregis" target="_blank" className="hover:text-gray-300 transition-colors">LinkedIn</a>
                        <Link href="/#projects" className="hover:text-gray-300 transition-colors">Projects</Link>
                        <Link href="/about-me" className="hover:text-gray-300 transition-colors">About me</Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-[1400px] mx-auto px-6 md:px-20 pt-32 md:pt-40 flex flex-col gap-32">

                <div className="flex flex-col gap-16 pb-56">
                    {/* Intro Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12">
                        <motion.div
                            initial="initial"
                            animate="animate"
                            variants={fadeInUp}
                            className="flex flex-col gap-6 max-w-5xl"
                        >
                            <h1 className="text-2xl md:text-4xl font-medium tracking-tight">About me</h1>

                            <div className="flex gap-4">
                                <Image
                                    src="/indian-flag.png"
                                    alt="Indian Flag"
                                    width={42}
                                    height={36}
                                    className="rounded shadow-lg"
                                />
                            </div>

                            <div className="flex flex-col gap-6 text-xl md:text-2xl leading-[1.2] font-normal">
                                <p>
                                    <span className="text-[#999999]">
                                        {["AI", "Solutions", "Architect", "with", "a", "background", "in", "engineering.", "Grew", "up", "in", "India", "building", "websites", "and\u00A0eventually", "moved", "into", "platform", "engineering", "before", "finding", "my", "lane", "in\u00A0AI", "and", "intelligent", "systems."].map((word, i) => (
                                            <span key={i}>
                                                <span style={{ display: "inline-block", willChange: "transform" }}>{word}</span>
                                                {" "}
                                            </span>
                                        ))}
                                    </span>
                                </p>
                                <p>
                                    <span className="text-[#999999]">
                                        {["I", "love", "pushing", "boundaries", "by", "exploring", "new", "technologies,", "whether", "it\u00A0is\u00A0machine", "learning", "or\u00A0building", "scalable", "cloud", "systems."].map((word, i) => (
                                            <span key={i}>
                                                <span style={{ display: "inline-block", willChange: "transform" }}>{word}</span>
                                                {" "}
                                            </span>
                                        ))}
                                    </span>
                                </p>
                            </div>
                        </motion.div>

                        <div className="hidden lg:flex items-center justify-end min-h-[500px] overflow-visible lg:-mr-[150px] xl:-mr-[450px] lg:-mt-32 xl:-mt-40">
                            <RotatingEarth width={1000} height={800} />
                        </div>
                    </div>

                    {/* Fun Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12"
                    >
                        <div className="flex flex-col gap-6 max-w-xl">
                            <h2 className="text-2xl md:text-3xl font-medium">Fun</h2>
                            <div className="text-lg md:text-xl text-gray-400 leading-relaxed">
                                I love exploring the world through hiking and trying out new recipes in the kitchen. I'm passionate about football and enjoy playing online FIFA competitions. I also have a passion for extreme sports like parachuting and rope jumping.
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Contribution Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-64"
                >
                    <div className="flex flex-col gap-6 max-w-xl">
                        <h2 className="text-2xl md:text-3xl font-medium">Contribution</h2>
                        <div className="text-lg md:text-xl text-gray-400 leading-relaxed">
                            I love sharing my knowledge by speaking at design conferences, challenging my skills by participating in hackathons, and judging design awards.
                        </div>
                    </div>
                </motion.div>


                {/* Favorites Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col gap-12"
                >
                    <h2 className="text-2xl md:text-3xl font-medium">Favorites and recent reads</h2>

                    <div className="grid grid-cols-3 md:grid-cols-6 gap-8 md:gap-12">
                        {[
                            { title: "Creativity, Inc.", author: "Ed Catmull, Amy Wallace", img: "https://framerusercontent.com/images/qtMXPP0Xqzl6oejKcOHoIHFtXA.jpg" },
                            { title: "We Were Dreamers", author: "Simu Liu", img: "https://framerusercontent.com/images/CzbKjiMVkkifp8Cex2F0QGjR9c.jpg" },
                            { title: "High output management", author: "Andrew Grove", img: "https://framerusercontent.com/images/mh2wXovjbsaDC5LDqUgSzYKK8.jpg" },
                            { title: "Open Borders", author: "Bryan Caplan", img: "https://framerusercontent.com/images/3m4Uk21Ofr5lucbHdviCtq6VtY.jpg" },
                            { title: "Don't Make Me Think", author: "Steve Krug", img: "https://framerusercontent.com/images/UUUyYEwrt5E5WsZl7HmA33IW4.jpg" },
                            { title: "Solving Product Design Exercises", author: "Artiom Dashinsky", img: "https://framerusercontent.com/images/UbIlHKwYxLPUh9XynIJOnxluNKM.jpg" },
                        ].map((book, i) => (
                            <BookCard key={i} {...book} />
                        ))}
                    </div>
                </motion.div>

            </div>
        </main>
    );
}
