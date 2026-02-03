// combat.js
import { Hero } from './classes/hero.js';
import { Monster } from './classes/monster.js';
import { User } from './classes/user.js';

// --- Get player and enemy from localStorage ---
const currentUserData = JSON.parse(localStorage.getItem('currentUser'));
const currentUser = Object.assign(new User(), currentUserData);
const selectedEnemy = JSON.parse(localStorage.getItem('selectedEnemy'));
scaleEnemyInPlace(selectedEnemy, currentUser);

// --- Validate ---
if (!currentUser) {
  alert("You must be logged in to enter combat.");
  window.location.href = 'login.html';
} else if (!selectedEnemy) {
  alert("No enemy selected. Redirecting to your profile.");
  window.location.href = 'profile.html';
}

// --- Warn user about leaving ---
window.addEventListener('beforeunload', (event) => {
  event.preventDefault();
  event.returnValue = "Leaving now will lose all combat progress!";
});

const hero = currentUser.getFullHeroWithStats(currentUser.selectedHero);
const heroName = hero.name ?? hero;
const heroImage = hero.image ?? `assets/img/Characters/${heroName}/${heroName}_Default.png`;

const enemyName = selectedEnemy.name;
const enemyImage = selectedEnemy.image;

const heroBox = document.getElementById('yourHeroBox');
const enemyBox = document.getElementById('enemyBox');

// --- Shared default ability icons ---
const sharedQuick = "assets/img/Shared/Quick_Strike.jpg";
const sharedHeavy = "assets/img/Shared/Heavy_Hit.jpg";
const unknownIcon = "assets/img/UI/question_mark.png";

const heroLayer = document.querySelector('#yourHeroBox .bg-layer');
const enemyLayer = document.querySelector('#enemyBox .bg-layer');

let ultimateCooldownTurns = 4; // how many hero turns until ultimate recharges
let ultimateCooldownCounter = 0; // current progress

const exitBtn = document.getElementById("exit");


//Listado de todos los fondos
const backgrounds = [
  "assets/img/Combat_Background1.gif",
  "assets/img/Combat_Background2.gif",
  "assets/img/Combat_Background3.gif",
  "assets/img/Combat_Background4.gif",
  "assets/img/Combat_Background5.gif",
  "assets/img/Combat_Background6.gif",
  "assets/img/Combat_Background7.jpg",
  "assets/img/Combat_Background8.gif",
  "assets/img/Combat_Background9.gif",
  "assets/img/a.gif",
  "assets/img/Combat_Background10.gif",
  "assets/img/Combat_Background11.jpg",
  "assets/img/Combat_Background12.gif",
  "assets/img/Combat_Background13.gif",
  "assets/img/Combat_Background14.gif",
  "assets/img/Combat_Background15.webp",
  "assets/img/Combat_Background16.gif",
  "assets/img/Combat_Background17.gif",
  "assets/img/Combat_Background18.gif"
];
// --- AUTO-LEVEL ENEMY BASED ON CURRENT HERO LEVEL ---
function scaleEnemyInPlace(enemy, currentUser) {
  const currentHeroName = currentUser.selectedHero?.name;
  const heroLevel = currentHeroName ? currentUser.getHeroLevel(currentHeroName) : 1;
  const enemyLevel = Math.max(1, Math.floor(heroLevel * 0.20));
  const multiplier = 1.1 ** (enemyLevel - 1);

  // Modificar el enemigo directamente
  enemy.stats.hp = Math.round(enemy.stats.hp * multiplier);
  enemy.stats.attack = Math.round(enemy.stats.attack * multiplier);
  enemy.stats.defense = Math.round(enemy.stats.defense * multiplier);
  enemy.level = enemyLevel;

  if (enemy.basicAttacks) {
    enemy.basicAttacks.forEach(a => {
      a.damage = Math.round((a.damage || 10) * multiplier);
    });
  }

  if (enemy.abilities) {
    enemy.abilities.forEach(a => {
      a.damage = Math.round((a.damage || 15) * multiplier);
    });
  }

  console.log("ENEMIGO ESCALADO:", {
    héroe: currentHeroName,
    nivelHéroe: heroLevel,
    nivelEnemigo: enemyLevel
  });
}
//Aplicar fondo random
function applyRandomBackground() {
  const heroBox = document.getElementById("yourHeroBox");
  const enemyBox = document.getElementById("enemyBox");

  // pick one random image for both
  const bgImage = backgrounds[Math.floor(Math.random() * backgrounds.length)];
  //IFs por si acaso algo va mal
  if (heroBox) heroBox.querySelector(".bg-layer").style.backgroundImage = `url('${bgImage}')`;
  if (enemyBox) enemyBox.querySelector(".bg-layer").style.backgroundImage = `url('${bgImage}')`;
}

