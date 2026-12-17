# Botiano

Botiano is the home of Joel's specialists, bots you buy once and own.

## Layout

- `src/index.html`: the store front page
- `src/anna/`: Anna, Happy Wife Specialist
  - `index.html`: her sales page (the demo video is `assets/anna-demo.mp4`)
  - `app/`: Anna herself, an installable web app that works offline
    - `index.html`: the app
    - `sw.js`: keeps every file on the phone after the first visit
    - `assets/voice/`: her voice, her "meaning" brain and the engine that runs them
- `src/caroline/`: Caroline, Marriage After Thirty Specialist (still to be added here; for now she is served from Muse's upload on the botiano Vercel project)

## Rules for everyone working on this

1. This repository is the single source of truth. Change files here; do not blend or rebuild a copy somewhere else.
2. Change Anna in `src/anna/app/index.html` directly. Do not replace it with another version of Anna.
3. Each new specialist gets its own folder in `src/`, the same way as Anna.
4. Bodyload's old code is kept in the `bodyload-archive` branch.
