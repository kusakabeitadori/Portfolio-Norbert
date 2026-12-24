"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <nav className="navbar" aria-label="Navigation principale">
      <a className="brand" href="#accueil" aria-label="Retour à l'accueil">
        NW<span>.</span>
      </a>
      <div className="nav-links">
        <a href="#competences">Compétences</a>
        <a href="#experiences">Expérience</a>
        <a href="#formation">Formation</a>
        <a href="#projets">Projets</a>
        <a href="#cv">CV</a>
        <a href="#contact">Contact</a>
      </div>
      <button className="theme-button" type="button" onClick={toggleTheme} aria-label="Changer le thème">
        {dark ? "☀" : "☾"}
      </button>
    </nav>
  );
}
