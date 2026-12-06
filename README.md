# Portfolio · Bichara Moctar

Portfolio de développeur full-stack (Java / Spring Boot / Angular, TypeScript / React Native), avec les CV téléchargeables.

🔗 [Voir le site](https://mon-portfolio-ashy.vercel.app)

## Stack

Next.js (export statique), TypeScript, Tailwind CSS 4, Motion.

## Contenu

Le contenu ne s'écrit pas à la main : il vient du profil maître de Job Autopilot, la même source que les CV.

```bash
npm run sync
```

Le script lit `~/projets-perso/job-autopilot/data/profile.yaml` (ou `$JOB_AUTOPILOT_DIR/data/profile.yaml`), écrit `src/content/profile.json` sans le numéro de téléphone, et copie dans `public/cv/` les CV PDF de `cv/web/` (générés par `scripts/build-cv.sh --web`, sans le numéro de téléphone).

`src/content/showcase.ts` ne contient que la mise en scène : chiffres clés, projets mis en avant, démo du terminal.

## Développement

```bash
npm install
npm run dev
npm run build
```

Le build produit un site statique dans `out/`, déployable tel quel sur Vercel.