// call this after DOM loads
window.addEventListener("DOMContentLoaded", applyRandomBackground);


// --- Place characters ---
function placeCharacter(box, imgSrc, isEnemy = false) {
  const wrapper = document.createElement('div');
  //añade una clase según es heroe o enemigo
  wrapper.classList.add(isEnemy ? 'enemy-wrapper' : 'hero-wrapper');
  wrapper.style.position = 'absolute';
  wrapper.style.bottom = '0';

  //Coloco al personaje según es heroe o villano
  wrapper.style.left = isEnemy ? '45%' : '55%'; // positions near each side of screen
  wrapper.style.transform = 'translateX(-50%)';
  wrapper.style.zIndex = '-1';
  wrapper.style.display = 'flex';
  wrapper.style.justifyContent = 'center';
  wrapper.style.alignItems = 'flex-end';
  wrapper.style.width = '450px';
  wrapper.style.height = '680px';

  const img = document.createElement('img');
  img.src = imgSrc;
  img.alt = isEnemy ? enemyName : heroName;
  img.style.width = '100%';
  img.style.height = '100%';
  img.style.objectFit = 'contain';
  img.style.filter = isEnemy ? 'drop-shadow(0 0 10px red)' : 'drop-shadow(0 0 10px purple)';
  img.classList.add(isEnemy ? 'enemy-character' : 'hero-character');

  wrapper.appendChild(img);
  box.appendChild(wrapper);
}

placeCharacter(heroBox, heroImage);
placeCharacter(enemyBox, enemyImage, true);

// --- Ensure enemy has basic attacks ---
if (!selectedEnemy.basicAttacks) {
  selectedEnemy.basicAttacks = [
    { name: "Quick Strike", icon: sharedQuick, damage: 10 },
    { name: "Heavy Hit", icon: sharedHeavy, damage: 20 }
  ];
}

// --- Load abilities to slots ---
function loadAbilities(character, isEnemy = false) {
  //Prefijo para saber si se carga sobre el enemigo o el heroe
  const prefix = isEnemy ? 'enemyAb' : 'heroAb';


  //Si es enemigo carga sus propias abliities, si es heroe carga las uniqueAbilities 
  let allAbilities = isEnemy
    ? [...(character.abilities || []), ...(character.basicAttacks || [])]
    : [...(character.uniqueAbilities || []), ...(character.basicAttacks || [])];

  //Asegura que solo hay 4 habilidades
  allAbilities = allAbilities.slice(0, 4);
  while (allAbilities.length < 4) {
    allAbilities.push({ name: "Unknown", icon: unknownIcon, damage: 10 });
  }
  /*---------------------------------------------------------------------------*/

  //Recorre las habilidades y las inserta donde debe
  allAbilities.forEach((ab, i) => {
    //Busca donde colocar el icono
    const slot = document.getElementById(`${prefix}${i + 1}`);
    if (!slot) return;

    //Busca el icono del ataque
    const iconToUse = ab.icon && ab.icon.trim() !== "" ? ab.icon : unknownIcon;
    slot.style.backgroundImage = `url(${iconToUse})`;
    slot.style.backgroundSize = 'cover';
    slot.style.backgroundPosition = 'center';
    slot.style.backgroundRepeat = 'no-repeat';
    slot.title = ab.name ?? 'Ability';
  });
}

// --- Load ultimate icons ---
function loadUltimateIcon(character, isEnemy = false) {

  const target = document.getElementById(isEnemy ? 'enemyprofileIco' : 'profileIco');
  if (!target) return;
  const ultimateIcon = (!isEnemy && character.ultimate && character.ultimate.icon)
    ? character.ultimate.icon
    : unknownIcon; // enemy shows ? if no ultimate
  target.style.backgroundImage = `url(${ultimateIcon})`;
  target.style.backgroundSize = 'cover';
  target.style.backgroundPosition = 'center';
  target.style.backgroundRepeat = 'no-repeat';
  target.style.borderRadius = '50%';
  //Dependiendo si es enemigo o no pone el sombreado rojo o morado
  target.style.boxShadow = isEnemy ? '0 0 20px red' : '0 0 20px purple';
}

