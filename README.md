# 📅 Wall Calendar — React Component

A beautifully styled, interactive wall calendar built with React and Tailwind CSS. It mimics the look of a physical wall calendar, complete with wire binding, a hero image, a chevron month badge, a date range picker, and a notes panel.

---

## 🗂 Project Structure

```
src/
├── WallCalendar.jsx      # Root component — composes all parts
├── CalendarGrid.jsx      # Interactive calendar grid with date range support
├── ChevronBadge.jsx      # Decorative month/year badge overlay
├── HeroImage.jsx         # Top hero photo section
├── NotesPanel.jsx        # Lined notes textarea with range label
├── Wirebinding.jsx       # Decorative wire coil binding at the top
└── BackgroundWal.jsx     # Full-screen gradient background
```

---

## ✨ Features

- **Wall calendar aesthetic** — hero image, wire binding, chevron badge, and a clean card layout
- **Date range selection** — click any two dates to highlight a range with start/end markers
- **Notes panel** — a lined notepad area to jot down reminders for the selected range
- **Weekend highlighting** — Saturdays and Sundays are styled in sky blue
- **Today indicator** — today's date is circled automatically
- **Responsive card layout** — centered, max-width card that works on all screen sizes

---

## 🧩 Component Overview

### `WallCalendar`
The top-level component. Manages state for `startDate`, `endDate`, `selectStep`, and `notes`. Lays out all sub-components in a card.

### `CalendarGrid`
Renders the 7-column calendar grid for April 2026. Accepts `startDate`, `endDate`, and `onDayClick`. Computes cell visual states: `start`, `end`, `range`, `today`, `normal`, and `faded`.

### `ChevronBadge`
An absolutely positioned decorative overlay at the bottom of the hero image. Displays the month name and year in a chevron/arrow shape using CSS `clip-path`.

### `HeroImage`
A simple image wrapper that renders a full-width, fixed-height cover photo at the top of the calendar card.

### `NotesPanel`
A 110px-wide notes area with ruled lines drawn via div borders. Overlays a transparent `<textarea>` for input. Also displays an optional date range label above the lines.

### `Wirebinding`
Renders the decorative coil binding at the very top of the card, with a hanging hook in the center. The number of coils is configurable via the `coilCount` prop (default: 26).

### `BackgroundWal`
A fixed full-screen gradient background (`gray-300 → gray-200 → gray-400`) that sits behind the calendar card.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- A React project with **Tailwind CSS** configured

### Installation

```bash
# Copy all component files into your src/ directory
# Then import WallCalendar in your App or page file
```

```jsx
import WallCalendar from "./WallCalendar";

function App() {
  return <WallCalendar />;
}
```

---

## 🔧 Configuration

The calendar is currently hardcoded to **April 2026**. To adapt it:

| Location | Variable | Purpose |
|---|---|---|
| `WallCalendar.jsx` | `year`, `month` | Controls which month is displayed |
| `WallCalendar.jsx` | `IMAGES` | Array of hero image URLs |
| `WallCalendar.jsx` | `MONTHS` | Month name labels |
| `Wirebinding.jsx` | `coilCount` prop | Number of wire coils to render |

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react` | UI framework |
| `tailwindcss` | Utility-first CSS styling |

No additional libraries are required.

---

## 📄 License

MIT — free to use and modify.