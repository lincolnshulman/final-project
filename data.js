/* ==========================================================================
   data.js - Hardcoded JSON data for the whole site.
   Loaded before script.js on every page that needs it.
   Structure: RALLY_DATA = { eras: [...], cars: [...], quiz: [...] }
   ========================================================================== */

const RALLY_DATA = {
  // Used by the filterable / sortable table on index.html
  eras: [
    { name: "Early Endurance Era", start: 1953, end: 1981, years: "1953 – 1981", hpMax: 240, hp: "100 – 240 HP", feature: "Rear-wheel drive, basic roll cages", car: "Lancia Stratos HF / Mini Cooper S" },
    { name: "Group B Era", start: 1982, end: 1986, years: "1982 – 1986", hpMax: 550, hp: "450 – 550+ HP", feature: "All-Wheel Drive (Quattro), Spaceframes", car: "Audi Sport Quattro S1 / Peugeot 205 T16" },
    { name: "Group A Era", start: 1987, end: 1996, years: "1987 – 1996", hpMax: 320, hp: "290 – 320 HP", feature: "Strict production-based homologation", car: "Lancia Delta Integrale / Subaru Impreza" },
    { name: "World Rally Car (WRC)", start: 1997, end: 2021, years: "1997 – 2021", hpMax: 380, hp: "300 – 380 HP", feature: "Active differentials, advanced aerodynamics", car: "Citroën C4 WRC / Ford Focus RS WRC" },
    { name: "Rally1 Hybrid Era", start: 2022, end: 2026, years: "2022 – Present", hpMax: 500, hp: "500+ HP (Boost)", feature: "100kW Plug-in Electric Hybrid + Fossil-free Fuel", car: "Toyota GR Yaris Rally1 / Hyundai i20 N" }
  ],

  // Used by the "Legendary Cars" cards (like buttons + read more) on origins.html
  cars: [
    { id: "stratos", name: "Lancia Stratos HF", era: "1970s", summary: "The first car designed from scratch for rallying.", more: "Its short, wedge-shaped, mid-engine layout (with a Ferrari Dino V6) made it incredibly agile on twisty mountain stages." },
    { id: "quattro", name: "Audi Sport Quattro S1", era: "Group B", summary: "Brought all-wheel drive traction to the top of the sport.", more: "Quattro AWD changed rallying forever, and the S1 pushed the idea to the extreme with a short wheelbase, big wings and over 500 horsepower." },
    { id: "t16", name: "Peugeot 205 T16", era: "Group B", summary: "A tiny hatchback hiding a mid-mounted turbo engine.", more: "Peugeot's turbocharged, mid-engine, all-wheel-drive 205 T16 won the manufacturers' title in both 1985 and 1986." },
    { id: "s4", name: "Lancia Delta S4", era: "Group B", summary: "Twin-charged: a supercharger plus a turbocharger.", more: "The S4 used both a supercharger for low-rev response and a turbo for top-end power, one of the most radical Group B designs." }
  ],

  // Used by the quiz on modern.html
  quiz: [
    { q: "Which famous rally, first held in 1911, crosses snowy Alpine passes?", options: ["Rally Finland", "Monte Carlo Rally", "Safari Rally", "Rally GB"], answer: 1 },
    { q: "Which manufacturer popularized all-wheel drive in rallying with the Quattro?", options: ["Audi", "Ford", "Toyota", "Mini"], answer: 0 },
    { q: "Which year did the Group B era end?", options: ["1984", "1985", "1986", "1990"], answer: 2 },
    { q: "How much power does the electric hybrid unit in a Rally1 car provide?", options: ["50 kW", "100 kW", "200 kW", "300 kW"], answer: 1 },
    { q: "The Lancia Stratos is known for which engine layout?", options: ["Front-engine", "Rear-engine", "Mid-engine", "Rotary"], answer: 2 },
    { q: "Since 2022, WRC cars run on what kind of fuel?", options: ["Standard petrol", "Diesel", "100% sustainable fuel", "Hydrogen"], answer: 2 }
  ]
};
