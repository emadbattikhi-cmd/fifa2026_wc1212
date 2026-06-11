import { useState, useEffect, useRef } from "react";

// ─── FULL SCHEDULE (all times in ET, converted to UTC+3 = ET + 8h) ─────────────
// ET offset: UTC-4 (EDT) → UTC+3 = +7 hours from ET during summer
const ET_TO_UTC3 = 7; // hours

function etToUTC3(etTime, dayOffset = 0) {
  // etTime: "3:00 PM" or "12:00 AM"
  const [timePart, ampm] = etTime.split(" ");
  let [h, m] = timePart.split(":").map(Number);
  if (ampm === "PM" && h !== 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  let utc3h = h + ET_TO_UTC3 + dayOffset * 24;
  let extra = 0;
  if (utc3h >= 24) {
    utc3h -= 24;
    extra = 1;
  }
  if (utc3h < 0) {
    utc3h += 24;
    extra = -1;
  }
  const suffix = utc3h >= 12 ? "PM" : "AM";
  const display = utc3h % 12 === 0 ? 12 : utc3h % 12;
  return `${display}:${m.toString().padStart(2, "0")} ${suffix}`;
}

const SCHEDULE = [
  // ── GROUP STAGE ──────────────────────────────────────────────────────────────
  // June 11
  {
    date: "2026-06-11",
    group: "A",
    home: "Mexico",
    away: "South Africa",
    venue: "Estadio Azteca, Mexico City",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-11",
    group: "A",
    home: "South Korea",
    away: "Czechia",
    venue: "Estadio Akron, Zapopan",
    etTime: "10:00 PM",
    stage: "Group",
  },
  // June 12
  {
    date: "2026-06-12",
    group: "B",
    home: "Canada",
    away: "Bosnia & Herzegovina",
    venue: "BMO Field, Toronto",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-12",
    group: "D",
    home: "USA",
    away: "Paraguay",
    venue: "SoFi Stadium, Inglewood",
    etTime: "9:00 PM",
    stage: "Group",
  },
  // June 13
  {
    date: "2026-06-13",
    group: "B",
    home: "Qatar",
    away: "Switzerland",
    venue: "Levi's Stadium, Santa Clara",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-13",
    group: "C",
    home: "Brazil",
    away: "Morocco",
    venue: "MetLife Stadium, E. Rutherford",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-13",
    group: "C",
    home: "Haiti",
    away: "Scotland",
    venue: "Gillette Stadium, Foxborough",
    etTime: "9:00 PM",
    stage: "Group",
  },
  // June 14
  {
    date: "2026-06-14",
    group: "D",
    home: "Australia",
    away: "Türkiye",
    venue: "BC Place, Vancouver",
    etTime: "12:00 AM",
    stage: "Group",
  },
  {
    date: "2026-06-14",
    group: "E",
    home: "Germany",
    away: "Curaçao",
    venue: "NRG Stadium, Houston",
    etTime: "1:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-14",
    group: "F",
    home: "Netherlands",
    away: "Japan",
    venue: "AT&T Stadium, Arlington",
    etTime: "4:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-14",
    group: "E",
    home: "Ivory Coast",
    away: "Ecuador",
    venue: "Lincoln Financial Field, Philadelphia",
    etTime: "7:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-14",
    group: "F",
    home: "Sweden",
    away: "Tunisia",
    venue: "Estadio BBVA, Monterrey",
    etTime: "10:00 PM",
    stage: "Group",
  },
  // June 15
  {
    date: "2026-06-15",
    group: "H",
    home: "Spain",
    away: "Cape Verde",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "12:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-15",
    group: "G",
    home: "Belgium",
    away: "Egypt",
    venue: "Lumen Field, Seattle",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-15",
    group: "H",
    home: "Saudi Arabia",
    away: "Uruguay",
    venue: "Hard Rock Stadium, Miami Gardens",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-15",
    group: "G",
    home: "Iran",
    away: "New Zealand",
    venue: "SoFi Stadium, Inglewood",
    etTime: "9:00 PM",
    stage: "Group",
  },
  // June 16
  {
    date: "2026-06-16",
    group: "I",
    home: "France",
    away: "Senegal",
    venue: "MetLife Stadium, E. Rutherford",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-16",
    group: "I",
    home: "Iraq",
    away: "Norway",
    venue: "Gillette Stadium, Foxborough",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-16",
    group: "J",
    home: "Argentina",
    away: "Algeria",
    venue: "Arrowhead Stadium, Kansas City",
    etTime: "9:00 PM",
    stage: "Group",
  },
  // June 17
  {
    date: "2026-06-17",
    group: "J",
    home: "Austria",
    away: "Jordan",
    venue: "Levi's Stadium, Santa Clara",
    etTime: "12:00 AM",
    stage: "Group",
  },
  {
    date: "2026-06-17",
    group: "K",
    home: "Portugal",
    away: "DR Congo",
    venue: "NRG Stadium, Houston",
    etTime: "1:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-17",
    group: "L",
    home: "England",
    away: "Croatia",
    venue: "AT&T Stadium, Arlington",
    etTime: "4:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-17",
    group: "L",
    home: "Ghana",
    away: "Panama",
    venue: "BMO Field, Toronto",
    etTime: "7:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-17",
    group: "K",
    home: "Uzbekistan",
    away: "Colombia",
    venue: "Estadio Azteca, Mexico City",
    etTime: "10:00 PM",
    stage: "Group",
  },
  // June 18
  {
    date: "2026-06-18",
    group: "A",
    home: "Czechia",
    away: "South Africa",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "12:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-18",
    group: "B",
    home: "Switzerland",
    away: "Bosnia & Herzegovina",
    venue: "SoFi Stadium, Inglewood",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-18",
    group: "B",
    home: "Canada",
    away: "Qatar",
    venue: "BC Place, Vancouver",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-18",
    group: "A",
    home: "Mexico",
    away: "South Korea",
    venue: "Estadio Akron, Zapopan",
    etTime: "9:00 PM",
    stage: "Group",
  },
  // June 19
  {
    date: "2026-06-19",
    group: "D",
    home: "USA",
    away: "Australia",
    venue: "Lumen Field, Seattle",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-19",
    group: "C",
    home: "Scotland",
    away: "Morocco",
    venue: "Gillette Stadium, Foxborough",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-19",
    group: "C",
    home: "Brazil",
    away: "Haiti",
    venue: "Lincoln Financial Field, Philadelphia",
    etTime: "8:30 PM",
    stage: "Group",
  },
  {
    date: "2026-06-19",
    group: "D",
    home: "Türkiye",
    away: "Paraguay",
    venue: "Levi's Stadium, Santa Clara",
    etTime: "11:00 PM",
    stage: "Group",
  },
  // June 20
  {
    date: "2026-06-20",
    group: "F",
    home: "Netherlands",
    away: "Sweden",
    venue: "NRG Stadium, Houston",
    etTime: "1:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-20",
    group: "E",
    home: "Germany",
    away: "Ivory Coast",
    venue: "BMO Field, Toronto",
    etTime: "4:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-20",
    group: "E",
    home: "Ecuador",
    away: "Curaçao",
    venue: "Arrowhead Stadium, Kansas City",
    etTime: "8:00 PM",
    stage: "Group",
  },
  // June 21
  {
    date: "2026-06-21",
    group: "F",
    home: "Tunisia",
    away: "Japan",
    venue: "Estadio BBVA, Monterrey",
    etTime: "12:00 AM",
    stage: "Group",
  },
  {
    date: "2026-06-21",
    group: "H",
    home: "Spain",
    away: "Saudi Arabia",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "12:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-21",
    group: "G",
    home: "Belgium",
    away: "Iran",
    venue: "SoFi Stadium, Inglewood",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-21",
    group: "H",
    home: "Uruguay",
    away: "Cape Verde",
    venue: "Hard Rock Stadium, Miami Gardens",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-21",
    group: "G",
    home: "New Zealand",
    away: "Egypt",
    venue: "BC Place, Vancouver",
    etTime: "9:00 PM",
    stage: "Group",
  },
  // June 22
  {
    date: "2026-06-22",
    group: "J",
    home: "Argentina",
    away: "Austria",
    venue: "AT&T Stadium, Arlington",
    etTime: "1:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-22",
    group: "I",
    home: "France",
    away: "Iraq",
    venue: "Lincoln Financial Field, Philadelphia",
    etTime: "5:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-22",
    group: "I",
    home: "Norway",
    away: "Senegal",
    venue: "MetLife Stadium, E. Rutherford",
    etTime: "8:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-22",
    group: "J",
    home: "Jordan",
    away: "Algeria",
    venue: "Levi's Stadium, Santa Clara",
    etTime: "11:00 PM",
    stage: "Group",
  },
  // June 23
  {
    date: "2026-06-23",
    group: "K",
    home: "Portugal",
    away: "Uzbekistan",
    venue: "NRG Stadium, Houston",
    etTime: "1:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-23",
    group: "L",
    home: "England",
    away: "Ghana",
    venue: "Gillette Stadium, Foxborough",
    etTime: "4:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-23",
    group: "L",
    home: "Panama",
    away: "Croatia",
    venue: "BMO Field, Toronto",
    etTime: "7:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-23",
    group: "K",
    home: "Colombia",
    away: "DR Congo",
    venue: "Estadio Akron, Zapopan",
    etTime: "10:00 PM",
    stage: "Group",
  },
  // June 24
  {
    date: "2026-06-24",
    group: "B",
    home: "Switzerland",
    away: "Canada",
    venue: "BC Place, Vancouver",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-24",
    group: "B",
    home: "Bosnia & Herzegovina",
    away: "Qatar",
    venue: "Lumen Field, Seattle",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-24",
    group: "C",
    home: "Scotland",
    away: "Brazil",
    venue: "Hard Rock Stadium, Miami Gardens",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-24",
    group: "C",
    home: "Morocco",
    away: "Haiti",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "6:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-24",
    group: "A",
    home: "Czechia",
    away: "Mexico",
    venue: "Estadio Azteca, Mexico City",
    etTime: "9:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-24",
    group: "A",
    home: "South Africa",
    away: "South Korea",
    venue: "Estadio BBVA, Monterrey",
    etTime: "9:00 PM",
    stage: "Group",
  },
  // June 25
  {
    date: "2026-06-25",
    group: "E",
    home: "Curaçao",
    away: "Ivory Coast",
    venue: "Lincoln Financial Field, Philadelphia",
    etTime: "4:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-25",
    group: "E",
    home: "Ecuador",
    away: "Germany",
    venue: "MetLife Stadium, E. Rutherford",
    etTime: "4:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-25",
    group: "F",
    home: "Japan",
    away: "Sweden",
    venue: "AT&T Stadium, Arlington",
    etTime: "7:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-25",
    group: "F",
    home: "Tunisia",
    away: "Netherlands",
    venue: "Arrowhead Stadium, Kansas City",
    etTime: "7:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-25",
    group: "D",
    home: "Türkiye",
    away: "USA",
    venue: "SoFi Stadium, Inglewood",
    etTime: "10:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-25",
    group: "D",
    home: "Paraguay",
    away: "Australia",
    venue: "Levi's Stadium, Santa Clara",
    etTime: "10:00 PM",
    stage: "Group",
  },
  // June 26
  {
    date: "2026-06-26",
    group: "I",
    home: "Norway",
    away: "France",
    venue: "Gillette Stadium, Foxborough",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-26",
    group: "I",
    home: "Senegal",
    away: "Iraq",
    venue: "BMO Field, Toronto",
    etTime: "3:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-26",
    group: "H",
    home: "Cape Verde",
    away: "Saudi Arabia",
    venue: "NRG Stadium, Houston",
    etTime: "8:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-26",
    group: "H",
    home: "Uruguay",
    away: "Spain",
    venue: "Estadio Akron, Zapopan",
    etTime: "8:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-26",
    group: "G",
    home: "Egypt",
    away: "Iran",
    venue: "Lumen Field, Seattle",
    etTime: "11:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-26",
    group: "G",
    home: "New Zealand",
    away: "Belgium",
    venue: "BC Place, Vancouver",
    etTime: "11:00 PM",
    stage: "Group",
  },
  // June 27
  {
    date: "2026-06-27",
    group: "L",
    home: "Panama",
    away: "England",
    venue: "MetLife Stadium, E. Rutherford",
    etTime: "5:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-27",
    group: "L",
    home: "Croatia",
    away: "Ghana",
    venue: "Lincoln Financial Field, Philadelphia",
    etTime: "5:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-27",
    group: "K",
    home: "Colombia",
    away: "Portugal",
    venue: "Hard Rock Stadium, Miami Gardens",
    etTime: "7:30 PM",
    stage: "Group",
  },
  {
    date: "2026-06-27",
    group: "K",
    home: "DR Congo",
    away: "Uzbekistan",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "7:30 PM",
    stage: "Group",
  },
  {
    date: "2026-06-27",
    group: "J",
    home: "Algeria",
    away: "Austria",
    venue: "Arrowhead Stadium, Kansas City",
    etTime: "10:00 PM",
    stage: "Group",
  },
  {
    date: "2026-06-27",
    group: "J",
    home: "Jordan",
    away: "Argentina",
    venue: "AT&T Stadium, Arlington",
    etTime: "10:00 PM",
    stage: "Group",
  },
  // ── ROUND OF 32 ──────────────────────────────────────────────────────────────
  {
    date: "2026-06-28",
    group: "",
    home: "Runner-up A",
    away: "Runner-up B",
    venue: "SoFi Stadium, Inglewood",
    etTime: "3:00 PM",
    stage: "Round of 32",
    matchNo: 73,
  },
  {
    date: "2026-06-29",
    group: "",
    home: "Winner C",
    away: "Runner-up F",
    venue: "NRG Stadium, Houston",
    etTime: "1:00 PM",
    stage: "Round of 32",
    matchNo: 76,
  },
  {
    date: "2026-06-29",
    group: "",
    home: "Winner E",
    away: "Best 3rd A/B/C/D/F",
    venue: "Gillette Stadium, Foxborough",
    etTime: "4:30 PM",
    stage: "Round of 32",
    matchNo: 74,
  },
  {
    date: "2026-06-29",
    group: "",
    home: "Winner F",
    away: "Runner-up C",
    venue: "Estadio BBVA, Monterrey",
    etTime: "9:00 PM",
    stage: "Round of 32",
    matchNo: 75,
  },
  {
    date: "2026-06-30",
    group: "",
    home: "Runner-up E",
    away: "Runner-up I",
    venue: "AT&T Stadium, Arlington",
    etTime: "1:00 PM",
    stage: "Round of 32",
    matchNo: 78,
  },
  {
    date: "2026-06-30",
    group: "",
    home: "Winner I",
    away: "Best 3rd C/D/F/G/H",
    venue: "MetLife Stadium, E. Rutherford",
    etTime: "5:00 PM",
    stage: "Round of 32",
    matchNo: 77,
  },
  {
    date: "2026-06-30",
    group: "",
    home: "Winner A",
    away: "Best 3rd C/E/F/H/I",
    venue: "Estadio Azteca, Mexico City",
    etTime: "9:00 PM",
    stage: "Round of 32",
    matchNo: 79,
  },
  {
    date: "2026-07-01",
    group: "",
    home: "Winner L",
    away: "Best 3rd E/H/I/J/K",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "12:00 PM",
    stage: "Round of 32",
    matchNo: 80,
  },
  {
    date: "2026-07-01",
    group: "",
    home: "Winner G",
    away: "Best 3rd A/E/H/I/J",
    venue: "Lumen Field, Seattle",
    etTime: "4:00 PM",
    stage: "Round of 32",
    matchNo: 82,
  },
  {
    date: "2026-07-01",
    group: "",
    home: "Winner D",
    away: "Best 3rd B/E/F/I/J",
    venue: "Levi's Stadium, Santa Clara",
    etTime: "8:00 PM",
    stage: "Round of 32",
    matchNo: 81,
  },
  {
    date: "2026-07-02",
    group: "",
    home: "Winner H",
    away: "Runner-up J",
    venue: "SoFi Stadium, Inglewood",
    etTime: "3:00 PM",
    stage: "Round of 32",
    matchNo: 84,
  },
  {
    date: "2026-07-02",
    group: "",
    home: "Runner-up K",
    away: "Runner-up L",
    venue: "BMO Field, Toronto",
    etTime: "7:00 PM",
    stage: "Round of 32",
    matchNo: 83,
  },
  {
    date: "2026-07-02",
    group: "",
    home: "Winner B",
    away: "Best 3rd E/F/G/I/J",
    venue: "BC Place, Vancouver",
    etTime: "11:00 PM",
    stage: "Round of 32",
    matchNo: 85,
  },
  {
    date: "2026-07-03",
    group: "",
    home: "Runner-up D",
    away: "Runner-up G",
    venue: "AT&T Stadium, Arlington",
    etTime: "2:00 PM",
    stage: "Round of 32",
    matchNo: 88,
  },
  {
    date: "2026-07-03",
    group: "",
    home: "Winner J",
    away: "Runner-up H",
    venue: "Hard Rock Stadium, Miami",
    etTime: "6:00 PM",
    stage: "Round of 32",
    matchNo: 86,
  },
  {
    date: "2026-07-03",
    group: "",
    home: "Winner K",
    away: "Best 3rd D/E/I/J/L",
    venue: "Arrowhead Stadium, Kansas City",
    etTime: "9:30 PM",
    stage: "Round of 32",
    matchNo: 87,
  },
  // ── ROUND OF 16 ──────────────────────────────────────────────────────────────
  {
    date: "2026-07-04",
    group: "",
    home: "W73 vs W75",
    away: "",
    venue: "NRG Stadium, Houston",
    etTime: "1:00 PM",
    stage: "Round of 16",
    matchNo: 90,
  },
  {
    date: "2026-07-04",
    group: "",
    home: "W74 vs W77",
    away: "",
    venue: "Lincoln Financial Field, Philadelphia",
    etTime: "5:00 PM",
    stage: "Round of 16",
    matchNo: 89,
  },
  {
    date: "2026-07-05",
    group: "",
    home: "W76 vs W78",
    away: "",
    venue: "MetLife Stadium, E. Rutherford",
    etTime: "4:00 PM",
    stage: "Round of 16",
    matchNo: 91,
  },
  {
    date: "2026-07-05",
    group: "",
    home: "W79 vs W80",
    away: "",
    venue: "Estadio Azteca, Mexico City",
    etTime: "8:00 PM",
    stage: "Round of 16",
    matchNo: 92,
  },
  {
    date: "2026-07-06",
    group: "",
    home: "W83 vs W84",
    away: "",
    venue: "AT&T Stadium, Arlington",
    etTime: "3:00 PM",
    stage: "Round of 16",
    matchNo: 93,
  },
  {
    date: "2026-07-06",
    group: "",
    home: "W81 vs W82",
    away: "",
    venue: "Lumen Field, Seattle",
    etTime: "8:00 PM",
    stage: "Round of 16",
    matchNo: 94,
  },
  {
    date: "2026-07-07",
    group: "",
    home: "W86 vs W88",
    away: "",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "12:00 PM",
    stage: "Round of 16",
    matchNo: 95,
  },
  {
    date: "2026-07-07",
    group: "",
    home: "W85 vs W87",
    away: "",
    venue: "BC Place, Vancouver",
    etTime: "4:00 PM",
    stage: "Round of 16",
    matchNo: 96,
  },
  // ── QUARTERFINALS ─────────────────────────────────────────────────────────────
  {
    date: "2026-07-09",
    group: "",
    home: "W89 vs W90",
    away: "",
    venue: "Gillette Stadium, Foxborough",
    etTime: "4:00 PM",
    stage: "Quarterfinal",
    matchNo: 97,
  },
  {
    date: "2026-07-10",
    group: "",
    home: "W93 vs W94",
    away: "",
    venue: "SoFi Stadium, Inglewood",
    etTime: "3:00 PM",
    stage: "Quarterfinal",
    matchNo: 98,
  },
  {
    date: "2026-07-11",
    group: "",
    home: "W91 vs W92",
    away: "",
    venue: "Hard Rock Stadium, Miami",
    etTime: "5:00 PM",
    stage: "Quarterfinal",
    matchNo: 99,
  },
  {
    date: "2026-07-11",
    group: "",
    home: "W95 vs W96",
    away: "",
    venue: "Arrowhead Stadium, Kansas City",
    etTime: "9:00 PM",
    stage: "Quarterfinal",
    matchNo: 100,
  },
  // ── SEMIFINALS ───────────────────────────────────────────────────────────────
  {
    date: "2026-07-14",
    group: "",
    home: "W97 vs W98",
    away: "",
    venue: "AT&T Stadium, Arlington (Dallas)",
    etTime: "3:00 PM",
    stage: "Semifinal",
    matchNo: 101,
  },
  {
    date: "2026-07-15",
    group: "",
    home: "W99 vs W100",
    away: "",
    venue: "Mercedes-Benz Stadium, Atlanta",
    etTime: "3:00 PM",
    stage: "Semifinal",
    matchNo: 102,
  },
  // ── THIRD PLACE ───────────────────────────────────────────────────────────────
  {
    date: "2026-07-18",
    group: "",
    home: "3rd Place Match",
    away: "",
    venue: "Hard Rock Stadium, Miami Gardens",
    etTime: "5:00 PM",
    stage: "Third Place",
    matchNo: 103,
  },
  // ── FINAL ─────────────────────────────────────────────────────────────────────
  {
    date: "2026-07-19",
    group: "",
    home: "🏆 WORLD CUP FINAL 🏆",
    away: "",
    venue: "MetLife Stadium, E. Rutherford, NJ",
    etTime: "3:00 PM",
    stage: "Final",
    matchNo: 104,
  },
];

// Convert all to UTC+3
const MATCHES = SCHEDULE.map((m) => ({
  ...m,
  time: etToUTC3(m.etTime),
}));

// Group by date
const byDate = {};
MATCHES.forEach((m) => {
  if (!byDate[m.date]) byDate[m.date] = [];
  byDate[m.date].push(m);
});
const DATES = Object.keys(byDate).sort();

const FLAG_EMOJI = {
  Mexico: "🇲🇽",
  "South Africa": "🇿🇦",
  "South Korea": "🇰🇷",
  Czechia: "🇨🇿",
  Canada: "🇨🇦",
  "Bosnia & Herzegovina": "🇧🇦",
  USA: "🇺🇸",
  Paraguay: "🇵🇾",
  Qatar: "🇶🇦",
  Switzerland: "🇨🇭",
  Brazil: "🇧🇷",
  Morocco: "🇲🇦",
  Haiti: "🇭🇹",
  Scotland: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  Australia: "🇦🇺",
  Türkiye: "🇹🇷",
  Germany: "🇩🇪",
  Curaçao: "🇨🇼",
  Netherlands: "🇳🇱",
  Japan: "🇯🇵",
  "Ivory Coast": "🇨🇮",
  Ecuador: "🇪🇨",
  Sweden: "🇸🇪",
  Tunisia: "🇹🇳",
  Spain: "🇪🇸",
  "Cape Verde": "🇨🇻",
  Belgium: "🇧🇪",
  Egypt: "🇪🇬",
  "Saudi Arabia": "🇸🇦",
  Uruguay: "🇺🇾",
  Iran: "🇮🇷",
  "New Zealand": "🇳🇿",
  France: "🇫🇷",
  Senegal: "🇸🇳",
  Iraq: "🇮🇶",
  Norway: "🇳🇴",
  Argentina: "🇦🇷",
  Algeria: "🇩🇿",
  Austria: "🇦🇹",
  Jordan: "🇯🇴",
  Portugal: "🇵🇹",
  "DR Congo": "🇨🇩",
  England: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  Croatia: "🇭🇷",
  Ghana: "🇬🇭",
  Panama: "🇵🇦",
  Uzbekistan: "🇺🇿",
  Colombia: "🇨🇴",
};

const STAGE_COLORS = {
  Group: { bg: "#0f172a", accent: "#22c55e", label: "#4ade80" },
  "Round of 32": { bg: "#1e1b4b", accent: "#818cf8", label: "#a5b4fc" },
  "Round of 16": { bg: "#1c1917", accent: "#fb923c", label: "#fdba74" },
  Quarterfinal: { bg: "#1a1a2e", accent: "#e879f9", label: "#f0abfc" },
  Semifinal: { bg: "#1c0010", accent: "#f43f5e", label: "#fb7185" },
  "Third Place": { bg: "#172554", accent: "#60a5fa", label: "#93c5fd" },
  Final: { bg: "#1a0000", accent: "#fbbf24", label: "#fde68a" },
};

function getStageColor(stage) {
  return STAGE_COLORS[stage] || STAGE_COLORS["Group"];
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function isToday(dateStr) {
  const today = new Date();
  const t = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(today.getDate()).padStart(2, "0")}`;
  return dateStr === t;
}

function isPast(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dateStr + "T00:00:00") < today;
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    const t = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(today.getDate()).padStart(2, "0")}`;
    // default to today if in range, else first match day
    return DATES.includes(t) ? t : DATES[0];
  });
  const [liveScores, setLiveScores] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const todayRef = useRef(null);

  // Fetch live scores from Claude API
  const fetchScores = async () => {
    setLoading(true);
    try {
      const todayMatches = MATCHES.filter(
        (m) => isToday(m.date) || isPast(m.date)
      ).slice(-10);
      if (todayMatches.length === 0) {
        setLoading(false);
        return;
      }
      const matchList = todayMatches
        .map((m) => `${m.home} vs ${m.away} (${m.date})`)
        .join(", ");
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [
            {
              role: "user",
              content: `Search for the latest FIFA World Cup 2026 scores for these matches: ${matchList}. Return ONLY a JSON object (no markdown, no extra text) with match keys like "Mexico vs South Africa" and values like {"home":2,"away":1,"status":"FT"} or {"status":"upcoming"}. Status can be: FT (finished), LIVE (in progress), or upcoming.`,
            },
          ],
        }),
      });
      const data = await res.json();
      const text = data.content
        ?.map((b) => b.text || "")
        .join("")
        .trim();
      try {
        const clean = text.replace(/```json|```/g, "").trim();
        const scores = JSON.parse(clean);
        setLiveScores(scores);
        setLastUpdated(new Date().toLocaleTimeString());
      } catch (_) {}
    } catch (_) {}
    setLoading(false);
  };

  useEffect(() => {
    fetchScores();
    const interval = setInterval(fetchScores, 60000);
    return () => clearInterval(interval);
  }, []);

  // Scroll date strip to today
  useEffect(() => {
    if (todayRef.current) {
      todayRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, []);

  const matches = byDate[selectedDate] || [];
  const stageColor =
    matches.length > 0
      ? getStageColor(matches[0].stage)
      : getStageColor("Group");

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg, #020617 0%, #0c1445 50%, #020617 100%)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: "#e2e8f0",
      }}
    >
      {/* Header */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #b91c1c 0%, #1e40af 50%, #065f46 100%)",
          padding: "20px 16px 16px",
          textAlign: "center",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 2 }}>⚽</div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 1,
            color: "#fff",
          }}
        >
          FIFA WORLD CUP 2026™
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#fde68a",
            letterSpacing: 2,
            fontWeight: 600,
          }}
        >
          MATCH SCHEDULE · UTC+3
        </div>
        <div
          style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 4 }}
        >
          {loading
            ? "🔄 Updating scores..."
            : lastUpdated
            ? `✓ Updated ${lastUpdated}`
            : "Scores auto-refresh every minute"}
        </div>
      </div>

      {/* Date Strip */}
      <div
        ref={scrollRef}
        style={{
          display: "flex",
          overflowX: "auto",
          gap: 8,
          padding: "12px 12px",
          background: "rgba(0,0,0,0.4)",
          scrollbarWidth: "none",
          position: "sticky",
          top: 88,
          zIndex: 90,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {DATES.map((d) => {
          const today = isToday(d);
          const past = isPast(d);
          const sel = d === selectedDate;
          const dayMatches = byDate[d];
          const hasLive = dayMatches?.some((m) => {
            const key = `${m.home} vs ${m.away}`;
            return liveScores[key]?.status === "LIVE";
          });
          const date = new Date(d + "T12:00:00");
          return (
            <button
              key={d}
              ref={today ? todayRef : null}
              onClick={() => setSelectedDate(d)}
              style={{
                flexShrink: 0,
                border: "none",
                cursor: "pointer",
                borderRadius: 10,
                padding: "8px 10px",
                minWidth: 52,
                textAlign: "center",
                background: sel
                  ? "linear-gradient(135deg, #2563eb, #7c3aed)"
                  : today
                  ? "rgba(37,99,235,0.25)"
                  : past
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(255,255,255,0.07)",
                border: sel
                  ? "1.5px solid #60a5fa"
                  : today
                  ? "1.5px solid rgba(96,165,250,0.4)"
                  : "1.5px solid transparent",
                transition: "all 0.15s",
                position: "relative",
              }}
            >
              {hasLive && (
                <div
                  style={{
                    position: "absolute",
                    top: 3,
                    right: 3,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#22c55e",
                    animation: "pulse 1s infinite",
                  }}
                />
              )}
              <div
                style={{
                  fontSize: 10,
                  color: sel ? "#bfdbfe" : "#64748b",
                  fontWeight: 600,
                }}
              >
                {date
                  .toLocaleDateString("en-US", { month: "short" })
                  .toUpperCase()}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: sel
                    ? "#fff"
                    : today
                    ? "#93c5fd"
                    : past
                    ? "#475569"
                    : "#cbd5e1",
                  lineHeight: 1.1,
                }}
              >
                {date.getDate()}
              </div>
              <div style={{ fontSize: 9, color: sel ? "#a5b4fc" : "#475569" }}>
                {date
                  .toLocaleDateString("en-US", { weekday: "short" })
                  .toUpperCase()}
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: sel ? "#fbbf24" : "#374151",
                  marginTop: 1,
                }}
              >
                {dayMatches?.length}{" "}
                {dayMatches?.length === 1 ? "match" : "matches"}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Day */}
      <div style={{ padding: "16px 12px 8px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              flex: 1,
              fontSize: 13,
              fontWeight: 700,
              color: "#94a3b8",
              letterSpacing: 1,
            }}
          >
            {isToday(selectedDate) && (
              <span style={{ color: "#22c55e", marginRight: 6 }}>
                ● TODAY —
              </span>
            )}
            {formatDate(selectedDate).toUpperCase()}
          </div>
          <button
            onClick={fetchScores}
            style={{
              background: "rgba(37,99,235,0.2)",
              border: "1px solid rgba(96,165,250,0.3)",
              borderRadius: 8,
              color: "#60a5fa",
              fontSize: 11,
              padding: "4px 10px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {loading ? "⟳" : "↻"} Refresh
          </button>
        </div>

        {/* Stage Label */}
        {matches.length > 0 && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: `${stageColor.accent}22`,
              border: `1px solid ${stageColor.accent}55`,
              borderRadius: 20,
              padding: "3px 12px",
              marginBottom: 12,
              fontSize: 11,
              fontWeight: 700,
              color: stageColor.label,
              letterSpacing: 1,
            }}
          >
            {matches[0].stage === "Final"
              ? "🏆"
              : matches[0].stage === "Semifinal"
              ? "⚡"
              : matches[0].stage === "Quarterfinal"
              ? "🔥"
              : "⚽"}
            {matches[0].stage.toUpperCase()}
          </div>
        )}

        {matches.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: "#475569" }}>
            No matches on this day
          </div>
        )}

        {/* Match Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {matches.map((m, i) => {
            const scoreKey = `${m.home} vs ${m.away}`;
            const scoreAlt = `${m.away} vs ${m.home}`;
            const score = liveScores[scoreKey] || liveScores[scoreAlt];
            const isLive = score?.status === "LIVE";
            const isFT = score?.status === "FT";
            const sc = getStageColor(m.stage);

            return (
              <div
                key={i}
                style={{
                  background: `linear-gradient(135deg, ${sc.bg}ee, rgba(15,23,42,0.95))`,
                  border: isLive
                    ? `1.5px solid ${sc.accent}`
                    : `1px solid rgba(255,255,255,0.08)`,
                  borderRadius: 14,
                  padding: "14px 16px",
                  boxShadow: isLive ? `0 0 20px ${sc.accent}33` : "none",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Live pulse bar */}
                {isLive && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: `linear-gradient(90deg, transparent, ${sc.accent}, transparent)`,
                      animation: "shimmer 2s infinite",
                    }}
                  />
                )}

                {/* Top row: group + time + status */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{ display: "flex", gap: 6, alignItems: "center" }}
                  >
                    {m.group && (
                      <span
                        style={{
                          background: `${sc.accent}22`,
                          color: sc.label,
                          borderRadius: 6,
                          padding: "2px 7px",
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: 1,
                        }}
                      >
                        GRP {m.group}
                      </span>
                    )}
                    {m.matchNo && (
                      <span style={{ color: "#475569", fontSize: 10 }}>
                        M{m.matchNo}
                      </span>
                    )}
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    {isLive && (
                      <span
                        style={{
                          background: "#16a34a",
                          color: "#fff",
                          borderRadius: 5,
                          padding: "2px 7px",
                          fontSize: 10,
                          fontWeight: 700,
                          animation: "fadePulse 1s infinite",
                        }}
                      >
                        ● LIVE
                      </span>
                    )}
                    {isFT && (
                      <span
                        style={{
                          color: "#64748b",
                          fontSize: 10,
                          fontWeight: 600,
                        }}
                      >
                        FT
                      </span>
                    )}
                    <span
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {m.time}
                    </span>
                  </div>
                </div>

                {/* Teams */}
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {/* Home */}
                  <div style={{ flex: 1, textAlign: "right" }}>
                    <div style={{ fontSize: 11, marginBottom: 2 }}>
                      {FLAG_EMOJI[m.home] || "🏳"}
                    </div>
                    <div
                      style={{
                        fontSize: m.away ? 14 : 13,
                        fontWeight: 700,
                        color:
                          isFT && score?.home > score?.away
                            ? "#fbbf24"
                            : "#e2e8f0",
                      }}
                    >
                      {m.home}
                    </div>
                  </div>

                  {/* Score or VS */}
                  <div style={{ textAlign: "center", minWidth: 60 }}>
                    {score && score.home !== undefined ? (
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 900,
                          letterSpacing: 2,
                          color: isLive
                            ? sc.accent
                            : isFT
                            ? "#e2e8f0"
                            : "#64748b",
                        }}
                      >
                        {score.home} - {score.away}
                      </div>
                    ) : (
                      <div
                        style={{
                          fontSize: 11,
                          color: "#334155",
                          fontWeight: 700,
                        }}
                      >
                        VS
                      </div>
                    )}
                  </div>

                  {/* Away */}
                  {m.away && (
                    <div style={{ flex: 1, textAlign: "left" }}>
                      <div style={{ fontSize: 11, marginBottom: 2 }}>
                        {FLAG_EMOJI[m.away] || "🏳"}
                      </div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color:
                            isFT && score?.away > score?.home
                              ? "#fbbf24"
                              : "#e2e8f0",
                        }}
                      >
                        {m.away}
                      </div>
                    </div>
                  )}
                </div>

                {/* Venue */}
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 10,
                    color: "#475569",
                    textAlign: "center",
                  }}
                >
                  📍 {m.venue}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: "20px 16px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 10, color: "#1e293b" }}>
          All times shown in UTC+3 · {MATCHES.length} matches total
        </div>
        <div style={{ fontSize: 10, color: "#1e293b", marginTop: 2 }}>
          June 11 – July 19, 2026 · USA · Canada · Mexico
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
        @keyframes fadePulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
