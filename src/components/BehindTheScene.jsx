"use client";
import { motion } from "framer-motion";

const photos = [
  { id: 1, src: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-1 md:row-span-1" },
  { id: 2, src: "https://images.unsplash.com/photo-1601513525393-03937742147a?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-1 md:row-span-2" }, // Tall
  { id: 3, src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-2 md:row-span-1" }, // Wide
  { id: 4, src: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-1 md:row-span-1" },
  { id: 5, src: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-2 md:row-span-1" }, // Wide
  { id: 6, src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-1 md:row-span-1" },
  { id: 7, src: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-1 md:row-span-2" }, // Tall
  { id: 8, src: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-2 md:row-span-1" }, // Wide
  { id: 9, src: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=800&auto=format&fit=cover", gridClass: "md:col-span-1 md:row-span-1" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.97, filter: "blur(4px)" },
  visible: { 
    opacity: 1, 
    scale: 1, 
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

export default function BehindTheScene() {
  return (
    <section id="behind" className="bg-[#0a0a0a] min-h-screen flex flex-col px-4 sm:px-8 pt-24 md:pt-40 pb-16">
      {/* Title Section (MD Size, tanpa underline, uppercase) */}
      <span className="text-white/60 text-xs sm:text-sm md:text-base tracking-widest font-light mb-12 sm:mb-16 uppercase w-fit">
        Behind The Scenes
      </span>

      {/* Grid Container — Menggunakan gap yang sama rata untuk horizontal dan vertikal */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px] sm:auto-rows-[220px] lg:auto-rows-[260px] gap-3 w-full"
      >
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            variants={itemVariants}
            className={`relative overflow-hidden group cursor-pointer bg-[#121212] rounded-[2px] ${photo.gridClass}`}
          >
            {/* Foto Utama: Default Grayscale */}
            <img
              src={photo.src}
              alt={`Behind the scenes production ${photo.id}`}
              className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-out select-none pointer-events-none"
              loading="lazy"
            />
            
            {/* Lapisan overlay subtle gelap */}
            <div className="absolute inset-0 bg-[#0a0a0a]/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}