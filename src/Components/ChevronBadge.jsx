import React from "react";

const ChevronBadge = ({ year, month }) => {
  return (
    <div className="absolute bottom-0 w-full h-[90px]">
      <div className="absolute left-0 bottom-0 w-[54%] h-full bg-sky-500 [clip-path:polygon(0_100%,100%_100%,100%_38%,0_100%)]" />
      <div className="absolute right-0 bottom-0 w-[54%] h-full bg-sky-500 [clip-path:polygon(0_38%,100%_0%,100%_100%,0_100%)]" />
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[48px] h-full bg-white [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
      <div className="absolute right-4 bottom-3 text-white text-right leading-tight">
        <p className="text-[13px] tracking-widest">{year}</p>
        <p className="text-[22px] font-bold tracking-widest">{month}</p>
      </div>
    </div>
  );
};

export default ChevronBadge;