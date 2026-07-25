import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sno-Fest 2026 — Campbellton",
};

const days = [
  { date: "Opening Day", detail: "Sno-Fest Village opens at Sugarloaf Provincial Park — vendors, food, and live entertainment." },
  { date: "All Week", detail: "Snow tubing, skating, sleigh rides, mini putt, and snow sculptures around town." },
  { date: "Family Day", detail: "Special Family Day program — games, crafts, balloon animals, and kids' activities." },
  { date: "Final Day", detail: "Last day to enjoy all the activities — everything is free!" },
];

export default function Year2026() {
  return (
    <main>
      <div className="page-head">
        <h1>Sno-Fest 2026</h1>
        <p>February 2026 · Sugarloaf Provincial Park, Campbellton NB</p>
      </div>
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <div className="schedule">
            {days.map((d) => (
              <div className="day" key={d.date}>
                <span className="date">{d.date}</span>
                <span>{d.detail}</span>
              </div>
            ))}
          </div>
          <div className="banner">
            <h2>Everything is free! / Tout est gratuit !</h2>
            <p>
              Come see us at the Sno-Fest Village and enjoy all the activities
              at no cost. Venez nous voir au Village du Festi-Neige !
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
