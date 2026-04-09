import React, { useState } from "react";
import BackgroundWal from "./BackgroundWal";
import Wirebinding from "./Wirebinding";
import HeroImage from "./HeroImage";
import ChevronBadge from "./ChevronBadge";
import NotesPanel from "./NotesPanel";
import CalendarGrid from "./CalendarGrid";

const MONTHS = [
  "JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER",
];

const IMAGES = [
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
];

const fmt = (d) =>
  d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : null;

const WallCalendar = () => {
  const year = 2026;
  const month = 3;
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selectStep, setSelectStep] = useState(0);
  const [notes, setNotes] = useState("");

  const handleDayClick = (date) => {
    if (selectStep === 0) {
      setStartDate(date);
      setEndDate(null);
      setSelectStep(1);
    } else if (selectStep === 1) {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else setEndDate(date);
      setSelectStep(2);
    } else {
      setStartDate(date);
      setEndDate(null);
      setSelectStep(1);
    }
  };

  const rangeLabel =
    startDate && endDate
      ? `${fmt(startDate)} → ${fmt(endDate)}`
      : startDate
      ? `From: ${fmt(startDate)}`
      : null;

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6">
      <BackgroundWal />

      <div className="w-full max-w-[420px] bg-white rounded shadow-2xl overflow-hidden">

        <Wirebinding coilCount={26} />

        <div className="relative">
          <HeroImage src={IMAGES[0]} alt={`APRIL ${year}`} />
          <ChevronBadge year={year} month={MONTHS[month]} />
        </div>

        <div className="px-4 py-3">

          <div className="flex gap-3 items-start">
            <NotesPanel
              notes={notes}
              onChange={setNotes}
              rangeLabel={rangeLabel}
            />

            <CalendarGrid
              year={year}
              month={month}
              startDate={startDate}
              endDate={endDate}
              onDayClick={handleDayClick}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default WallCalendar;