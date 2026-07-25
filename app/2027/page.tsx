import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sno-Fest 2027 — Campbellton",
};

export default function Year2027() {
  return (
    <main>
      <div className="page-head">
        <h1>Sno-Fest 2027</h1>
        <p>Coming winter 2027 / À venir hiver 2027</p>
      </div>
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <div className="banner">
            <h2>❄ See you next winter! ❄</h2>
            <p>
              Planning for Sno-Fest 2027 is underway. Dates, schedule, and
              activities will be announced here and on our Facebook page.
            </p>
            <p style={{ fontStyle: "italic" }}>
              La planification du Festi-Neige 2027 est en cours. Les dates et
              la programmation seront annoncées ici et sur notre page Facebook.
            </p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link href="/contact" className="btn btn-primary">
                Get in touch
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
