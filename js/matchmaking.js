// matchmaking.js
import { monsters } from './classes/monstersData.js';
import { Monster } from './classes/monster.js';

const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
  // Not logged in — redirect to login
  window.location.href = 'login.html';
}

// DOM references
const matchContainer = document.getElementById('matchContainer');
const roulette = document.getElementById('roulette');
const pointer = document.getElementById('pointer');
const btnStart = document.getElementById('btnStart');
const btnStartpeque = document.getElementById('btnStartPeque');

let selectedEnemy = null;
btnStart.classList.add('disabled');
btnStartpeque.classList.add('disabled');

//Se muestra una pantalla con la info del personaje seleccionado
function showHeroIntroLayer(onComplete) {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if (!user || !user.selectedHero) {
    onComplete?.();
    return;
  }

  const hero = user.selectedHero;
  const heroName = hero.name ?? hero;
  const heroImage = hero.image ?? `assets/img/Characters/${heroName}/${heroName}_Default.png`;

  // prefer exactly 3 entries: 2 abilities + 1 ultimate
  const abilities = [
    ...(hero.uniqueAbilities?.slice(0, 2) || []),
    ...(hero.ultimate ? [hero.ultimate] : [])
  ];

  // --- Hero color themes ---
  const heroColors = {
    Shade: "rgb(22,20,20)",
    Reilo: "rgb(206, 116, 32)",
    Astro: "rgb(97, 21, 87)",
    Blaze: "rgb(206, 116, 32)",
    Frost: "rgba(20, 166, 192, 1)",
    Volt: "rgba(70, 109, 160, 1)",
    Terra: "rgba(116, 109, 88, 1)",
    Nova: "rgba(201, 192, 166, 1)",
    Titan: "rgba(54, 50, 45, 1)",
    Juanjo: "pink",
    Bus: "red"
  };


  const heroColor = heroColors[heroName] ?? "rgb(137,118,206)";

  if (matchContainer) {
    // One variable for both arrows
    matchContainer.style.setProperty('--arrow-color', heroColor);
  }

  const themeColor = heroColors[heroName] ?? "rgb(22,20,20)";
  btnStart.style.background = themeColor;
  btnStartpeque.style.background = themeColor;


  // --- overlay container --- zona de los ataques
  const overlay = document.createElement('div');
  overlay.id = 'introLayer';
  Object.assign(overlay.style, {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    background: 'white',
    zIndex: '9999',
    transition: 'transform 1s ease-in-out',
    transform: 'translateY(0%)',
    overflow: 'hidden',
    fontFamily: 'KnightWarrior',
  });

  // --- HERO BOX --- Zona del heroe
  const heroBox = document.createElement('div');
  Object.assign(heroBox.style, {
    width: '35%',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: themeColor, // theme applied
  });

  const img = document.createElement('img');
  img.src = heroImage;
  img.alt = heroName;
  Object.assign(img.style, {
    width: '60%',
    height: 'auto',
    filter: 'contrast(130%)',
  });

  // loading bar
  const loadingBar = document.createElement('div');
  Object.assign(loadingBar.style, {
    width: '80%',
    height: '40px',
    border: '5px solid white',
    background: 'white',
    position: 'absolute',
    left: '50%',
    bottom: '20px',
    transform: 'translateX(-50%)',
    borderRadius: '30px',
    overflow: 'hidden',
  });

  const loadingFill = document.createElement('div');
  Object.assign(loadingFill.style, {
    width: '0%',
    height: '100%',
    background: themeColor, // theme applied
    borderRadius: '30px',
    animation: 'loadBar 2.5s linear forwards',
    boxShadow: `0 0 20px ${themeColor}`, // theme applied
  });
  loadingBar.appendChild(loadingFill);

  heroBox.appendChild(img);
  heroBox.appendChild(loadingBar);

  // --- HERO NAME BOX --- La zona del medio donde sale el nombre
  const heroNameBox = document.createElement('div');
  Object.assign(heroNameBox.style, {
    width: '10%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    writingMode: 'vertical-rl',
    textOrientation: 'upright',
    userSelect: 'none',
    color: themeColor, // theme applied
    position: 'relative',
    fontSize: '10em',
    letterSpacing: '-0.2em',
    background: 'white',
    textTransform: 'uppercase',
    fontWeight: 'bold',
  });
  heroNameBox.textContent = heroName;

  // --- ABILITY BOX ---
  const abilityBox = document.createElement('div');
  Object.assign(abilityBox.style, {
    width: '55%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '3em',
  });

  //Por cada habilidad crea una div con el icono, nombre y descripción
  abilities.forEach(ab => {
    const abDiv = document.createElement('div');
    Object.assign(abDiv.style, {
      display: 'flex',
      flexDirection: 'column',
      gap: '0px',
      justifyContent: 'center',
      alignItems: 'center',
    });

    const title = document.createElement('h2');
    title.textContent = ab.name ?? 'Unknown';
    Object.assign(title.style, {
      fontSize: '25px',
      textAlign: 'center',
      color: 'black',
      letterSpacing: '2px',
      textShadow: '0px 0px 0px black'
    });

    const icon = document.createElement('div');
    Object.assign(icon.style, {
      width: '200px',
      height: '200px',
      borderRadius: '20px',
      background: `black url(${ab.icon ?? 'assets/img/UI/question_mark.png'}) center/cover no-repeat`,
    });

    const desc = document.createElement('p');
    desc.textContent = ab.description ?? 'No description provided.';
    Object.assign(desc.style, {
      textAlign: 'center',
      maxWidth: '60%',
      color: 'black',
      padding: '10px 0px 0px 0px',
      opacity: '0.8',
    });

    abDiv.appendChild(title);
    abDiv.appendChild(icon);
    abDiv.appendChild(desc);
    abilityBox.appendChild(abDiv);
  });

  // --- Assemble ---
  overlay.appendChild(heroBox);
  overlay.appendChild(heroNameBox);
  overlay.appendChild(abilityBox);
  document.body.appendChild(overlay);

  // --- Keyframes for loading ---
  const style = document.createElement('style');
  style.textContent = `
    @keyframes loadBar {
      from { width: 0%; }
      to { width: 100%; }
    }
  `;
  document.head.appendChild(style);

  // --- Animate slide up after loading ---
  setTimeout(() => {
    overlay.style.transform = 'translateY(-100%)';
    overlay.addEventListener('transitionend', () => {
      overlay.remove();
      onComplete?.();
    }, { once: true });
  }, 2500);
}

