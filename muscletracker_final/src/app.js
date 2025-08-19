import React, { useState } from "react";

const exercices = [
  { nom: "Pompes", series: "4 x 15", conseil: "Garde le dos droit" },
  { nom: "Squats", series: "4 x 20", conseil: "Descends à 90° minimum" },
  { nom: "Gainage", series: "3 x 45 sec", conseil: "Rentre le ventre, garde le dos droit" }
];

const repas = [
  { nom: "Poulet + riz + légumes", kcal: 700 },
  { nom: "Omelette + salade + avocat", kcal: 600 }
];

function App() {
  const [jour, setJour] = useState(1);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h1>Muscle Tracker</h1>
      <h2>Jour {jour}</h2>
      
      <h3>Entraînement</h3>
      <ul>
        {exercices.map((ex, idx) => (
          <li key={idx}>
            {ex.nom} — {ex.series} <br />
            <em>{ex.conseil}</em>
          </li>
        ))}
      </ul>

      <h3>Repas conseillés</h3>
      <ul>
        {repas.map((r, idx) => (
          <li key={idx}>
            {r.nom} — {r.kcal} kcal
          </li>
        ))}
      </ul>

      <button onClick={() => setJour(jour + 1)}>Jour suivant</button>
    </div>
  );
}

export default App;
