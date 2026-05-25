export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-70 z-0"
      >
        <source src="/hero-vid.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Gelap transparan di bagian bawah agar kontras SVG meningkat */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60 z-10 pointer-events-none" />

      {/* Hero Content Wrapper */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-4 left-4 sm:left-4 right-4 sm:right-8 z-20 flex flex-col max-w-[1920px] mx-auto w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)]">
        
        {/* Container SVG dengan penanganan responsif */}
        <div className="w-full overflow-visible">
          <img 
            src="/hero.svg" 
            alt="Human Interaction Graphic"
            className="w-full h-auto block select-none pointer-events-none 
                       min-w-[450px] sm:min-w-[600px] md:min-w-0"
            style={{ maxWidth: "1024px" }} 
          />
        </div>

      </div>
    </section>
  );
}