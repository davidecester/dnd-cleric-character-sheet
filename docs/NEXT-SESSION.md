# Next session: hand-off notes

Context for a new Claude Code chat on this repository. Read `CLAUDE.md` first (workflow, rules,
allowed books, table rulings); this file covers what was in progress and what's still to do.

## Before starting the new chat

1. **Allow the rules websites** for the cloud environment. In the session's title bar, open the
   environment menu → **Edit** → **Network access** → **Limited**, and add these under **Allowed domains**
   (keep "Allow package managers" ticked). Steps: https://code.claude.com/docs/en/cloud-environments#network-access
   - `www.d20srd.org`: official 3.5 SRD (class, domain, spell rules)
   - `www.realmshelps.net`: Forgotten Realms domains (Nature domain link)
   - `dtdnd.neocities.org`: Spell Compendium PDF (Balance domain)
   - `www.enworld.org`: domain lists (only as a pointer; confirm in a D&D book)

## Starter message for the new chat

> Read `CLAUDE.md` and `docs/NEXT-SESSION.md`, then follow "At the start of a session".

## At the start of a session

1. List the open PRs, each with a line on what it does. Don't merge: the owner decides.
2. Sum up "Still to do" below, then wait for the owner to pick what's next.

## Still to do

1. **Domains: done.** All 8 have rules; Nature is the Oriental Adventures shaman domain, allowed by table
   ruling (see `CLAUDE.md`). Two-domain picker in the Character Build; Law notice quotes the PHB rule.
   Caelian's domains are now Balance and Earth (Magic swapped out; saved sheets switch once, `domainChoiceRev`).
   House rules: "Add domain" opens extra domain slots, and "New house-rule domain" lets the owner write their own
   (name, power, 9 spells, optional turning power; `state.customDomains`), picked like the others.
2. **Turning trackers: done.** The Turn Undead card counts attempts used today (with Undo and New day),
   has Divine Metamagic buttons once a "Divine Metamagic (…)" feat is in the feats list (cost = slot increase by house rule, `DIVINE_METAMAGIC_HOUSE_RULE`;
   from `levels` in `feats.js`), and shows Earth / Nature turning cards with their own uses when those domains are chosen.
3. **Level-up button: done.** "Level up to N" in the Character Build opens a guided card: hit die (type or roll)
   → ability +1 at 4/8/12… → skill points (budget, max ranks, cross-class half ranks) → feat if due (from the
   feat plan, or another) → summary of before/after numbers → confirm. "Undo level N" reverses the last one
   (`state.lastLevelUp`). When prestige classes exist, add a class choice as the first step (`lu.cls`).
4. **Prestige classes.** The owner plans one or two; they'll send which. Add each to `CLASSES` in
   `js/classes.js` (BAB, saves, hit die, skill points, spellcasting advance via `casterOf`).
5. **Feat plan, levels 9 to 18:** open. The owner wants a pool of suggestions at each feat level (in `featPlan` options):
   Extra Turning, Improved Toughness, Toughness, Improved Initiative, Endurance, Diehard, Martial Study. No feat is marked as suggested: the owner decides at each level.
6. **Check on the owner's iPhone:** hp digits no longer cropped; icon/label centring with IBM Plex Mono; the `/howtoplay` page.
8. **Combat buffs and touch spells: done.** Combat tab: Melee / Ranged touch (BAB + Str / Dex) in the Attacks card.
   Magic tab: Combat Buffs card toggles Bless, Divine Favor, Shield of Faith, Aid, Bull's Strength, Bear's Endurance, Magic Vestment,
   Prayer, Divine Power, Righteous Might (cleric 9), Stoneskin (Earth, cleric 11), Iron Body (Earth, cleric 15).
   Balance lives there too, and on the Overview's Armor Class card with quick switches for Shield of Faith and Magic Vestment (`acQuick`). The card only switches buffs; values update where they are.
   Same-type bonuses don't stack. Rules from the PHB; d20srd blocks automated reads, so check against the book if in doubt.
7. **How to Play page: done.** `/howtoplay` shows Catchphrases and How to Play, read-only from the saved sheet;
   opened by the button after the Story tab's Catchphrases card. Edits stay on the Story tab.

## Character facts (Caelian Vàel)

- Lesser aasimar (Faerûn, Player's Guide to Faerûn): no level adjustment, Humanoid (planetouched);
  +2 Wis, +2 Cha; darkvision 18 m; resist acid/cold/electricity 5; Daylight 1/day; +2 Listen/Spot.
- Cleric 7, Neutral Good. Base abilities 18/10/16/10/18/12; +1 Wis at level 4; Periapt of Wisdom +2.
- HP rolls 8 (max at 1st), then 7s: 72 max (level 7 rolled 8). Skill ranks: Concentration 10, Knowledge (religion) 8, Knowledge (the planes) 1, Diplomacy 1.
- Feats: Quicken Spell (1), Divine Metamagic (Quicken Spell) (3), Extra Turning (6). No Power Attack (dropped by
  the owner; `featPlanRev` 2 swaps it on old sheets). Levels 9 to 18 open, with the pool above
  (Improved Toughness: +1 hp per level, worked into max hp by `featHp`). Divine
  Metamagic + Quicken costs 4 turn attempts by house rule (5 by the book): he has 9/day now (two quickened spells), 13 from level 9 (three).
- Weapons: one-handed Morningstar works with a shield. Spear and longspear are two-handed
  (no shield except a buckler, −1 attack). Shortspear is one-handed.
- Gear: +1 Longspear (two-handed), Morningstar, Full Plate, Heavy Steel Shield (+2 AC; armor check penalty −8 with the plate), Periapt of Wisdom +2, Cloak of Resistance +1,
  Healer's kit (+2 Heal, in Misc). Gold 1284 gp after the latest ledger lines (Iron Watch, Imperial Wage, Lord Morga, Code of Law, shield −30). Counted items (rations, potions…)
  live in the Gear tab's Items & Consumables card (`state.consumables`, name + qty);
  anything else picked up goes in Other Items (`state.otherItems`).
- Spellbook app (linked on the Magic tab): https://dnd-caelian-spellbook.cesterdav.workers.dev/

## How the owner likes the UI

- Mobile first (iPhone Safari); check 360 px and 820 px with Playwright
  (`executablePath: '/opt/pw-browsers/chromium'`).
- Progressive disclosure: short text plus a "Show more" link (colour only, not bold or italic) rather
  than long blocks.
- Icons as inline SVG (`ICONS` in `app.js`), never text glyphs; icon and label centred together.
- Edit behind Edit / Done toggles; read view shows plain wrapped text.
- Keep rule notices short, and only from D&D 3.5 sources.
- Saved sheets live in the owner's browser (localStorage); data changes need a one-time migration in
  `loadState()` that keeps the owner's own edits.
