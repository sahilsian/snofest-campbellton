import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Campbellton Sno-Fest",
};

export default function Contact() {
  return (
    <main>
      <div className="page-head">
        <h1>Contact</h1>
        <p>Get in touch / Contactez-nous</p>
      </div>
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <div className="contact-card">
            <h2 style={{ marginBottom: "1rem" }}>❄ Reach out ❄</h2>
            <p>
              The fastest way to reach the Sno-Fest team is through our
              Facebook page — programs, updates, and announcements are posted
              there first.
            </p>
            <p style={{ fontStyle: "italic" }}>
              La façon la plus rapide de nous joindre est via notre page
              Facebook — la programmation et les annonces y sont publiées en
              premier.
            </p>
            <p>
              <a
                href="https://www.facebook.com/snofestcampbelltonnb/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Message us on Facebook
              </a>
            </p>
            <p>
              📍 Sugarloaf Provincial Park, Campbellton, New Brunswick
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