// --- Load UI ---
loadAbilities(hero);
loadAbilities(selectedEnemy, true);
loadUltimateIcon(hero);
loadUltimateIcon(selectedEnemy, true);

// --- Set names ---
document.querySelector('#heroName h1').textContent = heroName;
document.querySelector('#enemyName h1').textContent = enemyName;

// --- Initialize HP/Mana ---
hero.currentHP = hero.stats.hp;
hero.currentMana = hero.maxMana ?? hero.stats.mana ?? 100;
selectedEnemy.currentHP = selectedEnemy.stats.hp;
selectedEnemy.currentMana = selectedEnemy.maxMana ?? selectedEnemy.stats.mana ?? 100;

console.log("HÉROE ESCALADO PARA COMBATE:", {
  nombre: hero.name,
  nivel: hero.level,
  HP: `${hero.currentHP}/${hero.stats.hp}`,
  Mana: hero.maxMana,
  ataque: hero.stats.attack,
  defensa: hero.stats.defense,
  dañoHabilidad: hero.uniqueAbilities?.[0]?.damage,
  dañoUltimate: hero.ultimate?.damage
});
console.log("DAÑO DE ATAQUES BÁSICOS:", {
  nivel: hero.level,
  basico1: hero.basicAttacks[0]?.damage,
  basico2: hero.basicAttacks[1]?.damage,
  habilidad1: hero.uniqueAbilities[0]?.damage,
  ultimate: hero.ultimate?.damage
});
// --- Floating text ---
//----Turns---
function showFloatingText(targetBox, text, color = 'white') {
  const msg = document.createElement('div');
  msg.textContent = text;
  msg.classList.add("heroDisplayText");
  msg.style.position = 'absolute';
  msg.style.top = '450px';
  msg.style.left = '50%';
  msg.style.transform = 'translateX(-50%)';
  msg.style.color = color;
  msg.style.fontWeight = 'bold';
  msg.style.fontSize = '62px';
  msg.style.textShadow = '0 0 0px black';
  msg.style.zIndex = '100';
  targetBox.appendChild(msg);
  //Para que el mensaje se elimine
  setTimeout(() => msg.remove(), 1000);
}

// --- Ability overlay animation ---
// --- Overlay for abilities ---
function showAbilityOverlay(box, ability, callback) {
  const overlay = document.createElement('div');
  overlay.style.position = 'absolute';
  overlay.style.top = '-100%';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgb(255, 255, 255)';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = '200';
  overlay.style.transition = 'top 0.3s ease';

  const img = document.createElement('img');
  img.src = ability.icon ?? unknownIcon;
  img.alt = ability.name ?? 'Ability';
  img.style.width = '250px';
  img.style.height = '250px';
  img.style.objectFit = 'cover';
  img.style.marginBottom = '10px';
  img.style.borderRadius = "20px";
  overlay.appendChild(img);

  const name = document.createElement('p');
  name.classList.add("heroAbilityName");
  name.textContent = ability.name ?? 'Unknown';
  name.style.fontSize = '44px';
  name.style.fontWeight = 'bold';
  name.style.color = '#222';
  overlay.appendChild(name);

  box.appendChild(overlay);

  // Drop down
  requestAnimationFrame(() => {
    overlay.style.top = '0';
  });

  // Wait a bit, then lift
  setTimeout(() => {
    overlay.style.top = '-100%';
    overlay.addEventListener('transitionend', () => {
      overlay.remove();
      if (callback) callback();
    }, { once: true });
  }, 800); // overlay stays visible for 0.8s
}


