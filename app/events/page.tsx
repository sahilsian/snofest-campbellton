import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events — Campbellton Sno-Fest",
};

const events = [
  {
    title: "Sno-Fest Village",
    en: "The heart of the festival at Sugarloaf Provincial Park — local vendors, food, entertainment, and a fun-filled atmosphere. All activities are free!",
    fr: "Le cœur du festival au parc provincial Sugarloaf — vendeurs locaux, nourriture et ambiance festive. Toutes les activités sont gratuites !",
  },
  {
    title: "Family Day",
    en: "Special Family Day events with a full program of activities. Check our Facebook page for the schedule.",
    fr: "Événements spéciaux de la Fête de la famille. Consultez la programmation sur notre page Facebook.",
  },
  {
    title: "Around Town",
    en: "Snow sculptures all over town, plus special activities at the museum, library, and art gallery.",
    fr: "Sculptures de neige en ville et activités spéciales au musée, à la bibliothèque et à la galerie d'art.",
  },
  {
    title: "Concerts & Games",
    en: "Live music from local bands, games, and dancing the night away at the village.",
    fr: "Musique en direct, jeux et danse jusqu'au bout de la nuit.",
  },
];

export default function Events() {
  return (
    <main>
      <div className="page-head">
        <h1>Events</h1>
        <p>A full week of winter fun / Une semaine complète de plaisir</p>
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid">
            {events.map((e) => (
              <div className="card" key={e.title}>
                <h3>❅ {e.title}</h3>
                <p>{e.en}</p>
                <p className="fr-line">{e.fr}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