// Display player's selected hero card
function showSelectedHero() {
  try {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.selectedHero) return;

    // Handle hero object or just hero name
    const hero = currentUser.selectedHero;
    const heroName = hero.name ?? hero;
    const heroImage = hero.image ?? `assets/img/Characters/${heroName}/${heroName}_Default.png`;

    // Create container
    const heroDisplay = document.createElement('div');
    heroDisplay.id = 'heroDisplay';
    heroDisplay.style.opacity = "1";
    heroDisplay.style.position = 'absolute';
    heroDisplay.style.bottom = '0';
    heroDisplay.style.left = '0%';
    heroDisplay.style.zIndex = "999";
    // heroDisplay.style.transform = 'translateX(-50%)';
    heroDisplay.style.display = 'flex';
    heroDisplay.style.flexDirection = 'column';
    heroDisplay.style.alignItems = 'center';
    heroDisplay.style.gap = '8px';
    heroDisplay.style.padding = '10px 16px';
    heroDisplay.style.borderRadius = '12px';
    heroDisplay.style.textAlign = 'center';

    // Create hero image
    const img = document.createElement('img');
    img.classList.add("imgHeroDisp");
    img.src = heroImage;
    img.alt = heroName;
    img.style.width = '300px';
    img.style.height = '400px';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '12px';

    // Create hero name label
    const name = document.createElement('p');
    name.classList.add("textoEntrando");
    name.textContent = `Entering with: ${heroName}`;
    name.style.fontSize = '2.5rem';
    name.style.letterSpacing = "3px";
    name.style.fontWeight = 'bold';
    name.style.color = "black";
    name.style.margin = '0';



    // Add to document
    heroDisplay.appendChild(img);
    heroDisplay.appendChild(name);
    document.body.appendChild(heroDisplay);
  } catch (err) {
    console.warn('Could not display selected hero:', err);
  }
}

//En caso de que algún ID esté mal puesto en las constantes
if (!matchContainer || !roulette || !pointer) {
  console.warn('Matchmaking elements missing - check your HTML IDs.');
}

