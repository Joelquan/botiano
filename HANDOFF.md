# Handoff log
Newest first. Each entry: date, who, branch, what changed, why, open questions.

- 2026-12-22, Claude: Anna conversation bank. Source: `specs/anna-conversation.py`. Rebuild with `python3 tools/build_conversation.py --kjv <Bible-kjv folder>`; never edit `conversation.js` by hand. Fixed a missing brace that made most unmatched messages get the "fine day" reply. Help line numbers were checked on official pages on this date; re-check every six months.
- 2026-12-20, Claude: added RULES.md. Muse's Dec 19-20 direct uploads (8 new specialists, legal pages) are live on Vercel but not yet in this repository; they still need to be brought in and car-washed.

## Facts, surveys, quotes, extra verses
Edit `specs/anna-banks.py`, then run `tools/build_banks.py` (add `--texts` to check quotes against the original books), then `tools/build_conversation.py`. Every fact and survey needs a real study and link. Every quote must match its book word for word. The feeds and home cards are in `src/anna/app/banks-ui.js`.

## Verse cards and memories
`tools/draw_verse_cards.py` draws the seven weekday backgrounds (original art; no downloaded pictures). `src/anna/app/memories.js` is the photo album: photos and notes live only in this phone's IndexedDB (`anna.memories`), nothing is uploaded. Joel's own quotes are in `OWN` in `specs/anna-banks.py`, signed "Founder of Anchored Husbands".
