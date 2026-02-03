import { Monster } from "./monster.js";

export const monsters = [
  new Monster(
    "Rafon",
    "./assets/img/Monsters/Rafon/Rafon_Default.png",
    [
      { name: "Dag", damage: 10, icon: "assets/img/Monsters/Rafon/Rafon_Ability1_Icon.jpg" },
      { name: "Critical Slice", damage: 15, icon: "assets/img/Monsters/Rafon/Rafon_Ability2_Icon.jpg" }
    ],
    { hp: 120, attack: 12, defense: 3 },
    /*1*/
  ),

  new Monster(
    "Trinum",
    "./assets/img/Monsters/Trinum/Trinum_Default.png",
    [
      { name: "Compression", damage: 12, icon: "assets/img/Monsters/Trinum/Trinum_Ability1_Icon.jpg" },
      { name: "Taunt", damage: 14, icon: "assets/img/Monsters/Trinum/Trinum_Ability2_Icon.jpg" }
    ],
    { hp: 130, attack: 14, defense: 5 },
    /*1*/
  ),

  new Monster(
    "Rek",
    "./assets/img/Monsters/Rek/Rek_Default.png",
    [
      { name: "Apocalyptic Blade", damage: 18, icon: "assets/img/Monsters/Rek/Rek_Ability1_Icon.jpg" },
      { name: "Contaminage", damage: 20, icon: "assets/img/Monsters/Rek/Rek_Ability2_Icon.jpg" }
    ],
    { hp: 120, attack: 16, defense: 6 },
    /*2*/
  ),

  new Monster(
    "Skail",
    "./assets/img/Monsters/Skail/Skail_Default.png",
    [
      { name: "Frost Bone", damage: 22, icon: "assets/img/Monsters/Skail/Skail_Ability1_Icon.jpg" },
      { name: "Bite Flake", damage: 18, icon: "assets/img/Monsters/Skail/Skail_Ability2_Icon.jpg" }
    ],
    { hp: 110, attack: 17, defense: 8 },
    /*2*/
  ),

  new Monster(
    "Zersus",
    "./assets/img/Monsters/Zersus/Zersus_Default.png",
    [
      { name: "Infernal Vite", damage: 25, icon: "assets/img/Monsters/Zersus/Zersus_Ability1_Icon.jpg" },
      { name: "Ignition", damage: 20, icon: "assets/img/Monsters/Zersus/Zersus_Ability2_Icon.jpg" }
    ],
    { hp: 115, attack: 20, defense: 10 },
    /*3*/
  ),

  new Monster(
    "Dark Angel",
    "./assets/img/Monsters/DarkAngel/Dark_Angel_Default.png",
    [
      { name: "Shadow Bolt", damage: 30, icon: "assets/img/Monsters/DarkAngel/Dark_Angel_Ability1_Icon.jpg" },
      { name: "Curse", damage: 25, icon: "assets/img/Monsters/DarkAngel/Dark_Angel_Ability2_Icon.jpg" }
    ],
    { hp: 120, attack: 22, defense: 6 },
    /*3*/
  ),

  new Monster(
    "Golem",
    "./assets/img/Monsters/Golem/Golem_Default.png",
    [
      { name: "Rock Punch", damage: 28, icon: "assets/img/Monsters/Golem/Golem_Ability1_Icon.jpg" },
      { name: "Earthquake", damage: 32, icon: "assets/img/Monsters/Golem/Golem_Ability2_Icon.jpg" }
    ],
    { hp: 120, attack: 18, defense: 15 },
    /*4*/
  ),

  new Monster(
    "Vampire",
    "./assets/img/Monsters/Vampire/Vampire_Default.png",
    [
      { name: "Blood Bite", damage: 32, icon: "assets/img/Monsters/Vampire/Vampire_Ability1_Icon.jpg" },
      { name: "Vamp Cut", damage: 30, icon: "assets/img/Monsters/Vampire/Vampire_Ability2_Icon.jpg" }
    ],
    { hp: 120, attack: 25, defense: 10 },
    /*5*/
  ),

  new Monster(
    "Dragon",
    "./assets/img/Monsters/Dragon/Dragon_Default.png",
    [
      { name: "Claw Swipe", damage: 45, icon: "assets/img/Monsters/Dragon/Dragon_Ability1_Icon.jpg" },
      { name: "Tail Slam", damage: 50, icon: "assets/img/Monsters/Dragon/Dragon_Ability2_Icon.jpg" }
    ],
    { hp: 120, attack: 40, defense: 15 },
    /*10*/
  ),


  new Monster(
    "Spider",
    "./assets/img/Monsters/Spider/Spider_Default.png",
    [
      { name: "Web Strike", damage: 28, icon: "assets/img/Monsters/Spider/Spider_Ability1_Icon.jpg" },
      { name: "Venom Rush", damage: 30, icon: "assets/img/Monsters/Spider/Spider_Ability2_Icon.jpg" }
    ],
    { hp: 110, attack: 40, defense: 15 },
    /*10*/
  ),

  new Monster(
    "Glitch",
    "./assets/img/Monsters/Glitch/Glitch_Default.png",
    [
      { name: "Glitch", damage: 0, icon: "assets/img/Monsters/Glitch/Glitch_Ability1_Icon.jpg" },
      { name: "Error 404", damage: 0, icon: "assets/img/Monsters/Glitch/Glitch_Ability2_Icon.jpg" }
    ],
    { hp: 120, attack: 40, defense: 15 },
    /*10*/
  ),


  new Monster(
    "Snair",
    "./assets/img/Monsters/Snair/Snair_Default.png",
    [
      { name: "Glitch", damage: 40, icon: "assets/img/Monsters/Snair/Snair_Ability1_Icon.jpg" },
      { name: "Error 404", damage: 45, icon: "assets/img/Monsters/Snair/Snair_Ability2_Icon.jpg" }
    ],
    { hp: 100, attack: 40, defense: 15 },
    /*10*/
  )
];
