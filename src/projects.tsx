import type { ReactNode } from "react";

import Headset from "@/components/headset";
import { withBase } from "@/utils/links";

export type Project = {
  id: string; // "project:" in an article's front matter
  name: string;
  color: string; // like #2fe39a, used unless the article sets its own "color:"
  shape: string; // drawn by the board (see board.ts), unless the article sets its own "shape:"
  pitch: string;
  picture: ReactNode;
  soon: string[]; // titles of articles still to be written
};

const image = (file: string, alt: string) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={withBase(`/images/projects/${file}`)} alt={alt} />
);

const covers = [
  ["#d08a3c", "#5b2f1a"],
  ["#3c7fd0", "#15294d"],
  ["#b8455c", "#3b1120"],
  ["#5aa06a", "#17351f"],
  ["#8a6bd0", "#251a4d"],
  ["#c9b458", "#4a3d12"],
  ["#4fb3b8", "#123c40"],
  ["#a9a9b5", "#33333d"],
];

export const projects: Project[] = [
  {
    id: "vr",
    name: "VR sous Linux",
    color: "#2fe39a",
    shape: "headset",
    pitch: "Faire marcher un casque et des jeux là où rien n'est prévu pour.",
    picture: <Headset />,
    soon: [],
  },
  {
    id: "songe",
    name: "Songe",
    color: "#6f93ff",
    shape: "moon",
    pitch:
      "Un RPG tactique calme, joué à l'intérieur des rêves. Chaque combat est un puzzle à plusieurs solutions.",
    picture: image("songe.jpg", "L'île du Sanctuaire dans Songe, la nuit"),
    soon: ["Un RPG sans pression", "Construire un jeu avec des agents"],
  },
  {
    id: "skillcrafter",
    name: "Skillcrafter",
    color: "#ff4f9a",
    shape: "biscuit",
    pitch:
      "Vous êtes apprenti, doué et paresseux. Votre maîtresse a renoncé aux livres : vous apprendrez dehors.",
    picture: (
      <div className="pixels">
        {image("skillcrafter-maitresse.png", "La maîtresse, stupéfaite")}
        {image("skillcrafter-biscuit.png", "Un biscuit entamé")}
      </div>
    ),
    soon: ["Tuer ses propres idées", "Un testeur qui ne s'amuse jamais"],
  },
  {
    id: "steamglass",
    name: "Steamglass",
    color: "#8fd62f",
    shape: "library",
    pitch:
      "Mon lanceur Steam, écrit en Rust. Il ouvre ma bibliothèque et lance mes jeux, y compris en VR.",
    picture: (
      <div className="library" aria-hidden="true">
        <span>
          Bibliothèque <em>Jouer en VR</em>
        </span>
        {covers.map(([from, to]) => (
          <i key={from} style={{ background: `linear-gradient(160deg, ${from}, ${to})` }} />
        ))}
      </div>
    ),
    soon: ["Écrire son propre lanceur Steam"],
  },
];
