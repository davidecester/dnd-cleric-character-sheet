# CLAUDE.md

Guidance for Claude Code sessions working in this repository.

## Project

Mobile-first D&D 3.5 cleric character sheet. Plain static site, no build step:

- `index.html` — markup for all tabs (Overview, Combat, Skills, Magic, Gear, Story)
- `howtoplay/` — read-only page at `/howtoplay` (Catchphrases, How to Play) from the saved sheet, via `js/howtoplay.js`;
  opened by the button after the Story tab's Catchphrases card. Asset paths start with `../`
- `css/styles.css` — all styles ("liquid glass" dark theme, design tokens on `:root`)
- `js/storage.js` → `js/data.js` → `js/feats.js` → `js/classes.js` → `js/app.js` — load in that order
  - `data.js` holds `DEFAULT_DATA` (the character's baseline stats, restored by "Restore original")
  - `feats.js` holds `FEAT_RULES`, short 3.5 feat summaries shown on the Skills and Combat tabs
  - `classes.js` holds `CLASSES`, the 3.5 class tables (BAB, saves, hit die, skill points, spells per day);
    prestige classes go there in the same shape; also `COMBAT_BUFFS`, the buff spells for the Magic tab's Combat Buffs card (typed bonuses
    per caster level; `effMod`/`effBab`/`derivedStats()` in `app.js` add the active ones on top of the saved scores;
    `acQuick` buffs (Shield of Faith, Magic Vestment) and Balance also get switches in the Overview AC card)
  - `app.js` handles rendering, 3.5e rules math and autosave to local storage
  - The Character Build (header "Edit & level up") holds class levels, ability base/racial/items/increases and hp rolls;
    `computeBuild()` derives level, abilities, BAB, saves, max hp, attacks and spells per day from them

Work in progress and open tasks: `docs/NEXT-SESSION.md`.

Open `index.html` directly in a browser to run it. The owner mainly uses it on iPhone Safari,
so check changes at phone width (~360px) and keep Safari quirks in mind (safe-area insets,
overscroll background).
Tablet (≥768px, 2 columns) and desktop (≥1280px, 3 columns) layouts live in the media queries
at the end of `styles.css`; check those widths too when adding or reordering cards.

## Workflow

- Before building, show a short plan and wait for the owner's OK.
- When the chat gets long or moves to a new topic, update `docs/NEXT-SESSION.md`, suggest a new session
  and give a ready-to-paste starter prompt.
- Every update gets its **own new branch** made from the latest `main`, named `claude/<topic>`
  (short, plain words, e.g. `claude/prestige-classes`). Commit, push and **open a pull request
  against `main`** without waiting to be asked. Follow-up changes to the same update go to the
  same branch and PR while it is open.
- GitHub deletes a branch automatically once its PR is merged, so never reuse a merged branch:
  the next update starts a new one from `main`.
- When the owner doesn't merge, wants to decide later, or wants to try different ways, keep the
  work on a branch named `explore/<topic>` (alternatives as `explore/<topic>-<variant>`, e.g.
  `explore/prestige-contemplative`, `explore/prestige-radiant-servant`), each with its own PR.
  Leave these branches and PRs open until the owner decides; never delete them.
- Don't rewrite history on pushed branches (no force-push); use merge commits instead.

## Conventions

- Table rulings that override the books:
  - Alignment domains are allowed whatever the cleric's alignment (Law is open to Caelian, Neutral Good).
    `IGNORE_DOMAIN_ALIGNMENT` in `classes.js`; don't block or warn on it.
  - Divine Metamagic costs only the metamagic feat's level increase in turn attempts (Quicken Spell = 4), not
    1 + the increase as in Complete Divine. `DIVINE_METAMAGIC_HOUSE_RULE` in `classes.js` (false = by the book);
    the Turn Undead card shows it under a collapsed "House rule" tip.
  - Temporary hp (Divine Power, Aid) raise the shown max on the Overview hp card (72 / 72 → 79 / 79) and the max
    stays up until the buff that gave them ends, even once they are spent. Not by the book (temp hp don't raise max
    hp in 3.5); the owner's choice for now. Real hp are never recalculated when the buff ends.
  - Allowed domains, with granted powers and domain spells, are in `DOMAIN_OPTIONS` in `classes.js` (deity: Nature, Magic, Balance, Earth;
    ascension concept: Law, Good, Protection, Inquisition).
  - The Nature domain is the shaman domain from Oriental Adventures (realmshelps.net "Nature (Shaman)"),
    allowed as an exception to the book list. Only this domain; other Oriental Adventures material stays out.
- Never use Pathfinder material (rules, wording, sources), even where it copies 3.5; only D&D 3.5 sources.
- Rules follow D&D 3.5 official sources. Books allowed at the owner's table (use only these for feats,
  spells, prestige classes and rules data):
  - Core: Player's Handbook, Dungeon Master's Guide
  - The Complete series (Arcane, Divine, Warrior, Adventurer, Champion, Mage, Psionic, Scoundrel)
  - Tome of Battle, Spell Compendium
  - Forgotten Realms: Forgotten Realms Campaign Setting, Races of Faerûn, and the Faerûn books tied to the
    character's race (lesser aasimar: Player's Guide to Faerûn)
- Distances are metric (3.5 convention: 5 ft = 1.5 m, so 30 ft = 9 m, 60 ft = 18 m). Don't add feet.
- Match the existing style: vanilla JS in an IIFE, ES5-style (`var`, `function`), no frameworks.
- Colours for numbers: stat numbers are white (`--text-1`) whether the user types them or the sheet works them
  out (AC, saves, BAB, grapple, item counts…). Light blue (`--celestial`) on a stat box means a temporary boost
  (e.g. Balance on AC, `.buffed`); don't use it to mark read-only values. Number colours come only from the `--num`
  variable on `.stat-box` / `.ability-cell` (`.buffed` sets it to light blue): change the variable, don't add colour rules.
- Text that the user reads in view mode should wrap, not be clipped by fixed-width inputs.
  The header uses a view/edit toggle (Edit / Done, SVG icons from `ICONS` via `paintToggle()`); reuse that pattern for
  other sections that need editing.
