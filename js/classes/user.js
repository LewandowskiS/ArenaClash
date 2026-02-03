// ===============================
//      User Class Definition
// ===============================
export class User {
  static users = [];
  constructor(username, password, profileImage = null) {
    this.username = username;
    this.password = password;
    this.level = 1;
    this.wins = 0;
    this.heroPoints = 0; // total points earned by wins
    this.selectedHero = null;
    this.profileImage = profileImage;
    this.fechaVictory = new Date();

    // Each hero starts at level 1
    this.heroLevels = {
      Reilo: 1,
      Astro: 1,
      // Add others dynamically later if needed
    };
  }

  // -------------------------------
  // HERO AND LEVEL MANAGEMENT
  // -------------------------------
  selectHero(hero) {
    this.selectedHero = hero;
    this.save();
    localStorage.setItem("currentUser", JSON.stringify(this));
  }

  getHeroLevel(heroName) {
    return this.heroLevels[heroName] || 1;
  }

  addWin() {
    this.wins++;
    this.fechaVictory = new Date();
    this.save();
  }

  addHeroPoints(puntos = 1) {
    this.heroPoints += puntos;
    this.save();
  }

  getHeroPoints() {
    return this.heroPoints;
  }

  removeHeroPoints(puntos = 1) {
    this.heroPoints = Math.max(0, this.heroPoints - puntos);
    this.save();
  }


  static getAllUsers() {
    this.users = []; // reinicia el array

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const data = localStorage.getItem(key);

      // Evita claves que no sean usuarios
      try {
        const obj = JSON.parse(data);
        if (obj && obj.username && obj.password) {
          const user = Object.assign(new User(), obj);
          this.users.push(user);
        }
      } catch (e) { }
    }
    return this.users;
  }

  getHeroLevelCost(heroName) {
    const currentLevel = this.getHeroLevel(heroName);
    return Math.pow(2, currentLevel - 1); // doubles each level
  }

  levelUpHero(heroName) {
    const currentLevel = this.getHeroLevel(heroName);
    const cost = this.getHeroLevelCost(heroName);

    if (this.heroPoints >= cost && currentLevel < 10) {
      this.heroPoints -= cost;
      this.heroLevels[heroName] = currentLevel + 1;
      this.save();
      return true;
    }
    return false;
  }

  // -------------------------------
  // HERO STATS SCALING (mejorado)
  // -------------------------------
  getScaledHeroStats(hero) {
    const heroLevel = this.getHeroLevel(hero.name);
    const multiplier = 1.1 ** (heroLevel - 1); // +10% por nivel

    // Escalado de stats base
    const scaledMaxMana = Math.round((hero.maxMana || 100) * multiplier);

    const scaledStats = {
      ...hero.stats,
      attack: Math.round(hero.stats.attack * multiplier),
      defense: Math.round(hero.stats.defense * multiplier),
      hp: Math.round(hero.stats.hp * multiplier),
    };

    // Escalado de habilidades (daño)
    const scaledBasicAttacks = hero.basicAttacks.map(a => ({
      ...a,
      damage: Math.round(a.damage * multiplier),
    }));

    const scaledUniqueAbilities = hero.uniqueAbilities.map(a => ({
      ...a,
      damage: Math.round(a.damage * multiplier),
    }));

    const scaledUltimate = {
      ...hero.ultimate,
      damage: Math.round(hero.ultimate.damage * multiplier),
    };

    return {
      ...hero,
      stats: scaledStats,
      maxMana: scaledMaxMana,
      basicAttacks: scaledBasicAttacks,
      uniqueAbilities: scaledUniqueAbilities,
      ultimate: scaledUltimate,
      level: heroLevel // Agregar nivel actual
    };
  }
  updateHeroStats(heroName, scaledStats, level) {
    this.heroLevels[heroName] = level;
    this.save();
  }

  // -------------------------------
  // NUEVO: OBTENER HEROE COMPLETO ESCALADO
  // -------------------------------
  getFullHeroWithStats(hero) {
    const scaled = this.getScaledHeroStats(hero);

    return {
      ...scaled,
      name: hero.name,
      image: hero.image,
      basicAttacks: scaled.basicAttacks,
      uniqueAbilities: scaled.uniqueAbilities,
      ultimate: scaled.ultimate,
      stats: scaled.stats,
      maxMana: scaled.maxMana,
      currentHP: scaled.stats.hp,
      currentMana: scaled.maxMana,
      critChance: hero.critChance || 0.15,
      critMultiplier: hero.critMultiplier || 1.5
    };
  }
  // -------------------------------
  // LOGIN / REGISTER / UPDATE
  // -------------------------------
  static login(username, password) {
    const data = localStorage.getItem(username);
    if (!data) return null;

    const userData = JSON.parse(data);
    if (userData.password === password) {
      const loggedUser = new User(
        userData.username,
        userData.password,
        userData.profileImage
      );
      loggedUser.level = userData.level;
      loggedUser.wins = userData.wins;
      loggedUser.heroPoints = userData.heroPoints;
      loggedUser.selectedHero = userData.selectedHero;
      loggedUser.heroLevels = userData.heroLevels;

      return loggedUser;
    }

    return null;
  }

  static register(username, password, profileImage = null) {
    if (localStorage.getItem(username)) return null;

    if (profileImage == null) {
      profileImage = "assets/img/Characters/Reilo/Reilo_Default.png";
    }

    const newUser = new User(username, password, profileImage);
    newUser.save();
    return newUser;
  }

  updateProfile({ username, password, profileImage }) {
    const oldUsername = this.username;

    if (username) this.username = username;
    if (password) this.password = password;
    if (profileImage !== undefined) this.profileImage = profileImage;

    if (oldUsername !== this.username) {
      localStorage.removeItem(oldUsername);
    }

    this.save();
    localStorage.setItem("currentUser", JSON.stringify(this));
  }

  static exist(username) {
    return localStorage.getItem(username);
  }

  static toBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }


  // -------------------------------
  // SAVE / LOAD
  // -------------------------------
  save() {
    localStorage.setItem(this.username, JSON.stringify(this));
  }

  static load(username) {
    const data = localStorage.getItem(username);
    return data ? Object.assign(new User(), JSON.parse(data)) : null;
  }
}
