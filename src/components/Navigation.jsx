// src/components/Navigation.jsx
import React from "react";

const Navigation = () => {
  return (
    <nav>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px" }}>
        <li>Accueil</li>
        <li>À Propos</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};

export default Navigation;
