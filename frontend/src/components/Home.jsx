import React from "react";
import homeImage from "../assets/homeImage.png";

function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#171412]">
      {/* Background Image */}
      <img
        src={homeImage}
        alt="Salon interior"
        className="absolute inset-0 h-full w-full object-cover object-center scale-105"
      />
      
      {/* Simple Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

      {/* Content */}
     <div className="absolute inset-0 flex items-center px-6 sm:px-12 md:px-20">

  <div className="max-w-3xl text-white">

    <p className="mb-6 text-sm sm:text-base uppercase tracking-[0.4em] text-[#e7bfa6] font-medium">
      Beauty • Elegance • Confidence
    </p>

    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-semibold leading-tight mb-6">
      Your Hair.
      <br />
      Your Beauty.
      <br />
      <span className="text-[#e7bfa6] italic">
        Your Confidence.
      </span>
    </h1>

    <p className="text-gray-200 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mb-10">
      Experience luxury hair care designed to bring out your
      natural beauty. Relax, refresh and leave feeling
      like the best version of yourself.
    </p>

    <div className="flex flex-col sm:flex-row gap-4">

      <button className="px-9 py-4 bg-[#c18b70] text-white font-semibold tracking-wide hover:bg-[#a97055] transition-all duration-300 rounded-sm">
        Book Appointment →
      </button>

      <button className="px-9 py-4 border border-white/70 text-white font-semibold tracking-wide hover:bg-white hover:text-black transition-all duration-300 rounded-sm">
        Explore Services
      </button>

    </div>

    <div className="mt-16 flex items-center gap-4 text-sm text-gray-300">
      <div className="h-px w-12 bg-[#c18b70]"></div>
      <span className="uppercase tracking-[0.25em]">
        Where beauty meets elegance
      </span>
    </div>

  </div>

</div>
    </div>
  );
}

export default Home;