// --- Add this function to create an affect layer on enemyBox ---
function showAbilityAffectOnEnemy(abilityIndex, isUltimate = false) {
  const affectLayer = document.createElement('div');
  affectLayer.classList.add('enemy-affect-layer');
  affectLayer.style.position = 'absolute';
  affectLayer.style.top = '0';
  affectLayer.style.left = '0';
  affectLayer.style.width = '100%';
  affectLayer.style.height = '100%';
  affectLayer.style.filter = "brightness(150%) contrast(120%)";
  affectLayer.style.backgroundSize = 'cover';
  affectLayer.style.backgroundPosition = 'center';
  affectLayer.style.backgroundRepeat = 'no-repeat';
  affectLayer.style.zIndex = '1';
  affectLayer.style.opacity = '0';
  affectLayer.style.transition = 'opacity 0.3s ease';

  // ✅ If it's an ultimate, change file name pattern
  const fileName = isUltimate
    ? `${hero.name}_Ultimate_Affect`
    : `${hero.name}_Ability${abilityIndex + 1}_Affect`;

  const basePath = `assets/img/Characters/${hero.name}/${fileName}`;
  const gifPath = `${basePath}.gif`;
  const pngPath = `${basePath}.png`;

  // ✅ Try to load GIF first, fallback to PNG
  const testImg = new Image();
  testImg.onload = () => {
    affectLayer.style.backgroundImage = `url('${gifPath}')`;
  };
  testImg.onerror = () => {
    affectLayer.style.backgroundImage = `url('${pngPath}')`;
  };
  testImg.src = gifPath;

  // ✅ Add to enemy box
  enemyBox.appendChild(affectLayer);

  // ✅ Fade in
  requestAnimationFrame(() => {
    affectLayer.style.opacity = '1';
  });

  // ✅ Auto remove after short delay (adjust timing as needed)
  setTimeout(() => {
    affectLayer.style.opacity = '0';
    affectLayer.addEventListener('transitionend', () => affectLayer.remove(), { once: true });
  }, 1200);

  return affectLayer;
}

function showAbilityAffectOnHero(abilityIndex, isUltimate = false) {
  const affectLayer = document.createElement('div');
  affectLayer.classList.add('hero-affect-layer');
  affectLayer.style.position = 'absolute';
  affectLayer.style.top = '0';
  affectLayer.style.left = '0';
  affectLayer.style.width = '100%';
  affectLayer.style.height = '100%';
  affectLayer.style.backgroundSize = 'cover';
  affectLayer.style.filter = "brightness(110%) contrast(120%)";
  affectLayer.style.backgroundPosition = 'center';
  affectLayer.style.backgroundRepeat = 'no-repeat';
  affectLayer.style.zIndex = '1';
  affectLayer.style.opacity = '0';
  affectLayer.style.transition = 'opacity 0.3s ease';

  // Determine file name pattern
  const fileName = isUltimate
    ? `${selectedEnemy.name}_Ultimate_Affect`
    : `${selectedEnemy.name}_Ability${abilityIndex + 1}_Affect`;

  const basePath = `assets/img/Monsters/${selectedEnemy.name}/${fileName}`;
  const gifPath = `${basePath}.gif`;
  const pngPath = `${basePath}.png`;

  // Try to load GIF first, fallback to PNG
  const testImg = new Image();
  testImg.onload = () => {
    affectLayer.style.backgroundImage = `url('${gifPath}')`;
  };
  testImg.onerror = () => {
    affectLayer.style.backgroundImage = `url('${pngPath}')`;
  };
  testImg.src = gifPath;

  // Add to hero box
  heroBox.appendChild(affectLayer);

  // Fade in
  requestAnimationFrame(() => {
    affectLayer.style.opacity = '1';
  });

  // Auto remove after short delay
  setTimeout(() => {
    affectLayer.style.opacity = '0';
    affectLayer.addEventListener('transitionend', () => affectLayer.remove(), { once: true });
  }, 1200);

  return affectLayer;
}

//Animación que se utiliza siempre despues de cada ataque
function showUniversalDamageAffect(targetBox) {
  const affectLayer = document.createElement('div');
  affectLayer.classList.add('universal-damage-affect');
  affectLayer.style.position = 'absolute';
  affectLayer.style.top = '0';
  affectLayer.style.left = '0';
  affectLayer.style.width = '100%';
  affectLayer.style.height = '100%';
  affectLayer.style.backgroundImage = `url('assets/img/Monsters/Rek/Rek_Ability1_Affect.png')`;
  affectLayer.style.backgroundSize = 'cover';
  affectLayer.style.backgroundPosition = 'center';
  affectLayer.style.backgroundRepeat = 'no-repeat';
  affectLayer.style.zIndex = '3';
  affectLayer.style.opacity = '0';
  affectLayer.style.transition = 'opacity 0.25s ease';

  targetBox.appendChild(affectLayer);

  requestAnimationFrame(() => {
    affectLayer.style.opacity = '0.5';
  });

  // Fade out and remove after short duration
  setTimeout(() => {
    affectLayer.style.opacity = '0';
    affectLayer.addEventListener('transitionend', () => affectLayer.remove(), { once: true });
  }, 600);
}

