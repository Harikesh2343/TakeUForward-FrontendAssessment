import React from "react";

const HeroImage = ({ src }) => {
  return (
    <div className="w-full h-[240px] overflow-hidden">
      <img
        src={src}
        alt="hero"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default HeroImage;