/* =========================================================
   Character defaults
   Edit this file to change Caelian's baseline stats. These are the
   values restored by the "Restore original character sheet" button.
   ========================================================= */
window.CaseFile = window.CaseFile || {};
(function(){
  "use strict";
  var DEFAULT_DATA = {
    name: "Caelian Vàel",
    race: "Lesser Aasimar",
    className: "Cleric",
    level: 7,
    alignment: "Neutral Good",
    // Class levels and ability build: the sheet works out level-based numbers from these
    // (base attack, saves, max hp, spells per day, skill points). Edit them under Edit & level up.
    classes: [ { name:"Cleric", level:7 } ],
    abilityBase:   { str:18, dex:10, con:16, int:10, wis:18, cha:12 },
    abilityRacial: { str:0, dex:0, con:0, int:0, wis:2, cha:2 },
    abilityItems:  { str:0, dex:0, con:0, int:0, wis:2, cha:0 },
    abilityIncreases: { "4":"wis" },
    hpRolls: [8, 7, 7, 7, 7, 7, 8],
    // Planned feat progression (feat levels 1, 3, 6, 9…); the build card offers each one when it's due.
    featPlan: [
      { level:1,  name:"Quicken Spell" },
      { level:3,  name:"Divine Metamagic (Quicken Spell)" },
      { level:6,  name:"Extra Turning" },
      { level:9,  name:"", options:[
        { name:"Extra Turning", why:"+4 more turn attempts: one more quickened spell each day." },
        { name:"Improved Toughness", why:"+1 hp per level, counted in max hp." },
        { name:"Toughness", why:"+3 hp, counted in max hp." },
        { name:"Improved Initiative", why:"+4 initiative: act first, buff or heal before the enemy moves." },
        { name:"Endurance", why:"+4 against fatigue and harsh weather; opens Diehard." },
        { name:"Diehard", why:"Stay conscious and act from −1 to −9 hp (needs Endurance)." },
        { name:"Martial Study (Devoted Spirit)", why:"A Devoted Spirit maneuver for extra melee tricks." }
      ] },
      { level:12, name:"", options:[
        { name:"Extra Turning", why:"+4 more turn attempts: one more quickened spell each day." },
        { name:"Improved Toughness", why:"+1 hp per level, counted in max hp." },
        { name:"Toughness", why:"+3 hp, counted in max hp." },
        { name:"Improved Initiative", why:"+4 initiative: act first, buff or heal before the enemy moves." },
        { name:"Endurance", why:"+4 against fatigue and harsh weather; opens Diehard." },
        { name:"Diehard", why:"Stay conscious and act from −1 to −9 hp (needs Endurance)." },
        { name:"Martial Study (Devoted Spirit)", why:"A Devoted Spirit maneuver for extra melee tricks." }
      ] },
      { level:15, name:"", options:[
        { name:"Extra Turning", why:"+4 more turn attempts: one more quickened spell each day." },
        { name:"Improved Toughness", why:"+1 hp per level, counted in max hp." },
        { name:"Toughness", why:"+3 hp, counted in max hp." },
        { name:"Improved Initiative", why:"+4 initiative: act first, buff or heal before the enemy moves." },
        { name:"Endurance", why:"+4 against fatigue and harsh weather; opens Diehard." },
        { name:"Diehard", why:"Stay conscious and act from −1 to −9 hp (needs Endurance)." },
        { name:"Martial Study (Devoted Spirit)", why:"A Devoted Spirit maneuver for extra melee tricks." }
      ] },
      { level:18, name:"", options:[
        { name:"Extra Turning", why:"+4 more turn attempts: one more quickened spell each day." },
        { name:"Improved Toughness", why:"+1 hp per level, counted in max hp." },
        { name:"Toughness", why:"+3 hp, counted in max hp." },
        { name:"Improved Initiative", why:"+4 initiative: act first, buff or heal before the enemy moves." },
        { name:"Endurance", why:"+4 against fatigue and harsh weather; opens Diehard." },
        { name:"Diehard", why:"Stay conscious and act from −1 to −9 hp (needs Endurance)." },
        { name:"Martial Study (Devoted Spirit)", why:"A Devoted Spirit maneuver for extra melee tricks." }
      ] }
    ],
    featPlanRev: 2,
    shieldRev: 1,
    buildRev: 1,
    levelRev: 7,
    abilities: { str:18, dex:10, con:16, int:10, wis:23, cha:14 },
    hp: { current:72, max:72 },
    bab: 5,
    ac: { armor:8, shield:2, dex:0, size:0, natural:0, deflection:0, misc:0 },
    saves: {
      fort: { base:5, magic:1, misc:0, temp:0 },
      ref:  { base:2, magic:1, misc:0, temp:0 },
      will: { base:5, magic:1, misc:0, temp:0 }
    },
    grapple: { size:0, misc:0 },
    speed: 6,
    balance: { active:false, rounds:0, used:0 },
    buffs: { on:{} },
    skillAcp: -8,
    skills: [
      { name:"Appraise", ability:"int", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Balance", ability:"dex", untrained:true, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Bluff", ability:"cha", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Climb", ability:"str", untrained:true, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Concentration", ability:"con", untrained:true, acp:0, cls:true, ranks:10, misc:0, editable:false },
      { name:"Craft ( )", ability:"int", untrained:true, acp:0, cls:true, ranks:0, misc:0, editable:true },
      { name:"Decipher Script", ability:"int", untrained:false, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Diplomacy", ability:"cha", untrained:true, acp:0, cls:true, ranks:1, misc:0, editable:false },
      { name:"Disable Device", ability:"int", untrained:false, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Disguise", ability:"cha", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Escape Artist", ability:"dex", untrained:true, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Forgery", ability:"int", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Gather Information", ability:"cha", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Handle Animal", ability:"cha", untrained:false, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Heal", ability:"wis", untrained:true, acp:0, cls:true, ranks:0, misc:2, editable:false },
      { name:"Hide", ability:"dex", untrained:true, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Intimidate", ability:"cha", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Jump", ability:"str", untrained:true, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Knowledge (arcana)", ability:"int", untrained:false, acp:0, cls:true, ranks:0, misc:0, editable:true },
      { name:"Knowledge (history)", ability:"int", untrained:false, acp:0, cls:true, ranks:0, misc:0, editable:true },
      { name:"Knowledge (religion)", ability:"int", untrained:false, acp:0, cls:true, ranks:8, misc:0, editable:true },
      { name:"Knowledge (the planes)", ability:"int", untrained:false, acp:0, cls:true, ranks:1, misc:0, editable:true },
      { name:"Listen", ability:"wis", untrained:true, acp:0, cls:false, ranks:0, misc:0, racial:2, editable:false },
      { name:"Move Silently", ability:"dex", untrained:true, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Open Lock", ability:"dex", untrained:false, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Perform ( )", ability:"cha", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:true },
      { name:"Profession ( )", ability:"wis", untrained:false, acp:0, cls:true, ranks:0, misc:0, editable:true },
      { name:"Ride", ability:"dex", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Search", ability:"int", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Sense Motive", ability:"wis", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Sleight of Hand", ability:"dex", untrained:false, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Spellcraft", ability:"int", untrained:false, acp:0, cls:true, ranks:0, misc:0, editable:false },
      { name:"Spot", ability:"wis", untrained:true, acp:0, cls:false, ranks:0, misc:0, racial:2, editable:false },
      { name:"Survival", ability:"wis", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Swim", ability:"str", untrained:true, acp:2, cls:false, ranks:0, misc:0, editable:false },
      { name:"Tumble", ability:"dex", untrained:false, acp:1, cls:false, ranks:0, misc:0, editable:false },
      { name:"Use Magic Device", ability:"cha", untrained:false, acp:0, cls:false, ranks:0, misc:0, editable:false },
      { name:"Use Rope", ability:"dex", untrained:true, acp:0, cls:false, ranks:0, misc:0, editable:false }
    ],
    initiative: { misc:0 },
    attacks: [
      { name:"+1 Longspear", dice:"1d8", enh:1, bonus:"+9", damage:"1d8+7", notes:"Crit ×3 · Piercing · Reach 3 m · Two-handed · Main melee weapon" },
      { name:"Morningstar", dice:"1d8", enh:0, bonus:"+8", damage:"1d8+4", notes:"Crit ×2 · Bludgeoning & piercing · One-handed · With the heavy steel shield, or vs foes inside longspear reach" }
    ],
    armor: "Full Plate",
    shield: "Heavy Steel Shield",
    feats: [
      { name:"Quicken Spell", notes:"" },
      { name:"Divine Metamagic (Quicken Spell)", notes:"" },
      { name:"Extra Turning", notes:"" }
    ],
    powerAttack: 0,
    resistances: { acid:5, cold:5, electricity:5, fire:0, sonic:0 },
    darkvision: 18,
    units: "m",
    ranksRev: 1,
    domainChoice: ["Balance", "Earth"],
    domainChoiceRev: 1,
    turning: { log:[] },
    domainTurning: {},
    domains: {
      balance: "Reflects Caelian's pursuit of equilibrium — weighing extremes rather than favoring either side.",
      earth: "Steadfast defence and battlefield control: Stoneskin, Wall of Stone, Spike Stones."
    },
    domainsRev: 1,
    racialTraits: [
      { text:"Celestial heritage" },
      { text:"Daylight 1/day (spell-like ability)" },
      { text:"Daylight does not need to be prepared as a Cleric spell — use the racial ability" },
      { text:"Darkvision 18 m (see Senses on the Skills tab)" },
      { text:"Resistance to acid 5, cold 5 and electricity 5 (shown under Vitality)" },
      { text:"+2 racial bonus on Listen and Spot (already added on the Skills tab)" }
    ],
    spellLevels: [
      { level:0, dc:16, total:0, remaining:0, spells:[] },
      { level:1, dc:17, total:0, remaining:0, spells:[] },
      { level:2, dc:18, total:0, remaining:0, spells:[] },
      { level:3, dc:19, total:0, remaining:0, spells:[] }
    ],
    equipment: [
      { name:"+1 Longspear" }, { name:"Morningstar" }, { name:"Full Plate" }, { name:"Heavy Steel Shield" },
      { name:"Periapt of Wisdom +2" }, { name:"Cloak of Resistance +1" },
      { name:"Silver holy symbol" }, { name:"Healer's kit (+2 Heal, in Misc)" }, { name:"Spell component pouch" }, { name:"Standard adventuring equipment" }
    ],
    mountGear: [
      { name:"Light Horse" }, { name:"Riding Saddle" }, { name:"Bit and Bridle" }
    ],
    consumables: [
      { name:"Trail rations (days)", qty:40 }
    ],
    otherItems: [],
    ledger: [
      { desc:"Previous funds", amount:25 }, { desc:"Additional funds received", amount:400 },
      { desc:"Light Horse", amount:-75 }, { desc:"Riding Saddle", amount:-10 },
      { desc:"Bit and Bridle", amount:-2 }, { desc:"40 Trail Rations", amount:-20 },
      { desc:"Quest reward", amount:550 }, { desc:"Information and access to a source", amount:-250 },
      { desc:"Stable for the horse", amount:-1 },
      { desc:"Reward Mission - Iron Watch", amount:150 }, { desc:"Imperial Wage", amount:50 },
      { desc:"Quest Reward - Lord Morga", amount:500 }, { desc:"Code of Law of Tyr Morga and Judges", amount:-3 },
      { desc:"Heavy Steel Shield", amount:-30 }
    ],
    ledgerRev: 1,
    appearance: "Caelian “Kael” Vàel, age 21.\n\nIvory-white hair, fair skin lightly tanned by the sun, topaz eyes (with violet and golden-bronze glints), a powerful, resonant voice.\n\nLongspear, heavy armour with a helm, and well-made travelling clothes.",
    backstory: "Caelian Vàel was found as a swaddled infant on the bank of a river that flows down from the Wall, shortly after a violent storm. He was found by Galen and Lilith, during a mission to the Heralds of Ruin.\n\nGalen, a philosopher and scholar of the Veiled Spires, had met Lilith on one of his many journeys, while she served as his escort. A former Blindfolded Judge, Lilith had left the order because she did not share its rigid view of justice, and had settled in the city, earning her living as a guard and escort. Travelling together, the two grew close and fell in love. When they found Caelian, they decided to take him in and raise him as their son.\n\nGalen passed on to Caelian his own curiosity about ancient civilisations, laws, forgotten gods and the mysteries beyond the Wall. Lilith, instead, taught him to fight, to protect others and to keep control in the most dangerous situations. Caelian thus grew up divided between study in the city's many libraries and training with his mother.\n\nTo his friends he was simply Kael: affable, wise and charismatic, he never sought to impose himself as the group's leader. That role belonged naturally to Thalya Nym, a young elf and his best friend. Caelian was her most trusted confidant and adviser, the first she turned to before making a decision, and the one who most often helped the group get out of trouble.\n\nNot everyone, however, appreciated their company. Darian Voss, the spoiled son of one of the city's wealthiest families, amused himself with his cronies by tormenting the weak, convinced that money and prestige guaranteed impunity. Kael and Thalya regularly foiled his plans, defending his victims and making the bullies pay for their abuses, so much so that they earned his hostility.\n\nAnd yet there had always been something unusual about Caelian: a presence hard to ignore, a particular light in his topaz eyes and a natural authority, carried by a powerful, resonant voice, that at times made his words seem greater than the person speaking them.\n\nAs he grew up, Caelian developed a deep aversion to every form of injustice. For him, however, being just does not mean applying the law blindly or punishing without hesitation. Every action must be understood in its own context, and no one can be judged without first weighing their heart.\n\nToday he works alongside Lilith as an independent guard. The two are hired to protect people, escort travellers and watch over sensitive places, also working with the city guard to patrol the streets and defend the community.\n\nNow Caelian is on the road and has found new friends to share the journey with. None of them knows where the adventure will lead them, but he is determined to face it without giving up his principles: understand before judging, defend those who suffer abuse, and seek what is right, even when the answer is not simple.",
    ideal: "Justice through understanding\n\nFor Caelian, justice does not necessarily coincide with the law, with punishment or with mercy. Before judging, the truth must be reconstructed: understanding what happened, why, what alternatives were possible, who was harmed, and how much responsibility truly falls on each person.\n\nContext can lessen or worsen a fault, but it does not erase responsibility. An order does not automatically excuse the one who carries it out, just as understandable motives do not absolve someone who knowingly chooses to strike the innocent. In the same way, repentance deserves a chance only when it comes with taking responsibility and an effort to repair the harm done.\n\nCaelian recognises the value of the law when it serves justice, but refuses to obey it blindly when it protects abuse. His judgement therefore comes from the search for truth, the understanding of context and the weight of individual responsibility.\n\nUnderstand first. Judge next. Act last.\nBecause no one should receive a sentence lighter or harsher than their heart deserves.",
    storyRev: 2,
    howToPlay: "Paragon of Justice. He does what is good and right, not just what is lawful.\n> Doing right is owed, not convenient. When it has a price, I pay it myself.\n\nCreed\n1. Truth first. He asks, investigates and listens before acting. An accusation is not proof: he needs a fact, a witness, or an answer under truth.\n2. Everyone is heard. No judgment before the accused has spoken.\n3. One standard for all. Nobles, beggars, enemies, friends and himself. Above all himself.\n4. Right over law, in the open. When law and right diverge, he follows right without hiding it. He explains his reasons to whoever holds authority and accepts the consequence.\n5. Every wrong gets a fitting reckoning. That can be restitution, an apology or a punishment. Disagreeing with him is not a wrong.\n6. He answers for his calls. That covers his mistakes, decisions made without certainty, and the people he vouches for. If they turn out wrong, he takes the blame and pays.\n\nAt the table\n• Shield first, punish second. When someone defenceless is in danger, he steps in and takes the hit. His protective magic goes to them first and to himself last.\n• Judge, not executioner. With a captive or a quarrel, he holds a quick trial: the accusation, the defence, a verdict.\n• When he can't convince someone: he says what's just once and doesn't escalate. He shares the consequence with them instead of punishing them.\n• Speak for the voiceless. He notices who got hurt and forgotten, and makes the party answer for them.\n• His word is absolute. That holds even for a promise made to a villain.\n• Call out friends too. Calmly, without preaching.\n\nBefore I act\n1. Have they been **heard**?\n2. Do I have a **fact**, or just an accusation?\n3. Who **pays** the cost? It should be me.",
    keyPhrases: "\"No one is condemned unheard.\"\nSignature line. Before any judgment, to give the accused a voice.\n\n\"I judge the deed, not the man.\"\nWhen someone pleads their status, past or good name.\n\n\"Strike me, not them.\"\nWhen someone defenceless is in danger: a prisoner, a captive, a surrendered enemy.\n\n\"Their debt is mine.\"\nWhen I vouch for someone, or share the blame with someone I couldn't convince.\n\n\"If I'm wrong, the price is mine.\"\nWhen I have to decide without certainty, or make a call others doubt.\n\n\"Justice is done. Let it rest.\"\nAfter a verdict or a fight, to close the matter.",
    playRev: 1,
    sessionNotes: ""
  };

  window.CaseFile.DEFAULT_DATA = DEFAULT_DATA;
})();