// --- Update HP/Mana bars ---
function updateBars(character, prefix = '') {
  //Si el character es enemigo se le añade el prefix
  const hpBar = document.getElementById(`${prefix}hps`);
  const manaBar = document.getElementById(`${prefix}mana`);

  // Update the pseudo-element via CSS variable
  if (hpBar) {
    const hpPercent = (character.currentHP / character.stats.hp) * 100;
    //Actualiza css
    hpBar.style.setProperty(
      prefix === 'enemy' ? '--enemy-hp-width' : '--hp-width',
      `${hpPercent}%`
    );
    hpBar.setAttribute('data-value', `${character.currentHP}/${character.stats.hp}`);
  }

  if (manaBar && character.currentMana !== undefined && character.maxMana !== undefined) {
    const manaPercent = (character.currentMana / character.maxMana) * 100;
    manaBar.style.setProperty(
      prefix === 'enemy' ? '--enemymana-width' : '--mana-width',
      `${manaPercent}%`
    );
    manaBar.setAttribute('data-value', `${character.currentMana}/${character.maxMana}`);
  }
}


// --- Turn highlight, Se ilumina el lado del que le toca atacar ---
function setTurnHighlight() {
  heroBox.style.filter = isHeroTurn ? 'brightness(100%)' : 'brightness(50%)';
  enemyBox.style.filter = isHeroTurn ? 'brightness(50%)' : 'brightness(100%)';
}

// --- End combat ---
// --- End combat with full-screen overlay ---
function endCombat(heroWon) {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '-100%';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = '500';
  overlay.style.transition = 'top 0.5s ease';

  const msg = document.createElement('div');
  //Si gana pone Victory, si pierde Defeat
  msg.classList.add("textoResultado");
  msg.textContent = heroWon ? '🏆 VICTORY!' : '💀 DEFEAT!';
  msg.style.fontSize = '100px';
  msg.style.fontWeight = 'bold';
  //Cambia de color según pierde o gane
  msg.style.color = heroWon ? 'lime' : 'red';
  msg.style.textShadow = '0 0 20px black';
  overlay.appendChild(msg);
  document.body.appendChild(overlay);

  const btnNext = document.createElement('button');
  btnNext.textContent = ' NEXT ';
  btnNext.style.position = 'absolute';
  btnNext.style.top = '60vh';
  btnNext.style.padding = '10px 20px';
  btnNext.style.letterSpacing = '5px';
  btnNext.style.fontFamily = 'KnightWarrior';
  btnNext.style.fontSize = '20px';
  btnNext.style.color = '#fff';
  btnNext.style.backgroundColor = '#54B227';
  btnNext.style.borderRadius = '10px';
  btnNext.style.boxShadow = '0 0 30px 2px black';
  btnNext.style.left = '50vw';
  btnNext.style.cursor = 'pointer';
  btnNext.style.transition = 'all 0.1s';
  btnNext.classList.add("btnNext");
  overlay.appendChild(btnNext);
  document.body.appendChild(overlay);

  localStorage.removeItem('selectedEnemy');

  //Se le registra al usuario la victoria y se guarda
  const user = Object.assign(new User(), currentUser);
  if (heroWon) {
    btnNext.style.boxShadow = '0 0 30px 2px lightgreen';
    user.addWin();
  } else {
    btnNext.style.backgroundColor = '#D42A2A';
    btnNext.style.boxShadow = '0 0 30px 2px red';
  }
  user.save();
  localStorage.setItem("currentUser", JSON.stringify(user));

  // Drop down
  requestAnimationFrame(() => {
    overlay.style.top = '0';
  });

  btnNext.addEventListener("click", () => {
    localStorage.setItem("battleResult", heroWon ? "win" : "lose");
    window.location.replace("roulette.html");
  });
}

// --- Apply damage ---
function applyDamage(target, damage, isEnemyTarget) {
  if (target.currentHP <= 0) return;
  target.currentHP = Math.max(0, target.currentHP - damage);
  updateBars(target, isEnemyTarget ? 'enemy' : '');


  showUniversalDamageAffect(isEnemyTarget ? enemyBox : heroBox);

  // --- Add shake animation ---
  const wrapper = document.querySelector(isEnemyTarget ? '.enemy-wrapper' : '.hero-wrapper');
  if (wrapper) {
    wrapper.classList.add('taking-damage');
    wrapper.addEventListener('animationend', () => {
      wrapper.classList.remove('taking-damage');
    }, { once: true });
  }

  if (target.currentHP <= 0) {
    const heroWon = isEnemyTarget;
    endCombat(heroWon);
  }
}

