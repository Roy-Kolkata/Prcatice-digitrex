// HeroSection.jsx
import React from "react";
import bg from "../assets/Bitmap.png";
import rightImage from "../assets/Image.png";

const HeroSection = () => {
  return (
    <div className="w-full min-h-screen overflow-auto relative">
      
      <img
        src={bg}
        alt="Background"
        className="absolute top-0 left-1/2 transform -translate-x-1/2"
        style={{
          width: "1601px",
          height: "678px",
          opacity: 1,
        }}
      />

      
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">

        <header className="flex justify-between items-center py-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-[Rubik] font-[400]">
            Digitrix.agency
          </h1>
          <nav className="hidden md:flex space-x-6 text-sm md:text-[15px] font-['Roboto'] font-[400]">
            <a href="#">Demos</a>
            <a href="#">Pages</a>
            <a href="#">Support</a>
            <a href="#">Contact</a>
          </nav>
          <button className="w-[120px] sm:w-[150px] md:w-[179px] h-[35px] sm:h-[40px] md:h-[45px] font-['Roboto'] font-[500] text-[12px] sm:text-[14px] md:text-[15px] rounded-md bg-blue-700 text-white flex items-center justify-center">
            Get A Free Quote
          </button>
        </header>

        
        <main className="flex flex-col md:flex-row items-center justify-between py-32 md:py-40">
         
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-[Roboto] font-[400] leading-snug md:leading-tight tracking-[-1.5px]">
              Make your business powerful with Shade
            </h1>
            <p className="text-base sm:text-lg md:text-[19px] font-[Roboto] leading-relaxed opacity-70">
              With lots of unique blocks, you can easily build a page without coding. Build your next consultancy website within few minutes.
            </p>
            <button className="w-[180px] sm:w-[200px] h-[50px] sm:h-[59px] bg-blue-700 text-white font-[Roboto] font-[500] text-[14px] sm:text-[15px] rounded-md flex items-center justify-center">
              Get A Free Quote
            </button>
            <p className="text-sm sm:text-[13px] font-[Roboto] tracking-widest uppercase opacity-100">
              Watch how we can help
            </p>
          </div>

          
          <div className="md:w-1/2 flex justify-center md:justify-end mt-8 md:mt-0">
            <img
              src={rightImage}
              alt="Right side"
              className="w-[250px] sm:w-[350px] md:w-[467px] h-auto object-cover"
            />
          </div>
        </main>

      </div>
    </div>
  );
};

export default HeroSection;
