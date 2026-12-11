/* =========================================================
   Class tables — D&D 3.5 rules (Player's Handbook)
   Everything that grows with class level: base attack, base saves,
   hit die, skill points and spells per day. Prestige classes go here
   too, in the same shape (add casterOf to advance an existing
   class's spellcasting).
   ========================================================= */
window.CaseFile = window.CaseFile || {};
(function(){
  "use strict";

  // Spells per day by class level (row 0 = level 1), one entry per spell level 0–9.
  // Bonus spells for a high ability and the domain slot are added by the sheet.
  var CLERIC_SPELLS = [
    [3,1], [4,2], [4,2,1], [5,3,2], [5,3,2,1],
    [5,3,3,2], [6,4,3,2,1], [6,4,3,3,2], [6,4,4,3,2,1], [6,4,4,3,3,2],
    [6,5,4,4,3,2,1], [6,5,4,4,3,3,2], [6,5,5,4,4,3,2,1], [6,5,5,4,4,3,3,2], [6,5,5,5,4,4,3,2,1],
    [6,5,5,5,4,4,3,3,2], [6,5,5,5,5,4,4,3,2,1], [6,5,5,5,5,4,4,3,3,2], [6,5,5,5,5,5,4,4,3,3], [6,5,5,5,5,5,4,4,4,4]
  ];

  var CLASSES = {
    "Cleric": {
      hitDie: 8, skillPoints: 2, bab: "medium",
      saves: { fort: "good", ref: "poor", will: "good" },
      caster: { ability: "wis", domains: true, perDay: CLERIC_SPELLS },
      turnsUndead: true
    }
  };

  // Domains Caelian may choose (two at a time). "deity" = his deity's domains; "ascension" =
  // domains of his own divine concept (the god-shards storyline). Each has its granted power and
  // domain spells 1–9 (name + one-line summary, distances in metres), from the source named.
  // Book rule (PHB, cleric): an alignment domain (Chaos, Evil, Good, Law) needs a matching
  // alignment. Table ruling: allowed whatever the alignment, so Law is open to Caelian (Neutral Good).
  var DOMAIN_OPTIONS = [
    // Nature comes from Oriental Adventures (shaman domain, as listed on realmshelps.net). Not on the book
    // list, but the owner allows this domain by table ruling.
    { name:"Nature", group:"deity", source:"Oriental Adventures (shaman domain), allowed by table ruling",
      turning:{ title:"Rebuke animals · plants", desc:"Rebuke or command normal animals or plant creatures, as an evil cleric rebukes undead." },
      power:"Rebuke or command normal animals or plant creatures as an evil cleric rebukes or commands undead. 3 + Charisma modifier times per day.",
      spells:[
        ["Trance", "Meditate to learn about nearby spirits."],
        ["Commune with Lesser Spirit", "Lesser spirit creature answers one question/two levels."],
        ["Possess Animal", "You possess a normal animal."],
        ["Elemental Ward", "Drives elementals away."],
        ["Commune with Greater Spirit", "Any spirit creature answers one question/level."],
        ["Transport via Plants", "Move instantly from one plant to another of the same kind."],
        ["Control Weather", "Changes weather in local area."],
        ["Animal Shapes", "One ally/level polymorphs into chosen animal."],
        ["Shapechange", "Transforms you into any creature, and change forms once per round."]
      ] },
    { name:"Magic", group:"deity", source:"Player's Handbook",
      power:"Use scrolls, wands and other spell-completion or spell-trigger items as a wizard of half your cleric level (at least 1st).",
      spells:[
        ["Nystul's Magic Aura", "Alters an object's magic aura."],
        ["Identify", "Determines properties of a magic item."],
        ["Dispel Magic", "Cancels magical spells and effects."],
        ["Imbue with Spell Ability", "Transfer spells to subject."],
        ["Spell Resistance", "Subject gains SR 12 + level."],
        ["Antimagic Field", "Negates magic within 3 m."],
        ["Spell Turning", "Reflect 1d4+6 spell levels back at caster."],
        ["Protection from Spells", "Confers +8 resistance bonus."],
        ["Mordenkainen's Disjunction", "Dispels magic, disenchants magic items."]
      ] },
    { name:"Balance", group:"deity", source:"Spell Compendium p. 271",
      power:"Once per day, as a free action, add your Wisdom modifier to your Armor Class for 1 round per cleric level.",
      spells:[
        ["Make Whole", "Repairs an object."],
        ["Calm Emotions", "Calms creatures, negating emotion effects."],
        ["Clarity of Mind", "+4 on saves against mind-affecting spells and abilities; reroll concealment miss chance."],
        ["Dismissal", "Forces a creature to return to its native plane."],
        ["Sanctuary, Mass", "One creature/level can't be attacked, and can't attack."],
        ["Banishment", "Banishes 2 HD/level of extraplanar creatures."],
        ["Word of Balance", "Kills, paralyzes, weakens or nauseates nonneutral creatures."],
        ["Protection from Spells", "Confers +8 resistance bonus."],
        ["Weighed in the Balance", "Harms or heals creatures within 9 m of you."]
      ] },
    { name:"Earth", group:"deity", source:"Player's Handbook",
      turning:{ title:"Turn air · rebuke earth", desc:"Turn or destroy air creatures; rebuke, command or bolster earth creatures." },
      power:"Turn or destroy air creatures as a good cleric turns undead; rebuke, command or bolster earth creatures as an evil cleric rebukes undead. 3 + Charisma modifier times per day (supernatural).",
      spells:[
        ["Magic Stone", "Three stones become +1 projectiles, 1d6+1 damage."],
        ["Soften Earth and Stone", "Turns stone to clay or dirt to sand or mud."],
        ["Stone Shape", "Sculpts stone into any shape."],
        ["Spike Stones", "Creatures in area take 1d8 damage, may be slowed."],
        ["Wall of Stone", "Creates a stone wall that can be shaped."],
        ["Stoneskin", "Ignore 10 points of damage per attack."],
        ["Earthquake", "Intense tremor shakes a 24 m radius."],
        ["Iron Body", "Your body becomes living iron."],
        ["Elemental Swarm", "Summons multiple elementals (earth spell only)."]
      ] },
    { name:"Law", group:"ascension", source:"Player's Handbook", alignment:"lawful",
      power:"You cast law spells at +1 caster level.",
      spells:[
        ["Protection from Chaos", "+2 to AC and saves, counter mind control, hedge out elementals and outsiders."],
        ["Calm Emotions", "Calms creatures, negating emotion effects."],
        ["Magic Circle against Chaos", "As protection spells, but 3 m radius and 10 min./level."],
        ["Order's Wrath", "Damages and dazes chaotic creatures."],
        ["Dispel Chaos", "+4 bonus against attacks by chaotic creatures."],
        ["Hold Monster", "As hold person, but any creature."],
        ["Dictum", "Kills, paralyzes, slows or deafens nonlawful subjects."],
        ["Shield of Law", "+4 to AC, +4 resistance, and SR 25 against chaotic spells."],
        ["Summon Monster IX", "Calls extraplanar creature to fight for you (law spell only)."]
      ] },
    { name:"Good", group:"ascension", source:"Player's Handbook", alignment:"good",
      power:"You cast good spells at +1 caster level.",
      spells:[
        ["Protection from Evil", "+2 to AC and saves, counter mind control, hedge out elementals and outsiders."],
        ["Aid", "+1 on attack rolls and saves against fear, 1d8 temporary hp +1/level (max +10)."],
        ["Magic Circle against Evil", "As protection spells, but 3 m radius and 10 min./level."],
        ["Holy Smite", "Damages and blinds evil creatures."],
        ["Dispel Evil", "+4 bonus against attacks by evil creatures."],
        ["Blade Barrier", "Wall of blades deals 1d6/level damage."],
        ["Holy Word", "Kills, paralyzes, blinds or deafens nongood subjects."],
        ["Holy Aura", "+4 to AC, +4 resistance, and SR 25 against evil spells."],
        ["Summon Monster IX", "Calls extraplanar creature to fight for you (good spell only)."]
      ] },
    { name:"Protection", group:"ascension", source:"Player's Handbook",
      power:"Once per day, as a standard action, touch someone to give a resistance bonus equal to your cleric level on their next saving throw (abjuration, lasts 1 hour; supernatural).",
      spells:[
        ["Sanctuary", "Opponents can't attack you, and you can't attack."],
        ["Shield Other", "You take half of subject's damage."],
        ["Protection from Energy", "Absorb 12 points/level of damage from one kind of energy."],
        ["Spell Immunity", "Subject is immune to one spell per four levels."],
        ["Spell Resistance", "Subject gains SR 12 + level."],
        ["Antimagic Field", "Negates magic within 3 m."],
        ["Repulsion", "Creatures can't approach you."],
        ["Mind Blank", "Subject is immune to mental/emotional magic and scrying."],
        ["Prismatic Sphere", "As prismatic wall, but surrounds on all sides."]
      ] },
    { name:"Inquisition", group:"ascension", source:"Spell Compendium p. 275",
      power:"+4 bonus on dispel checks.",
      spells:[
        ["Detect Chaos", "Reveals chaotic creatures, spells or objects."],
        ["Zone of Truth", "Subjects within range cannot lie."],
        ["Detect Thoughts", "Allows \u201clistening\u201d to surface thoughts."],
        ["Discern Lies", "Reveals deliberate falsehoods."],
        ["True Seeing", "Lets you see all things as they really are."],
        ["Geas/Quest", "As lesser geas, plus it affects any creature."],
        ["Dictum", "Kills, paralyzes, slows or deafens nonlawful subjects."],
        ["Shield of Law", "+4 to AC, +4 resistance, and SR 25 against chaotic spells."],
        ["Imprisonment", "Entombs subject beneath the earth."]
      ] }
  ];
  var IGNORE_DOMAIN_ALIGNMENT = true;
  // Table ruling: Divine Metamagic costs only the metamagic feat's slot increase in turn attempts
  // (Quicken Spell = 4). Complete Divine says 1 + the increase (Quicken = 5): set false to go back.
  var DIVINE_METAMAGIC_HOUSE_RULE = true;
  function divineMetamagicCost(levels){ return DIVINE_METAMAGIC_HOUSE_RULE ? levels : 1 + levels; }

  // Base attack: good = level, medium = ¾ level, poor = ½ level.
  function classBab(prog, lvl){
    if (prog === "good") return lvl;
    if (prog === "medium") return Math.floor(lvl * 3 / 4);
    return Math.floor(lvl / 2);
  }
  // Base save: good = 2 + ½ level, poor = ⅓ level.
  function classSave(prog, lvl){ return prog === "good" ? 2 + Math.floor(lvl / 2) : Math.floor(lvl / 3); }
  // Bonus spells per day for a spell level from the casting ability modifier (PHB Table 1-1).
  function bonusSpells(mod, spellLevel){
    if (spellLevel < 1 || mod < spellLevel) return 0;
    return Math.floor((mod - spellLevel) / 4) + 1;
  }
  // Character levels that grant a feat (1, 3, 6, 9…) and an ability increase (4, 8, 12…).
  function isFeatLevel(lvl){ return lvl === 1 || lvl % 3 === 0; }
  function isAbilityLevel(lvl){ return lvl % 4 === 0; }

  // Combat buffs (Player's Handbook spells): the Combat tab's toggles. effects(cl) gives the
  // bonuses at caster level cl as [target, bonus type, value]; bonuses of the same type don't
  // stack (the highest counts), penalties always do. Targets: str/con/dex, attack, damage, ac,
  // deflection, natural, armor (enhancement on armor), saves, skills, grapple.
  // Also: babFull (BAB = character level), large (size Large), temp, dr, notes.
  // acQuick: also a quick switch on the Overview's Armor Class card (acText = its short line).
  // tempHp(cl): temporary hp gained when switched on (put in the Overview's hp card, lost when it ends).
  var COMBAT_BUFFS = [
    { key:"bless", name:"Bless", level:1, dur:function(cl){ return cl + " min"; },
      effects:function(){ return { mods:[["attack","morale",1]], notes:["+1 morale on saves against fear (Bless)."] }; },
      desc:function(){ return "+1 morale on attack rolls and on saves against fear. You and allies within 15 m."; } },
    { key:"divineFavor", name:"Divine Favor", level:1, dur:function(){ return "1 min"; },
      effects:function(cl){ var b = Math.max(1, Math.min(3, Math.floor(cl / 3))); return { mods:[["attack","luck",b],["damage","luck",b]] }; },
      desc:function(cl){ var b = Math.max(1, Math.min(3, Math.floor(cl / 3))); return "+" + b + " luck on attack and weapon damage rolls (+1 per 3 caster levels, max +3)."; } },
    { key:"shieldOfFaith", name:"Shield of Faith", level:1, acQuick:true, dur:function(cl){ return cl + " min"; },
      acText:function(cl){ return "+" + Math.min(5, 2 + Math.floor(cl / 6)) + " deflection"; },
      effects:function(cl){ return { mods:[["deflection","deflection",Math.min(5, 2 + Math.floor(cl / 6))]] }; },
      desc:function(cl){ return "+" + Math.min(5, 2 + Math.floor(cl / 6)) + " deflection bonus to AC, touch AC too (+2, +1 per 6 caster levels)."; } },
    { key:"aid", name:"Aid", level:2, dur:function(cl){ return cl + " min"; },
      effects:function(cl){ return { mods:[["attack","morale",1]], temp:"1d8+" + Math.min(10, cl) + " (Aid)", notes:["+1 morale on saves against fear (Aid)."] }; },
      tempHp:function(cl){ return 1 + Math.floor(Math.random() * 8) + Math.min(10, cl); },
      desc:function(cl){ return "+1 morale on attack rolls and on saves against fear, and 1d8+" + Math.min(10, cl) + " temporary hp. Doesn't stack with Bless's attack bonus."; } },
    { key:"bullsStrength", name:"Bull's Strength", level:2, dur:function(cl){ return cl + " min"; },
      effects:function(){ return { mods:[["str","enhancement",4]] }; },
      desc:function(){ return "+4 enhancement bonus to Strength. Doesn't stack with Divine Power or Iron Body."; } },
    { key:"bearsEndurance", name:"Bear's Endurance", level:2, dur:function(cl){ return cl + " min"; },
      effects:function(){ return { mods:[["con","enhancement",4]] }; },
      desc:function(){ return "+4 enhancement bonus to Constitution: more hp and Fortitude. The hp go when it ends."; } },
    { key:"magicVestment", name:"Magic Vestment", level:3, acQuick:true, dur:function(cl){ return cl + " h"; },
      acText:function(cl){ return "+" + Math.max(1, Math.min(5, Math.floor(cl / 4))) + " armor"; },
      effects:function(cl){ return { mods:[["armor","enhancement",Math.max(1, Math.min(5, Math.floor(cl / 4)))]] }; },
      desc:function(cl){ return "Armor gains a +" + Math.max(1, Math.min(5, Math.floor(cl / 4))) + " enhancement bonus (+1 per 4 caster levels). Doesn't stack with the armor's own enhancement."; } },
    { key:"prayer", name:"Prayer", level:3, dur:function(cl){ return cl + " rounds"; },
      effects:function(){ return { mods:[["attack","luck",1],["damage","luck",1],["saves","luck",1],["skills","luck",1]], notes:["Prayer: foes within 12 m take −1 on attacks, damage, saves and skill checks."] }; },
      desc:function(){ return "+1 luck on attack, weapon damage, saves and skill checks for you and allies; foes take −1. Doesn't stack with Divine Favor's luck."; } },
    { key:"divinePower", name:"Divine Power", level:4, dur:function(cl){ return cl + " rounds"; },
      effects:function(cl){ return { mods:[["str","enhancement",6]], babFull:true, temp:cl + " (Divine Power)" }; },
      tempHp:function(cl){ return cl; },
      desc:function(cl){ return "Base attack becomes your character level (extra attacks when it reaches +6), +6 enhancement bonus to Strength, " + cl + " temporary hp."; } },
    { key:"righteousMight", name:"Righteous Might", level:5, dur:function(cl){ return cl + " rounds"; },
      effects:function(cl){
        var dr = cl >= 15 ? 9 : cl >= 12 ? 6 : 3;
        return { mods:[["str","size",4],["con","size",4],["natural","enhancement",2],["attack","size",-1],["ac","size",-1],["grapple","size",4]],
          large:true, dr:"DR " + dr + "/evil (Righteous Might)",
          notes:["Large: reach 3 m, 3 m × 3 m space; weapons grow with you (Large damage shown)."] };
      },
      desc:function(cl){
        var dr = cl >= 15 ? 9 : cl >= 12 ? 6 : 3;
        return "Grow to Large: +4 size bonus to Str and Con, +2 natural armor, −1 attack and AC, +4 grapple, reach 3 m, Large weapon damage, DR " + dr + "/evil (6 at caster level 12, 9 at 15).";
      } },
    { key:"stoneskin", name:"Stoneskin", level:6, domain:"Earth", dur:function(cl){ return (cl * 10) + " min or until used up"; },
      effects:function(cl){ return { mods:[], dr:"DR 10/adamantine (Stoneskin: ends after stopping " + Math.min(150, cl * 10) + " damage)" }; },
      desc:function(cl){ return "DR 10/adamantine. Ends once it has stopped " + Math.min(150, cl * 10) + " damage (10 per caster level, max 150). Earth domain 6th-level spell."; } },
    { key:"ironBody", name:"Iron Body", level:8, domain:"Earth", dur:function(cl){ return cl + " min"; },
      effects:function(){
        return { mods:[["str","enhancement",6],["dex","penalty",-6]], dr:"DR 15/adamantine (Iron Body)",
          notes:["Iron Body: speed halved, armor check penalty −8, half damage from acid and fire; immune to blindness, critical hits, ability damage, deafness, disease, drowning, electricity, poison and stunning."] };
      },
      desc:function(){ return "+6 enhancement bonus to Str, −6 Dex, DR 15/adamantine, speed halved, armor check penalty −8; immune to critical hits, poison, electricity and more. Earth domain 8th-level spell."; } }
  ];
  // Cleric level when a spell level first becomes castable (1st at 1, 2nd at 3 … 9th at 17).
  function spellLevelFrom(sl){ return Math.max(1, sl * 2 - 1); }

  window.CaseFile.COMBAT_BUFFS = COMBAT_BUFFS;
  window.CaseFile.spellLevelFrom = spellLevelFrom;
  window.CaseFile.CLASSES = CLASSES;
  window.CaseFile.DOMAIN_OPTIONS = DOMAIN_OPTIONS;
  window.CaseFile.IGNORE_DOMAIN_ALIGNMENT = IGNORE_DOMAIN_ALIGNMENT;
  window.CaseFile.DIVINE_METAMAGIC_HOUSE_RULE = DIVINE_METAMAGIC_HOUSE_RULE;
  window.CaseFile.divineMetamagicCost = divineMetamagicCost;
  window.CaseFile.findDomain = function(name){
    return DOMAIN_OPTIONS.filter(function(d){ return d.name === name; })[0] || null;
  };
  window.CaseFile.classBab = classBab;
  window.CaseFile.classSave = classSave;
  window.CaseFile.bonusSpells = bonusSpells;
  window.CaseFile.isFeatLevel = isFeatLevel;
  window.CaseFile.isAbilityLevel = isAbilityLevel;
})();
