import React from "react";


const Wirebinding = ({ coilCount = 26 }) => {
  return (
    <div className="relative w-full bg-gray-200 border-b border-gray-400 flex items-end justify-center h-[28px]">

      {/* hook */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-4 flex flex-col items-center">
        <div className="w-[11px] h-[7px] border-2 border-black border-b-0 rounded-t-md" />
        <div className="w-[3px] h-[13px] bg-black rounded-b-sm" />
      </div>

      {/* coils */}
      <div className="flex w-full px-2 gap-[2px] h-[18px]">
        {Array.from({ length: coilCount }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-[13px] border border-black border-b-0 rounded-t-md"
          />
        ))}
      </div>
    </div>
  );
};

export default Wirebinding;