// --- Use mana ---
function useMana(character, amount) {
  character.currentMana = Math.max(0, character.currentMana - amount);
  updateBars(character, character === hero ? '' : 'enemy');
}

// --- Regain mana per turn ---
function regainMana(character, amount = 10) {
  //Math min para que no supere el máximo
  character.currentMana = Math.min(character.maxMana, character.currentMana + amount);
  updateBars(character, character === hero ? '' : 'enemy');
}

// --- Hero Turn ---
function heroTurn() {
  if (hero.currentHP <= 0 || selectedEnemy.currentHP <= 0) return;
  setTurnHighlight();
  regainMana(hero);

  //Carga las habilidades del heroe
  // --- Handle ultimate cooldown ---
  if (ultimateOnCooldown) {
    ultimateCooldownCounter++;
    if (ultimateCooldownCounter >= ultimateCooldownTurns) {
      ultimateOnCooldown = false;
      ultimateReady = true;
      ultimateCooldownCounter = 0;

      const ultIcon = document.getElementById('profileIco');
      ultIcon.style.filter = 'drop-shadow(0 0 25px gold)';
      ultIcon.classList.add('ready');
      showFloatingText(heroBox, 'Ultimate Ready Again!', 'gold');
    }
  }

  const abilities = [...(hero.uniqueAbilities || []), ...(hero.basicAttacks || [])].slice(0, 4);

  abilities.forEach((ability, i) => {
    const slot = document.getElementById(`heroAb${i + 1}`);
    //cambia el estilo del ratón si está encima de un icono de ataque
    slot.style.cursor = isHeroTurn ? 'url("../assets/img/cursor_hover.png")' : 'url("../assets/img/cursor_default.png")';
    slot.onclick = null;

    if (isHeroTurn) {
      slot.onclick = () => {
        if (!isHeroTurn || selectedEnemy.currentHP <= 0) return;

        //  Prevent spamming — disable ALL ability buttons immediately
        const allSlots = document.querySelectorAll('[id^="heroAb"], #profileIco');
        allSlots.forEach(btn => {
          btn.style.pointerEvents = 'none';
          btn.style.opacity = '1';
        });

        // Stop multiple clicks registering
        isHeroTurn = false;

        const cost = ability.manaCost ?? 0;
        if (hero.currentMana < cost) {
          showFloatingText(heroBox, "Not enough mana!", 'red');

          // Re-enable only if no action was taken
          allSlots.forEach(btn => {
            btn.style.pointerEvents = 'auto';
            btn.style.opacity = '1';
          });
          isHeroTurn = true;
          return;
        }

        useMana(hero, cost);

        // --- Add affect layer on enemy ---
        const affectLayer = showAbilityAffectOnEnemy(i);

        // Show overlay on hero's box
        showAbilityOverlay(heroBox, ability, () => {
          const dmg = ability.damage ?? 10;

          showUniversalDamageAffect(enemyBox);
          showFloatingText(enemyBox, `-${dmg} HP`, 'red');
          applyDamage(selectedEnemy, dmg, true);

          // Remove affect layer
          setTimeout(() => {
            if (affectLayer) {
              affectLayer.style.opacity = '0';
              affectLayer.addEventListener('transitionend', () => {
                affectLayer.remove();
              }, { once: true });
            }
          }, 800);

          //  Move to enemy turn after a short delay
          setTimeout(() => {
            enemyTurn();

            // Re-enable buttons for next hero turn
            setTimeout(() => {
              allSlots.forEach(btn => {
                btn.style.pointerEvents = 'auto';
                btn.style.opacity = '1';
              });
            }, 2000);
          }, 1500);
        });

        // --- Track ability uses for first ultimate unlock ---
        heroAbilityUses++;

        if (!ultimateOnCooldown && heroAbilityUses >= 4 && !ultimateReady) {
          // ✅ Unlock ultimate first time
          ultimateReady = true;
          const ultIcon = document.getElementById('profileIco');
          ultIcon.style.filter = 'drop-shadow(0 0 25px gold)';
          ultIcon.classList.add('ready');
          showFloatingText(heroBox, 'Ultimate Ready!', 'gold');
        }
      };
    }
  });
}



