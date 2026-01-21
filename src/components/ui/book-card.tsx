"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface BookCardProps {
    title: string;
    author: string;
    img: string;
}

export default function BookCard({ title, author, img }: BookCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="w-full aspect-[2/3] relative flex items-center justify-center"
            style={{ perspective: "1500px" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                className="relative w-full h-full"
                style={{ transformStyle: "preserve-3d" }}
                animate={{
                    rotateY: isHovered ? -25 : 0,
                    z: isHovered ? 20 : 0
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                {/* Back Cover / Pages Stack */}
                <div className="absolute inset-0 bg-[#f0f0f0] rounded-r-sm" style={{ transform: "translateZ(-14px)" }} />
                <div className="absolute inset-0 bg-[#e5e5e5] rounded-r-sm" style={{ transform: "translateZ(-10px)" }} />
                <div className="absolute inset-0 bg-[#f0f0f0] rounded-r-sm" style={{ transform: "translateZ(-6px)" }} />
                <div className="absolute inset-0 bg-[#e5e5e5] rounded-r-sm" style={{ transform: "translateZ(-2px)" }} />

                {/* Internal Page (revealed when cover opens) */}
                <div
                    className="absolute inset-0 bg-[#fdfaf6] rounded-r-sm flex flex-col items-center justify-center p-6 text-center shadow-inner border-y border-r border-[#dcdcdc]"
                    style={{ transform: "translateZ(0px)" }}
                >
                    <h3 className="text-black text-sm md:text-lg font-bold mb-2 line-clamp-4 leading-tight">{title}</h3>
                    <p className="text-gray-600 text-[10px] md:text-xs font-medium uppercase tracking-wider">{author}</p>
                </div>

                {/* 3D Spine (Left Side) */}
                <div
                    className="absolute left-0 top-0 bottom-0 w-[14px] origin-left z-20"
                    style={{
                        backgroundColor: "#111",
                        transform: "rotateY(90deg) translateX(-1px)",
                        boxShadow: "inset -5px 0 10px rgba(0,0,0,0.5)"
                    }}
                />

                {/* Cover (Front Side) */}
                <motion.div
                    className="absolute inset-0 z-30 origin-left"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={{ rotateY: isHovered ? -75 : 0 }}
                    transition={{ type: "spring", stiffness: 45, damping: 15 }}
                >
                    <div className="absolute inset-0 rounded-r-sm overflow-hidden shadow-2xl" style={{ backfaceVisibility: "hidden" }}>
                        <Image
                            src={img}
                            alt={title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 33vw, 16vw"
                        />
                        {/* Lighting Overlay on Cover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent opacity-60" />
                        <div className={`absolute inset-0 transition-opacity duration-500 bg-gradient-to-l from-white/10 via-transparent to-transparent ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
                    </div>
                </motion.div>

                {/* Dynamic Shadow */}
                <div className={`absolute -bottom-6 left-2 right-2 h-4 bg-black/50 blur-2xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
            </motion.div>
        </div>
    );
}
