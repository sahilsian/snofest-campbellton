import Link from "next/link";
import Snowfall from "@/components/Snowfall";
import Drift from "@/components/Drift";

const activities = [
  {
    icon: "🛷",
    title: "Snow Tubing & Sleigh Rides",
    en: "Thrilling tube sliding and cozy sleigh rides for the whole family.",
    fr: "Glissades sur tube et promenades en traîneau.",
  },
  {
    icon: "⛸️",
    title: "Ice Skating",
    en: "Lace up and glide — skating fun for all ages.",
    fr: "Patinage pour tous les âges.",
  },
  {
    icon: "⛷️",
    title: "Skiing at Sugarloaf",
    en: "Hit the slopes with stunning mountain views and fresh snow.",
    fr: "Dévalez les pentes au parc Sugarloaf.",
  },
  {
    icon: "🎶",
    title: "Live Music",
    en: "Local bands and artists provide the festival soundtrack.",
    fr: "Prestations en direct d'artistes locaux.",
  },
  {
    icon: "⛄",
    title: "Snow Sculptures",
    en: "Discover snow sculptures all over town.",
    fr: "Sculptures de neige partout en ville.",
  },
  {
    icon: "🎨",
    title: "Kids & Crafts",
    en: "Mini putt, balloon animals, games, and an arts & crafts station.",
    fr: "Mini-golf, jeux et bricolage pour les enfants.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Snowfall />
        <h1>Campbellton Sno-Fest</h1>
        <p className="fr">Festi-Neige de Campbellton</p>
        <p className="lede">
          Enjoy the winter magic! A full week of fun for the whole family at
          the Sno-Fest Village in Sugarloaf Provincial Park — and it's all
          free.
        </p>
        <div className="cta-row">
          <Link href="/2026" className="btn btn-primary">
            Sno-Fest 2026
          </Link>
          <Link href="/events" className="btn btn-ghost">
            See the events
          </Link>
        </div>
      </section>
      <Drift />

      <section className="section">
        <div className="container">
          <h2>Exciting Activities for All Ages</h2>
          <p className="sub">Des activités passionnantes pour tous les âges</p>
          <div className="grid">
            {activities.map((a) => (
              <div className="card" key={a.title}>
                <h3>
                  <span aria-hidden="true">{a.icon}</span> {a.title}
                </h3>
                <p>{a.en}</p>
                <p className="fr-line">{a.fr}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <div className="banner">
          <h2>Thank you, sponsors & volunteers ❄</h2>
          <p>
            Sno-Fest wouldn't be possible without our amazing sponsors and
            dedicated volunteers. You truly make all the difference!
          </p>
          <p style={{ fontStyle: "italic" }}>
            Le Festi-Neige ne serait pas possible sans nos précieux
            commanditaires et bénévoles. Vous faites toute la différence !
          </p>
        </div>
      </section>
    </main>
  );
}
