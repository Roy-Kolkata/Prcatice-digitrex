import React from "react";
import img from "../assets/IMG.png"; 

const Thirdsec = () => {
  return (
    <div className="relative w-full h-42 flex justify-center">
      {/* Parent div */}
      <div className="relative bg-white w-full max-w-[1600px] h-[769px] mt-[1433px] md:mt-[1000px] sm:mt-[800px] p-6 md:p-12 rounded-md shadow-md">

       
        <div className="w-full max-w-[1101px] h-[422px] bg-gray-100 flex flex-col md:flex-row items-center justify-between mx-auto p-6 md:p-8 rounded-md shadow-md">
         
          <div className="flex-1 flex flex-col justify-center space-y-4 text-center md:text-left">
            <p className="text-2xl md:text-3xl font-[Roboto] font-[500]">
              Experienced experts are giving advices.
            </p>
            <p className="text-base md:text-lg font-[Roboto] opacity-70">
              With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
            </p>
            <button className="w-[180px] h-[50px] md:w-[200px] md:h-[55px] bg-blue-700 text-white rounded-md font-[Roboto] font-[500] mt-4 mx-auto md:mx-0">
              Learn how we work
            </button>
          </div>

         
          <div className="flex-1 mt-6 md:mt-0">
            <img
              src={img}
              alt="Illustration"
              className="w-full h-full object-cover rounded-md"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Thirdsec;
