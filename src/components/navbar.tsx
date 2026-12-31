import Link from "next/link";

import ThemeButton from "@/components/theme-button";

const Navbar = () => (
  <nav className="wrap site-nav" aria-label="Menu principal">
    <Link href="/" className="brand">
      Laegel
    </Link>
    <Link href="/#projets">Projets</Link>
    <Link href="/technos">Technos</Link>
    <Link href="/idees">Idées</Link>
    <Link href="/divers">Divers</Link>
    <ThemeButton />
  </nav>
);

export default Navbar;
