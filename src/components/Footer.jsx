"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: "Asia/Jakarta",
        })
      );
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    // mt-24 md:mt-40 memberikan jarak atas yang masif dari section sebelumnya
    <footer id="contact" className="bg-[#0a0a0a] px-4 sm:px-8 pt-24 md:pt-40 pb-8 flex flex-col justify-end">
      
      {/* Grid Utama (Ramping & Responsif) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-y-12 gap-x-8 pb-16 md:pb-20">
        
        {/* Brand / Logo */}
        <div className="md:col-span-3">
          <p className="text-white text-2xl sm:text-3xl font-light leading-none tracking-tight select-none">
            Hazen<br />Pictures
          </p>
        </div>

        {/* CTA (Diperbesar setara dengan ukuran Brand Text) */}
        <div className="md:col-span-5 md:pr-4">
          <p className="text-white text-2xl sm:text-3xl font-light leading-tight tracking-tight max-w-[90%] sm:max-w-md">
            Ready to tell<br className="hidden sm:block" /> your story?
          </p>
        </div>

        {/* Socials Link */}
        <div className="md:col-span-2">
          <p className="text-white/40 text-xs tracking-widest font-light uppercase mb-4">Socials</p>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-xs sm:text-sm tracking-widest font-light hover:text-white/50 transition-all duration-200 uppercase hover:tracking-[0.15em]"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-xs sm:text-sm tracking-widest font-light hover:text-white/50 transition-all duration-200 uppercase hover:tracking-[0.15em]"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="md:col-span-2">
          <p className="text-white/40 text-xs tracking-widest font-light uppercase mb-4">Get in touch</p>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href="mailto:hazenpictures@mail.com"
                className="text-white text-xs sm:text-sm font-light hover:text-white/50 transition-colors duration-200 block truncate"
              >
                hazenpictures@mail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+62812345678"
                className="text-white text-xs sm:text-sm font-light hover:text-white/50 transition-colors duration-200 block"
              >
                +62 812345 678
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Baris Hak Cipta / Bottom Row */}
      <div className="border-t border-white/10 pt-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-y-6 text-white/40">
          {/* Lokasi & Waktu Lokal */}
          <div className="flex flex-col gap-1 order-2 sm:order-1">
            <p className="text-xs font-light tabular-nums text-white/60">{time}</p>
            <p className="text-[10px] sm:text-xs tracking-widest font-light uppercase">Batam, Indonesia</p>
          </div>
          
          {/* Credits */}
          <p className="text-[10px] sm:text-xs tracking-widest font-light uppercase order-1 sm:order-2 self-start sm:self-auto bg-white/5 px-2.5 py-1 rounded-full text-white/50 sm:bg-transparent sm:p-0">
            Made by Movement
          </p>
          
          {/* Copyright */}
          <p className="text-[10px] sm:text-xs tracking-widest font-light uppercase order-3">
            Copyright © Hazen Pictures. 2026
          </p>
        </div>
      </div>
    </footer>
  );
}