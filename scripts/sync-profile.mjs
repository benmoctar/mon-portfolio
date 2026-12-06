import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { parse } from "yaml";

const autopilot = resolve(process.env.JOB_AUTOPILOT_DIR ?? join(homedir(), "projets-perso", "job-autopilot"));
const source = join(autopilot, "data", "profile.yaml");
const cvDir = join(autopilot, "cv", "web");

if (!existsSync(source)) {
  console.error(`Profil introuvable : ${source}`);
  process.exit(1);
}

const profile = parse(readFileSync(source, "utf8"));
const { phone, ...identity } = profile.identity;

const visible = (variant) => (entry) => !entry.tags || entry.tags.includes(variant);

const variants = Object.entries(profile.variants).map(([id, v]) => ({
  id,
  headline: v.headline,
  summary: v.summary.trim(),
  cv: `/cv/${v.file}.pdf`,
}));

const publicProfile = {
  identity,
  variants,
  experience: profile.experience.map((e) => ({
    ...e,
    start: String(e.start),
    end: String(e.end),
    bullets: e.bullets.filter(visible("fullstack")).map((b) => b.text),
  })),
  projects: profile.projects.map((p) => ({
    ...p,
    bullets: p.bullets.map((b) => b.text),
  })),
  education: profile.education.map(({ tags, ...e }) => e),
  skills: profile.skills,
  languages: profile.languages,
};

mkdirSync("src/content", { recursive: true });
writeFileSync("src/content/profile.json", JSON.stringify(publicProfile, null, 2) + "\n");

mkdirSync("public/cv", { recursive: true });
for (const file of readdirSync("public/cv")) rmSync(join("public/cv", file));
for (const v of Object.values(profile.variants)) {
  const pdf = join(cvDir, `${v.file}.pdf`);
  if (existsSync(pdf)) copyFileSync(pdf, join("public/cv", `${v.file}.pdf`));
  else console.warn(`CV manquant : ${pdf} (lancer scripts/build-cv.sh --web dans job-autopilot)`);
}

console.log(`Profil synchronisé depuis ${source}`);
