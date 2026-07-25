export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="snowline" aria-hidden="true">
          ❄ ❅ ❆ ❅ ❄
        </div>
        <p>
          <strong>Campbellton Sno-Fest / Festi-Neige</strong>
        </p>
        <p>
          An annual winter festival celebrating snow sports, outdoor activities,
          and local culture in Campbellton, New Brunswick.
        </p>
        <p style={{ marginTop: "0.5rem", fontStyle: "italic" }}>
          Un festival hivernal annuel à Campbellton, Nouveau-Brunswick.
        </p>
        <p style={{ marginTop: "1rem" }}>
          <a
            href="https://www.facebook.com/snofestcampbelltonnb/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow us on Facebook
          </a>
        </p>
      </div>
    </footer>
  );
}
