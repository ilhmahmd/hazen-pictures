"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef(null);
  
  // Mengambil progress scroll dengan offset yang disesuaikan untuk sticky pin
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const text = `Hazen Pictures is a Batam-based creative studio and visual production vendor specializing in high-quality professional photography and videography. Founded by visual creator Robby Iskandar, the studio has built a strong reputation since 2021 for capturing stunning pre-wedding and wedding stories against Batam's unique coastal and urban backdrops, alongside commercial company profiles and major event coverages.`;
  const words = text.split(" ");

  return (
    // h-[250vh] menentukan durasi scroll. Semakin besar angkanya (misal 300vh), scroll akan terasa semakin lambat/panjang.
    <section
      id="about"
      ref={containerRef}
      className="bg-[#0a0a0a] h-[250vh] w-full relative"
    >
      {/* Konten dikunci di layar (Sticky) selama h-[250vh] berjalan */}
      <div className="sticky top-0 h-screen w-full flex flex-col px-8 md:px-16 py-10 overflow-hidden">
        
        {/* Label "About" di kiri atas */}
        <span className="text-white/60 text-md tracking-widest font-light uppercase">
          About
        </span>

        {/* Kontainer Utama: Posisi kiri tengah (justify-start items-center) */}
        <div className="flex-1 flex items-center justify-start w-full max-w-[85%] mt-12">
          <p
            className="text-white font-md leading-[1.0] tracking-[-0.01em] text-left flex flex-wrap"
            style={{ fontSize: "clamp(26px, 4.2vw, 56px)" }} // Ukuran teks diperbesar
          >
            {words.map((word, index) => {
              // Menghitung jangkauan scroll untuk setiap kata secara bertahap
              const start = index / words.length;
              const end = start + 1 / words.length;

              // Mengubah opacity kata dari redup ke terang benderang
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);

              return (
                <motion.span
                  key={index}
                  style={{ opacity }}
                  className="inline-block mr-[0.28em] transition-colors duration-700 select-none"
                >
                  {word}
                </motion.span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}