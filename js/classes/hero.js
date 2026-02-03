// ===============================
//      Hero Class Definition
// ===============================
export class Hero {
  constructor(name, image, uniqueAbilities, ultimate, stats) {
    this.name = name;
    this.image = image;
    this.level=1;

    this.maxMana = 100;
    this.currentMana = 100;

    this.currentHP = stats.hp;

    this.critChance = 0.15; // 15% base crit chance (can be adjusted per hero)
    this.critMultiplier = 1.5; // 150% damage on crits

    this.basicAttacks = [
      {
        name: "Quick Strike",
        damage: 10,
        description: "A fast, standard attack.",
        icon: "assets/img/Shared/Quick_Strike.jpg",
        manaCost: 0
      },
      {
        name: "Heavy Hit",
        damage: 15,
        description: "A slower but stronger hit.",
        icon: "assets/img/Shared/Heavy_Hit.jpg",
        manaCost: 15
      }
    ];

    // Unique abilities (all cost 25 mana)
    this.uniqueAbilities = uniqueAbilities.map(ability => ({
      ...ability,
      manaCost: 25
    }));

    // Ultimate ability (cost 50 mana)
    this.ultimate = {
      ...ultimate,
      manaCost: 50
    };

    this.stats = stats;
  }

  // Refill mana at start of turn
  regainMana(amount = 10) {
    this.currentMana += amount;
    if (this.currentMana > this.maxMana) this.currentMana = this.maxMana;
  }

  // Spend mana
  useMana(amount) {
    if (this.currentMana >= amount) {
      this.currentMana -= amount;
      return true;
    }
    return false;
  }

  // Calculate damage including crit chance
  calculateDamage(baseDamage) {
    const isCrit = Math.random() < this.critChance;
    return isCrit ? Math.floor(baseDamage * this.critMultiplier) : baseDamage;
  }
}