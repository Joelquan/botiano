# Botiano build rules (for Muse and every builder)

The GitHub repository Joelquan/botiano is the only source of truth for botiano.com.
Claude checks every change (the "car wash") and Joel approves every launch.

**Building a specialist? Follow `docs/BUILD_A_BOT.md`** (spec template, folder layout, engines, brain, safety guard, install, sales page, store card, car wash). Run `python3 tools/check_bot.py src/<name>` before handing over.

## 1. Never upload to Vercel directly
- Do not create deployments in the Vercel project "botiano" and do not make new Vercel projects for Botiano.
- A direct upload replaces the whole site. On Dec 19-20 this took the fixed Anna and Caroline apps offline (/anna/app/ and /caroline/app/ became "page not found") and removed the logo.

## 2. Work on a branch in the repository
- One branch per task, e.g. `muse/greg-v2` or `muse/new-bot-ezra`. Never commit straight to `main`.
- If you cannot use GitHub, send the files to Joel; he uploads them to a new branch ("Add file" -> "Upload files" -> "Create a new branch").

## 3. Keep the folder layout
- Store page: `src/index.html`
- Each specialist: `src/<name>/index.html` (sales page) and `src/<name>/app/` (the installable app).
- The folder name, the bot's name and her face file must match (no `olive` folder using `face-hannah`).
- Do not touch `vercel.json`, `src/anna/`, `src/caroline/`, `api/` or `brand/` without asking.

## 4. Never replace a bot with an older copy
- Change only the files your task needs. Do not re-upload old versions of Anna or Caroline.
- Anna and Caroline live as installable apps in `src/anna/app/` and `src/caroline/app/`. There is no "Download" button and no single big HTML file.

## 5. Every bot must have, before launch
- A crisis reply that runs before any other answer (suicide, self-harm, "don't want to live" -> caring reply, 988, local emergency number).
- Gentle replies to empty, one-word and off-topic messages.
- 5 to 8 wordings for every question in her brain.
- An installable, offline web app (manifest, service worker, icons). No downloads.
- One price, no paid extras, no paywalls.
- The Botiano visor-b logo; no other brand names (no "Lumitina").
- Scripture-heavy: every answer carries at least one Bible verse, quoted in full with its reference, on top of whatever PDF or book she is built from. Quote the KJV or the World English Bible (both public domain) unless Joel has a licence for another translation. The verse sits alongside the practical help and the safety reply, never in place of them.
- A Verse of the day (morning) and a Verse for the night on her home screen, changing every day, each matched to her topic. See `docs/BUILD_A_BOT.md`, section 5b.
- KnowHoly is Christian-only: every specialist must fit that, or Joel must approve the exception.
- A test list of 40 to 60 real questions with expected answers.

## 6. Write a handoff note
Update `HANDOFF.md` on your branch: what you changed, why, and any open questions.

## 7. Car wash, then launch
Claude tests your branch in seven bays (brain, voice, daily life, install and offline, devices, words, money path).
If it passes, Claude merges it. It goes live only after Joel says yes.
