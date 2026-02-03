import { Hero } from './hero.js';
// ===============================
//      Hero Data
// ===============================
export const heroes = [
  new Hero(
    "Reilo",
    "assets/img/Characters/Reilo/Reilo_Default.png",
    [
      { name: "Fire Ball", damage: 20, description: "Fire Ball", icon: "assets/img/Characters/Reilo/Reilo_Ability1_Icon.jpg" },
      { name: "Heat Shimmer", damage: 15, description: "A quick flash of intense heat", icon: "assets/img/Characters/Reilo/Reilo_Ability2_Icon.jpg" }
    ],
    { name: "Inferno Annihilation", damage: 50, description: "Powerful ultimate dealing massive damage.", icon: "assets/img/Characters/Reilo/Reilo_Ultimate_Icon.jpg" }, // <-- FALTA ICON
    { hp: 120, attack: 25, defense: 10 }
  ),
  new Hero(
    "Astro",
    "assets/img/Characters/Astro/Astro_Default.png",
    [
      { name: "Stellar Beam", damage: 22, description: "Beam of cosmic energy burning foes.", icon: "assets/img/Characters/Astro/Astro_Ability1_Icon.jpg" },
      { name: "Cosmic Ray", damage: 25, description: "Piercing shadow beam", icon: "assets/img/Characters/Astro/Astro_Ability2_Icon.jpg" }
    ],
    { name: "Meteor Shower", damage: 55, description: "Ultimate raining meteors on enemies.", icon: "assets/img/Characters/Astro/Astro_Ultimate_Icon.jpg" },
    { hp: 100, attack: 30, defense: 10 }
  ),
  new Hero(
    "Blaze",
    "assets/img/Characters/Blaze/Blaze_Default.png",
    [
      { name: "Flame Kick", damage: 28, description: "Kicking flame attack.", icon: "assets/img/Characters/Blaze/Blaze_Ability1_Icon.jpg" },
      { name: "Fire Spin", damage: 25, description: "Spinning attack with fire.", icon: "assets/img/Characters/Blaze/Blaze_Ability2_Icon.jpg" }
    ],
    { name: "Inferno Blast", damage: 50, description: "Massive fiery explosion.", icon: "assets/img/Characters/Blaze/Blaze_Ultimate_Icon.jpg" },  // <-- FALTA ICON
    { hp: 115, attack: 27, defense: 11 }
  ),
  new Hero(
    "Frost",
    "assets/img/Characters/Frost/Frost_Default.png",
    [
      { name: "Ice Shard", damage: 27, description: "Throw sharp ice shards.", icon: "assets/img/Characters/Frost/Frost_Ability1_Icon.jpg" },
      { name: "Freeze Step", damage: 22, description: "Slide and freeze enemies.", icon: "assets/img/Characters/Frost/Frost_Ability2_Icon.jpg" }
    ],
    { name: "Glacial Storm", damage: 52, description: "Ultimate ice storm attack.", icon: "assets/img/Characters/Frost/Frost_Ultimate_Icon.jpg" },
    { hp: 120, attack: 26, defense: 12 }
  ),
  new Hero(
    "Volt",
    "assets/img/Characters/Volt/Volt_Default.png",
    [
      { name: "Lightning Jab", damage: 26, description: "Quick electrical punch.", icon: "assets/img/Characters/Volt/Volt_Ability1_Icon.jpg" },
      { name: "Thunder", damage: 29, description: "Kick imbued with electricity.", icon: "assets/img/Characters/Volt/Volt_Ability2_Icon.jpg" }
    ],
    { name: "Thunderstorm", damage: 53, description: "Ultimate electrical barrage.", icon: "assets/img/Characters/Volt/Volt_Ability2_Icon.jpg" },
    { hp: 110, attack: 30, defense: 11 }
  ),
  new Hero(
    "Shade",
    "assets/img/Characters/Shade/Shade_Default.png",
    [
      { name: "Shadow Slash", damage: 40/*40*/, description: "Slash from the shadows.", icon: "assets/img/Characters/Shade/Shade_Ability1_Icon.jpg" },
      { name: "Dark Step", damage: 45/*45*/, description: "Quick teleporting attack.", icon: "assets/img/Characters/Shade/Shade_Ability2_Icon.jpg" }
    ],
    {
      name: "Nightfall", damage: 70/*100*/, description: "Ultimate darkness attack.", icon: "assets/img/Characters/Shade/Shade_Ultimate_Icon.jpg"
    },
    { hp: 120, attack: 40, defense: 12 }
  ),
  new Hero(
    "Terra",
    "assets/img/Characters/Terra/Terra_Default.png",
    [
      { name: "Rock Throw", damage: 24, description: "Throw rocks at enemy.", icon: "assets/img/Characters/Terra/Terra_Ability1_Icon.jpg" },
      { name: "Earth Slam", damage: 28, description: "Smash ground to damage nearby enemies.", icon: "assets/img/Characters/Terra/Terra_Ability2_Icon.jpg" }
    ],
    { name: "Quake", damage: 54, description: "Ultimate earthquake attack.", icon: "assets/img/Characters/Terra/Terra_Ultimate_Icon.jpg" },
    { hp: 125, attack: 26, defense: 15 }
  ),
  new Hero(
    "Nova",
    "assets/img/Characters/Nova/Nova_Default.png",
    [
      { name: "Photon Strike", damage: 30, description: "Light energy attack.", icon: "assets/img/Characters/Nova/Nova_Ability1_Icon.jpg" },
      { name: "Solar Flare", damage: 28, description: "Blinding fire attack.", icon: "assets/img/Characters/Nova/Nova_Ability2_Icon.jpg" }
    ],
    { name: "Supernova", damage: 56, description: "Massive cosmic explosion.", icon: "assets/img/Characters/Nova/Nova_Ultimate_Icon.jpg" },
    { hp: 120, attack: 32, defense: 10 }
  ),
  new Hero(
    "Titan",
    "assets/img/Characters/Titan/Titan_Default.png",
    [
      { name: "Hammer Smash", damage: 27, description: "Smash enemies with huge hammer.", icon: "assets/img/Characters/Titan/Titan_Ability1_Icon.jpg" },
      { name: "Charge", damage: 25, description: "Rush forward and damage enemies.", icon: "assets/img/Characters/Titan/Titan_Ability2_Icon.jpg" }
    ],
    { name: "Colossus", damage: 57, description: "Ultimate giant strike.", icon: "assets/img/Characters/Titan/Titan_Ultimate_Icon.jpg" },
    { hp: 135, attack: 28, defense: 15 }
  )

];
