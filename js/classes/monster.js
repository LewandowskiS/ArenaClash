export class Monster {
    constructor(name, image, abilities, stats, reward = 1) {
        this.name = name;
        this.image = image;
        this.abilities = abilities;
        this.stats = stats;
        this.reward = reward;

        this.currentHP = stats.hp;
    }

    takeDamage(amount) {
        const reduced = Math.max(amount - this.stats.defense, 0);
        this.currentHP = Math.max(this.currentHP - reduced, 0);
    }

    isAlive() {
        return this.currentHP > 0;
    }

    static createScaled(monsterTemplate, heroLevel) {
        const scale = 1 + (heroLevel - 1) * 0.25

        const scaledStats = {
            hp: Math.round(monsterTemplate.stats.hp * scale),
            attack: Math.round(monsterTemplate.stats.attack * scale),
            defense: Math.round(monsterTemplate.stats.defense * (1 + (heroLevel - 1) * 0.1))
        };

        return new Monster(
            monsterTemplate.name,
            monsterTemplate.image,
            monsterTemplate.abilities,
            scaledStats,
            monsterTemplate.reward
        );
    }
}