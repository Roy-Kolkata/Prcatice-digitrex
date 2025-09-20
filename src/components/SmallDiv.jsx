import React from "react";
import { FaRegCirclePlay } from "react-icons/fa6";

const SmallDiv = () => {
  return (
    <div
      className="w-[1601px] h-[96px] bg-[#161C2D]
 mx-auto flex items-center justify-center opacity-100"
    >
      <p className="text-white text-lg sm:text-xl md:text-2xl font-[Roboto] flex items-center gap-2">
        <FaRegCirclePlay /> Watch our 1-minute video to see how Shade can help your business grow efficiently with minimal effort.
      </p>
    </div>
  );
};

export default SmallDiv;
