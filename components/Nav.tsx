import Link from "next/link";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand">
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <g
              stroke="#2e86c1"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
              <path d="M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2M5 12l-2-2M5 12l-2 2M19 12l2-2M19 12l2 2" />
            </g>
          </svg>
          Sno-Fest
        </Link>
        <nav className="nav-links" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/events">Events</Link>
          <Link href="/2026" className="pill-year">
            2026
          </Link>
          <Link href="/2027" className="pill-year">
            2027
          </Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