// Helper: shuffle array
function shuffleArray(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Build monster strip repeated several times for animation length
function buildMonsterStrip(repeat = 8) {
  const base = shuffleArray(monsters);
  const big = [];
  for (let i = 0; i < repeat; i++) {
    big.push(...shuffleArray(base));
  }
  return big;
}

// Render monster cards inside #roulette
function renderStrip(monsterList) {
  roulette.innerHTML = '';
  //Por cada enemigo crea un espacio en la ruleta y le inserta la imagen
  monsterList.forEach((m, idx) => {
    const card = document.createElement('div');
    card.className = 'monster-card';
    card.dataset.index = idx;

    const img = document.createElement('img');
    img.src = m.image;
    img.alt = m.name;
    img.className = 'monster-img';

    const name = document.createElement('p');
    name.className = 'monster-name';
    name.textContent = m.name;

    card.appendChild(img);
    card.appendChild(name);
    roulette.appendChild(card);
  });
}

// Get current player's selected hero level
function getPlayerHeroLevel() {
  try {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return 1;
    const selectedHeroName = currentUser.selectedHero?.name ?? currentUser.selectedHero;
    if (!selectedHeroName) return 1;
    return currentUser.heroLevels?.[selectedHeroName] ?? 1;
  } catch {
    return 1;
  }
}

// Start roulette animation
function startRouletteAnimation() {
  btnStart.classList.add('disabled');
  btnStartpeque.classList.add('disabled');
  const monsterList = buildMonsterStrip(8); // repeat 4x for long strip
  renderStrip(monsterList);

  // Force layout for accurate measurements
  void roulette.offsetWidth;

  const cards = Array.from(roulette.children);
  if (!cards.length) return;

  // Random target index
  const chosenIndex = Math.floor(Math.random() * cards.length);

  // Compute container center X
  const containerRect = matchContainer.getBoundingClientRect();
  const containerCenterX = containerRect.left + containerRect.width / 2;

  const chosenCard = cards[chosenIndex];
  const cardRect = chosenCard.getBoundingClientRect();
  const cardCenterX = cardRect.left + cardRect.width / 2;

  // Compute translateX to align chosen card with container center
  let translateX = containerCenterX - cardCenterX;
  translateX += (Math.random() - 0.5) * (cardRect.width * 0.6); // small jitter

  // Start slightly offscreen to left
  const startOffset = - (Math.random() * (containerRect.width * 0.6) + containerRect.width * 0.3);
  roulette.style.transform = `translateX(${startOffset}px) translateY(-50%)`;

  const duration = 3000 + Math.floor(Math.random() * 1500);
  const easing = 'cubic-bezier(0.25, 0.9, 0.3, 1)';

  // Animate
  requestAnimationFrame(() => {
    roulette.style.transition = `transform ${duration}ms ${easing}`;
    roulette.style.transform = `translateX(${translateX}px) translateY(-50%)`;
  });

  // On transition end: find selected card and bring it to center
  const onTransitionEnd = () => {
    roulette.removeEventListener('transitionend', onTransitionEnd);

    const liveCards = Array.from(roulette.children);
    const centerXAfter = matchContainer.getBoundingClientRect().left + matchContainer.offsetWidth / 2;

    let selectedCard = null;
    let minDist = Infinity;

    liveCards.forEach(cardEl => {
      const r = cardEl.getBoundingClientRect();
      const cX = r.left + r.width / 2;
      const dist = Math.abs(centerXAfter - cX);
      if (dist < minDist) {
        minDist = dist;
        selectedCard = cardEl;
      }
    });

    if (!selectedCard) selectedCard = chosenCard;

    const selectedIndex = Number(selectedCard.dataset.index);
    const heroLevel = getPlayerHeroLevel();
    selectedEnemy = Monster.createScaled(monsterList[selectedIndex], heroLevel);

    // Detach and center the chosen card visually
    document.body.appendChild(selectedCard);
    selectedCard.style.position = 'fixed';
    selectedCard.style.top = '50%';
    selectedCard.style.left = '50%';
    selectedCard.style.transform = 'translate(-50%, -50%) scale(2.5)';
    selectedCard.style.transition = 'transform 0.8s ease, top 0.8s ease, left 0.8s ease';
    selectedCard.style.zIndex = '999';
    selectedCard.style.background = "rgba(255, 204, 204, 1)";
    selectedCard.style.textShadow = "0px 0px 10px rgb(241, 6, 6)";
    selectedCard.style.color = "rgba(255, 0, 0, 0.8)";
    selectedCard.style.boxShadow = '0 0 10px rgb(187, 12, 12) inset';
    selectedCard.classList.add('selected-card');

    // Enable the fight button
    btnStart.classList.remove('disabled');
    btnStart.style.filter = 'brightness(1)';
    btnStart.style.opacity = '1';

    btnStartpeque.classList.remove('disabled');
    btnStart.style.filter = 'brightness(1)';
    btnStart.style.opacity = '1';
  };

  roulette.addEventListener('transitionend', onTransitionEnd);
}

window.addEventListener('DOMContentLoaded', () => {
  showSelectedHero();
  roulette.style.willChange = 'transform';

  // 🟣 Show intro layer first
  showHeroIntroLayer(() => {
    // Wait one animation frame after the overlay is removed
    // so the layout is stable before starting the roulette.
    requestAnimationFrame(() => {
      // short extra delay makes transition feel natural
      setTimeout(() => {
        startRouletteAnimation();
      }, 300);
    });
  });
});




btnStart.addEventListener('click', () => {
  if (btnStart.classList.contains('disabled') || !selectedEnemy) return;

  // Save enemy to localStorage so combat.html can access it
  localStorage.setItem('selectedEnemy', JSON.stringify(selectedEnemy));

  // Go to combat page
  window.location.replace("combat.html");
});


btnStartpeque.addEventListener('click', () => {
  if (btnStartpeque.classList.contains('disabled') || !selectedEnemy) return;

  localStorage.setItem('selectedEnemy', JSON.stringify(selectedEnemy));

  window.location.replace("combat.html");
}); 