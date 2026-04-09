import React from "react";

const BackgroundWal = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-200 to-gray-400" />
      <div
        className="absolute inset-0 opacity-20"
      />
    </div>
  );
};

export default BackgroundWal;