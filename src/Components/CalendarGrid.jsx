import React from "react";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];


function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}


function firstWeekday(year, month) {
  const d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1;
}

function buildCells(year, month) {
  const dim = daysInMonth(year, month);
  const fd = firstWeekday(year, month);
  const prevDim = daysInMonth(year, month - 1);

  const cells = [];

 
  for (let i = fd - 1; i >= 0; i--)
    cells.push({ day: prevDim - i, kind: "prev" });

  
  for (let d = 1; d <= dim; d++)
    cells.push({ day: d, kind: "cur" });

  
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++)
    cells.push({ day: d, kind: "next" });

  
  const rows = [];
  for (let i = 0; i < cells.length; i += 7)
    rows.push(cells.slice(i, i + 7));

  
  while (rows.length > 1 && rows[rows.length - 1].every((c) => c.kind !== "cur"))
    rows.pop();

  return rows;
}

// Derive visual state for a day cell
function dayState({ day, kind, year, month, startDate, endDate, today }) {
  if (kind !== "cur") return "faded";

  const d = new Date(year, month, day);
  const todayD = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const isStart = startDate && d.getTime() === startDate.getTime();
  const isEnd = endDate && d.getTime() === endDate.getTime();
  const inRange =
    startDate &&
    endDate &&
    d > startDate &&
    d < endDate;
  const isToday =
    today.getDate() === day &&
    today.getMonth() === month &&
    today.getFullYear() === year;

  if (isStart) return "start";
  if (isEnd) return "end";
  if (inRange) return "range";
  if (isToday) return "today";
  return "normal";
}

const CalendarGrid = ({
  startDate,
  endDate,
  onDayClick,
}) => {
  const today = new Date();
  const year = 2026;
  const month = 3;

  const rows = buildCells(year, month);
  return (
    <div className="flex-1 min-w-0">
      {/* Day headers */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          marginBottom: "4px",
        }}
      >
        {DAYS.map((d, i) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontSize: "8.5px",
              fontWeight: 700,
              letterSpacing: "0.5px",
              color: i >= 5 ? "#0ea5e9" : "#6b7280",
              padding: "1px 0",
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date rows */}
      {rows.map((row, ri) => (
        <div
          key={ri}
          style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}
        >
          {row.map((cell, ci) => {
            const state = dayState({
              day: cell.day,
              kind: cell.kind,
              year,
              month,
              startDate,
              endDate,
              today,
            });
            const isWeekend = ci >= 5 && cell.kind === "cur";

            // Visual styling per state
            const stateStyles = {
              faded: { color: "#d1d5db", fontWeight: 400, bg: "transparent", radius: "50%" },
              normal: { color: isWeekend ? "#0ea5e9" : "#374151", fontWeight: isWeekend ? 700 : 500, bg: "transparent", radius: "50%" },
              today: { color: "#fff", fontWeight: 700, bg: "#0ea5e9", radius: "50%" },
              start: { color: "#fff", fontWeight: 700, bg: "#0369a1", radius: "50% 0 0 50%" },
              end: { color: "#fff", fontWeight: 700, bg: "#0369a1", radius: "0 50% 50% 0" },
              range: { color: "#0369a1", fontWeight: 600, bg: "#bae6fd", radius: "0" },
            }[state] || {};

            // For range cells, make the row band full-width
            const isRange = state === "range";
            const isStart = state === "start";
            const isEnd = state === "end";

            return (
              <div
                key={ci}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "26px",
                  background: isRange || isStart || isEnd ? stateStyles.bg : "transparent",
                  borderRadius:
                    isStart ? "50% 0 0 50%" :
                    isEnd   ? "0 50% 50% 0"  :
                    "0",
                  cursor: cell.kind === "cur" ? "pointer" : "default",
                }}
                onClick={() => cell.kind === "cur" && onDayClick(new Date(year, month, cell.day))}
              >
                <span
                  style={{
                    fontSize: "10.5px",
                    fontWeight: stateStyles.fontWeight,
                    color: stateStyles.color,
                    width: "22px",
                    height: "22px",
                    borderRadius: isStart || isEnd || state === "today" ? "50%" : "0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      state === "today" ? "#0ea5e9" :
                      isStart || isEnd  ? "#0369a1" :
                      "transparent",
                    flexShrink: 0,
                    transition: "background 0.15s",
                  }}
                >
                  {cell.day}
                </span>
              </div>
            );
          })}
        </div>
      ))}

      {/* Range legend */}
      {(startDate || endDate) && (
        <div
          className="mt-2 flex flex-wrap gap-x-3 gap-y-1"
          style={{ fontSize: "8px", color: "#6b7280" }}
        >
          {startDate && (
            <span>
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#0369a1",
                  marginRight: "3px",
                  verticalAlign: "middle",
                }}
              />
              Start: {startDate.toLocaleDateString()}
            </span>
          )}
          {endDate && (
            <span>
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#0369a1",
                  marginRight: "3px",
                  verticalAlign: "middle",
                }}
              />
              End: {endDate.toLocaleDateString()}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default CalendarGrid;