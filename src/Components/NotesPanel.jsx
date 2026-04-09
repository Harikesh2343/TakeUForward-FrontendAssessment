import React from "react";


const NotesPanel = ({ notes, onChange, rangeLabel }) => {
  return (
    <div
      className="flex flex-col flex-shrink-0"
      style={{ width: "110px" }}
    >
     
      <p
        className="text-gray-500 font-semibold mb-2"
        style={{ fontSize: "10px", letterSpacing: "0.4px", margin: "0 0 6px 0" }}
      >
        Notes
      </p>

    
      {rangeLabel && (
        <p
          className="text-sky-500 mb-1 truncate"
          style={{ fontSize: "8px", letterSpacing: "0.3px", margin: "0 0 4px 0" }}
          title={rangeLabel}
        >
          {rangeLabel}
        </p>
      )}

      <div className="relative flex-1" style={{ minHeight: "108px" }}>

        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            style={{
              borderBottom: "1px solid #e5e7eb",
              height: "15px",
            }}
          />
        ))}

  
        <textarea
          value={notes}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Add notes…"
          className="absolute inset-0 w-full h-full resize-none outline-none text-gray-700 bg-transparent"
          style={{
            fontSize: "8.5px",
            lineHeight: "15px",
            padding: "0 2px",
            fontFamily: "inherit",
            border: "none",
          }}
        />
      </div>
    </div>
  );
};

export default NotesPanel;