function setupUltimate() {
  const ultIcon = document.getElementById('profileIco');
  if (!ultIcon) return;

  ultIcon.addEventListener('click', () => {
    //Si la ultimate no está lista o no es turno del heroe no hace nada
    if (!ultimateReady || ultimateOnCooldown || !isHeroTurn) return;
    if (hero.currentMana < (hero.ultimate?.manaCost ?? 50)) {
      showFloatingText(heroBox, "Not enough mana!", "red");
      return;
    }

    // --- Use mana ---
    useMana(hero, hero.ultimate?.manaCost ?? 50);
    ultimateReady = false;
    ultimateOnCooldown = true;
    heroAbilityUses = 0;

    // --- Trigger affect IMMEDIATELY (same timing as abilities) ---
    const affectLayer = showAbilityAffectOnEnemy(0, true);

    // --- Deal damage & floating text right away ---
    const dmg = hero.ultimate?.damage ?? 80;
    showFloatingText(enemyBox, `-${dmg} HP`, 'gold');
    applyDamage(selectedEnemy, dmg, true);

    // --- Fade out effect after short delay ---
    setTimeout(() => {
      if (affectLayer) {
        affectLayer.style.opacity = '0';
        affectLayer.addEventListener('transitionend', () => affectLayer.remove(), { once: true });
      }
    }, 1500);

    // --- Show overlay (for visual flair, but after the action starts) ---
    showAbilityOverlay(heroBox, hero.ultimate);

    // --- Reset glow and trigger enemy turn ---
    ultIcon.style.filter = 'grayscale(100%)';
    ultIcon.classList.remove('ready');

    isHeroTurn = false;
    setTimeout(enemyTurn, 1800);
  });


  // Grayscale when not ready
  ultIcon.style.filter = 'grayscale(100%)';
}

setupUltimate();


// --- Enemy Turn ---
function enemyTurn() {
  if (hero.currentHP <= 0 || selectedEnemy.currentHP <= 0) return;
  setTurnHighlight();

  //Carga las habilidades del enemigo y las utiliza de forma aleatoria
  const abilities = [...(selectedEnemy.abilities || []), ...(selectedEnemy.basicAttacks || [])].slice(0, 4);
  const randomAb = abilities[Math.floor(Math.random() * abilities.length)];
  if (!randomAb) return;

  // Show overlay on enemy's box (without waiting for callback)
  showAbilityOverlay(enemyBox, randomAb);

  // --- Execute effect immediately ---
  const dmg = randomAb.damage ?? 10;
  showFloatingText(heroBox, `-${dmg} HP`, 'red');
  applyDamage(hero, dmg, false);

  // Show affect layer on hero
  showAbilityAffectOnHero(abilities.indexOf(randomAb));

  // Wait a bit, then pass turn to hero
  setTimeout(() => {
    if (hero.currentHP > 0 && selectedEnemy.currentHP > 0) {
      isHeroTurn = true;
      heroTurn();
    }
  }, 1500);
}




// --- Start combat ---
let isHeroTurn = Math.random() < 0.5;
let heroAbilityUses = 0;
let ultimateReady = false;
let ultimateOnCooldown = false;


setTurnHighlight();
if (isHeroTurn) {
  showFloatingText(heroBox, "Your turn!", "yellow");
  heroTurn();
} else {
  showFloatingText(enemyBox, "Enemy starts!", "orange");
  setTimeout(enemyTurn, 1500);
}



function addAbilityClickFlash() {
  const abilities = document.querySelectorAll('#abilities div, #profileIco');
  abilities.forEach(ab => {
    ab.addEventListener('click', () => {
      ab.style.boxShadow = '0 0 50px white';
      ab.style.transition = 'box-shadow 0.1s ease';
      setTimeout(() => ab.style.boxShadow = '', 150);
    });
  });
}
addAbilityClickFlash();



exitBtn.addEventListener("click", () => {
  // igual cambiar a una div personalizada en vez de confirm luego (levan)
  const alerta = confirm("Are you sure you want to exit?");

  if (alerta) {
    localStorage.removeItem('selectedEnemy');
    window.location.replace("profile.html");
  } else {
    return;
  }
});