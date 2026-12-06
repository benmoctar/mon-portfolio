export const metrics = [
  { value: 51, suffix: "", label: "tests automatisés sur l'API Alumni" },
  { value: 3, suffix: " mois", label: "en production chez Ehope" },
  { value: 8, suffix: "", label: "développeurs dans l'équipe Scrum" },
  { value: 1, suffix: " an", label: "de développement web en entreprise" },
];

export const roles = ["Java / Spring Boot", "Angular", "TypeScript", "React Native"];

export type ProjectShowcase = {
  id: string;
  featured?: boolean;
  flow?: string[];
  highlights?: string[];
  link?: { label: string; url: string };
};

export const projectShowcase: ProjectShowcase[] = [
  {
    id: "alumni",
    featured: true,
    flow: ["Angular 22", "API Spring Boot 4", "PostgreSQL"],
    highlights: ["JWT + lien magique", "Comptes limités AMU", "OpenAPI", "51 tests"],
  },
  {
    id: "autopilot",
    flow: ["Sourcing", "Scoring", "Adaptation", "Relecture", "Candidature", "Relance"],
  },
  { id: "escalade" },
  { id: "srv" },
];

export const terminal = {
  title: "candidature · zsh",
  command:
    "curl -X POST https://votre-entreprise/api/stages \\\n  -d '{\"candidat\": \"Bichara Moctar\", \"duree\": \"5-6 mois\", \"debut\": \"2027-03\"}'",
  response: [
    "{",
    "  \"statut\": \"EN_RECHERCHE\",",
    "  \"formation\": \"M2 IDL · Aix-Marseille Université\",",
    "  \"stack\": [\"Java\", \"Spring Boot\", \"Angular\", \"React Native\"],",
    "  \"lieu\": \"Marseille ou partout en France\",",
    "  \"debut\": \"mars 2027\"",
    "}",
  ],
  status: "HTTP/1.1 201 Created · en attente de votre réponse",
};
