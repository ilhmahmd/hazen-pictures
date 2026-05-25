"use client";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

const works = [
  { 
    id: 1, 
    position: "left", 
    aspect: "aspect-[16/9]", // Konsisten Landscape
    title: "ROBI & ISHMAH", 
    category: "Pre-Wedding", 
    imgSrc: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=cover", 
    vidSrc: "/hero-vid.mp4" 
  },
  { 
    id: 2, 
    position: "right", 
    aspect: "aspect-[16/9]", // Konsisten Landscape
    title: "Urban Luminescence", 
    category: "Commercial", 
    imgSrc: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=cover", 
    vidSrc: "/hero-vid.mp4" 
  },
  { 
    id: 3, 
    position: "left", 
    aspect: "aspect-[16/9]", // Konsisten Landscape
    title: "Whispers of the Coast", 
    category: "Wedding Cinematic", 
    imgSrc: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800&auto=format&fit=cover", 
    vidSrc: "/hero-vid.mp4" 
  },
  { 
    id: 4, 
    position: "center", 
    aspect: "aspect-[16/9]", // Konsisten Landscape
    title: "Corporate Identity 2026", 
    category: "Company Profile", 
    imgSrc: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=cover", 
    vidSrc: "/hero-vid.mp4" 
  },
];

const positionClass = {
  left: "mr-auto",
  right: "ml-auto",
  center: "mx-auto",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.25 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } 
  }
};

export default function Works() {
  return (
    <section id="works" className="bg-[#0a0a0a] min-h-screen flex flex-col px-4 sm:px-8 py-16 md:py-24">
      {/* Title Section (MD Size tanpa garis bawah) */}
      <span className="text-white/60 text-xs sm:text-sm md:text-base tracking-widest font-light mb-16 uppercase w-fit">
        Selected Works
      </span>

      {/* Grid Container */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="flex flex-col gap-16 md:gap-24 w-full"
      >
        {works.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
      </motion.div>
    </section>
  );
}

function WorkCard({ work }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  // Solusi Instan Playback: Memaksa video play/pause lewat trigger JS murni
  useEffect(() => {
    if (!videoRef.current) return;

    if (isHovered) {
      const playPromise = videoRef.current.play();
      // Mencegah error uncaught play request jika proses hover terlalu cepat keluar-masuk
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Reset video ke detik 0 saat kursor keluar
    }
  }, [isHovered]);

  return (
    <motion.div
      variants={itemVariants}
      className={`w-full md:w-[60%] lg:w-[50%] ${positionClass[work.position]} flex flex-col gap-4 group cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail Container */}
      <div className={`w-full ${work.aspect} overflow-hidden bg-[#121212] relative rounded-[2px]`}>
        {/* Video Hover dengan attribute preload="auto" */}
        {work.vidSrc && (
          <video
            ref={videoRef}
            src={work.vidSrc}
            loop
            muted
            playsInline
            preload="auto" // Memaksa browser mencuri start untuk mengunduh metadata video
            className={`absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-500 pointer-events-none ${
              isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
          />
        )}

        {/* Gambar Cover */}
        <img
          src={work.imgSrc}
          alt={work.title}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isHovered ? "scale-105 blur-[2px] opacity-40" : "scale-100 blur-0 opacity-100"
          }`}
          loading="lazy"
        />
      </div>

      {/* Meta Deskripsi */}
      <div className="flex justify-between items-baseline pt-1 px-1 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-white text-sm md:text-base font-light tracking-wide uppercase">
          {work.title}
        </h3>
        <span className="text-white/40 text-xs tracking-wider font-light uppercase">
          {work.category}
        </span>
      </div>
    </motion.div>
  );
}