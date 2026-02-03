import { Hero } from './classes/hero.js';
import { User } from './classes/user.js';
import { heroes } from './classes/heroesData.js';

// ===============================
//      DOM References
// ===============================
const characterName = document.getElementById("characterName");
const characterImage = document.querySelector("#character img");
const champSelectBox = document.getElementById("champSelectBox");
const heroPointsElement = document.getElementById("heroPoints");
const heroPointsBox = document.getElementById("heroPointsBox");
const userInfo = document.getElementById("userInfo");
const leaderboardBtn = document.getElementById("leaderboard");

const usernameElement = document.getElementById("username");
const levelElement = document.getElementById("level");
const winsElement = document.getElementById("combatWins");

const dialogWindow = document.getElementById("cajaPrincipal");
const levelWindow = document.getElementById("levelWindow");
const usernameWindow = document.getElementById("nickname");
const btnRegresar = document.getElementById("btnRegresar");

const inputUser = document.getElementById("usuario");
const inputPass = document.getElementById("password");
const inputConfiPass = document.getElementById("confirPass");
const lblConfPass = document.getElementById("confir");
const formSettings = document.getElementById("formularioSettings");

const btnEditar = document.getElementById("btnEditar");
const btnDelete = document.getElementById("btnDelete");
const confirmDeleteDialog = document.getElementById("confirmDeleteDialog");
const confirmYes = document.getElementById("confirmYes");
const confirmNo = document.getElementById("confirmNo");

const profImg = document.getElementById("userIcon");
const inputImg = document.getElementById("newProfileImage");

// level modal elements
const levelHeroName = document.getElementById("levelHeroName");
const levelHeroImg = document.getElementById("levelHeroImg");
const nivelText = document.getElementById("nivel");
const hpText = document.getElementById("hp");
const manaText = document.getElementById("mana");
const abilitiesContainer = document.getElementById("abilitiesContainer");
const levelUpBtn = document.getElementById("levelUpBtn");
const levelBtnExit = document.getElementById("levelBtnExit");
const costLevelUp = document.getElementById("costLevelUp");
const myPoints = document.getElementById("myPoints");

// ===============================
//      Initialization
// ===============================
let currentSelectedBox = null;

// ---------------------------
// Load logged-in user
// ---------------------------
const currentUserData = JSON.parse(localStorage.getItem("currentUser"));
let currentUser;

if (currentUserData) {
  // Keep methods by assigning to User instance
  currentUser = Object.assign(new User(), currentUserData);

  if (!currentUser.selectedHero) {
    const reiloHero = heroes.find(h => h.name === "Reilo");
    if (reiloHero) {
      currentUser.selectHero(reiloHero);
      currentUser.save();
    }
  }
} else {
  // No logged-in user, redirect to login page
  window.location.href = "login.html";
}


//es una funcion anonima que se ejecuta a si mismo inmediatamente
// tambien conocido como funcion IFFY

// 1 - crea una funcion objeto en la memoria
// 2 - se ejecuta inmediatamente 
// 3 - ya que no variable o ninguna referencia esta dirigido al aquello el navegador puede limpiar de la memoria
// 
(function () {
  const fancyToggleBtn = document.getElementById('fancyToggleBtn');

  //Los elementos al que afecta
  const targets = [
    '#heroPointsBox',
    '#selectOptionsBox',
    '#champSelectBox',
    '#userInfo',
    '#characterName',
    '#levelWindow',
    '#cajaPrincipal'
  ].map(sel => document.querySelector(sel)).filter(Boolean);

  if (!fancyToggleBtn) {
    console.warn('Fancy toggle button not found (#fancyToggleBtn).');
    return;
  }

  // --- Track fancy mode state live ---
  let fancyMode = localStorage.getItem('uiFancy') === '1';

  // Apply saved state
  if (fancyMode) {
    fancyToggleBtn.classList.add('active');
    fancyToggleBtn.setAttribute('aria-pressed', 'true');
    document.body.classList.add('night');
    targets.forEach(el => el.classList.add('fancy'));

  } else {
    fancyToggleBtn.setAttribute('aria-pressed', 'false');
    document.body.classList.remove('night');
    targets.forEach(el => el.classList.remove('fancy'));
  }

  // --- Toggle fancy mode on button click ---
  fancyToggleBtn.addEventListener('click', () => {
    fancyMode = !fancyMode; // update live state
    fancyToggleBtn.classList.toggle('active', fancyMode);
    fancyToggleBtn.setAttribute('aria-pressed', fancyMode ? 'true' : 'false');

    targets.forEach(el => el.classList.toggle('fancy', fancyMode));
    document.body.classList.toggle('night', fancyMode);

    try {
      localStorage.setItem('uiFancy', fancyMode ? '1' : '0');
    } catch (e) { }
  });

  // --- Ensure #userInfo never becomes fancy on hover when fancyMode is off ---
  const userInfo = document.querySelector('#userInfo');
  if (userInfo) {
    userInfo.addEventListener('mouseenter', () => {
      if (!fancyMode) {
        // Forcefully remove fancy if fancy mode is off
        userInfo.classList.remove('fancy');
        return;
      }
      userInfo.classList.add('fancy');
    });

    userInfo.addEventListener('mouseleave', () => {
      if (!fancyMode) {
        // Forcefully keep default look
        userInfo.classList.remove('fancy');
        return;
      }
      userInfo.classList.add('fancy');
    });
  }
})();

// Put this after your dialog open/close logic (e.g. at the end of profile.js)

// Utility: wire up backdrop click and ESC closing for a dialog element
function enableDialogBackdropClose(dialog) {
  if (!dialog) return;

  // If user clicks *on the dialog element itself* (the backdrop click), close it.
  dialog.addEventListener('click', (ev) => {
    // For native <dialog>, clicking the backdrop results in ev.target === dialog
    if (ev.target === dialog) {
      try { dialog.close(); } catch (e) { /* ignore */ }
    }
  });

  // Close on Escape key (nice UX)
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && dialog.open) {
      dialog.close();
    }
  });

  // Fallback: if some code opens the dialog with show() (non-modal),
  // clicking outside the dialog won't target the dialog. We add a document
  // listener only while the dialog is open to detect outside clicks.
  const outsideClickHandler = (ev) => {
    if (!dialog.open) return; // only when open
    // If click happened inside the dialog, ignore
    if (dialog.contains(ev.target)) return;
    // Otherwise close
    dialog.close();
  };

  // Attach/Detach the fallback document handler when dialog opens/closes
  dialog.addEventListener('cancel', () => { /* cancel fired by Esc on modal */ });
  dialog.addEventListener('close', () => {
    document.removeEventListener('click', outsideClickHandler, true);
  });
  // whenever dialog is opened programmatically, attach the fallback
  const observer = new MutationObserver(() => {
    // dialog.open toggled — remove/add handler accordingly
    if (dialog.open) {
      // use capture true so clicks are caught early
      document.addEventListener('click', outsideClickHandler, true);
    } else {
      document.removeEventListener('click', outsideClickHandler, true);
    }
  });
  observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
}

// example: enable behavior for levelWindow and cajaPrincipal if present
enableDialogBackdropClose(document.getElementById('levelWindow'));
enableDialogBackdropClose(document.getElementById('cajaPrincipal'));











// ---------------------------
// Helper: Create a hero box
// ---------------------------
function createHeroBox(hero) {
  const box = document.createElement("div");
  box.classList.add("hero-box");

  const img = document.createElement("img");
  img.src = hero.image;
  img.alt = hero.name;
  img.classList.add("hero-thumbnail");

  const name = document.createElement("p");
  name.textContent = hero.name;

  box.appendChild(img);
  box.appendChild(name);

  // select hero when clicking the tile
  box.addEventListener("click", () => setCharacter(hero, box));

  champSelectBox.appendChild(box);

  // --- Level-up button (small icon that appears on hover) ---
  const level = document.createElement("div");
  level.classList.add("levelUpBox");
  level.style.backgroundImage = "url('assets/img/arrow_up.png')";
  level.style.backgroundPosition = "center";
  level.style.backgroundSize = "cover";
  level.style.backgroundColor = "rgb(250, 8, 250)";
  level.style.border = "2px solid transparent";
  level.style.borderRadius = "5px";
  level.style.width = "30px";
  level.style.height = "30px";
  level.style.position = "absolute";
  level.style.filter = "invert(1) hue-rotate(130deg)";
  level.style.right = "5px";
  level.style.bottom = "5px";
  level.title = "View and level up";

  level.addEventListener('click', (e) => {
    e.stopPropagation();
    openLevelWindowForHero(hero);
  });

  //para que aparezca el btn
  box.addEventListener('mouseover', () => {
    if (!box.querySelector('.levelUpBox')) {
      box.appendChild(level);
    }
  });
  //para que desaparezca el btn
  box.addEventListener('mouseleave', () => {
    if (box.contains(level)) level.remove();
  });
}

// ---------------------------
// Set selected character
// ---------------------------
function setCharacter(hero, boxElement) {
  characterName.textContent = hero.name;
  characterImage.src = hero.image;
  characterImage.alt = hero.name;

  currentUser.selectHero(hero);

  if (currentSelectedBox) currentSelectedBox.classList.remove("selected");

  boxElement.classList.add("selected");
  currentSelectedBox = boxElement;
  const heroLevel = currentUser.getHeroLevel(currentUser.selectedHero.name) || 1;
  levelElement.textContent = `Level: ${heroLevel}`;

  updateLevelDisplay();
  document.querySelector('#levelBox #heroName').textContent = hero.name;
}

// ---------------------------
// Display heroes in the grid
// ---------------------------
function displayHeroes(filter = "") {
  // Clear existing
  const existingBoxes = Array.from(champSelectBox.querySelectorAll(".hero-box"));
  existingBoxes.forEach(box => box.remove());

  // Filter heroes
  let filteredHeroes = heroes.filter(h => h.name.toLowerCase().includes(filter.toLowerCase()));

  if (!filter) filteredHeroes = filteredHeroes.slice(0, 9);

  filteredHeroes.forEach(hero => createHeroBox(hero));
}

// ---------------------------
// Utility: compute scaled stats & scaled ability damage
// ---------------------------
function getScaledHeroForUser(hero) {
  const heroLevel = currentUser.getHeroLevel(hero.name) || 1;
  const multiplier = 1.1 ** (heroLevel - 1); // +10% per level
  // Clone hero shallowly and scale stats
  const scaled = JSON.parse(JSON.stringify(hero)); // safe clone of plain properties
  scaled.stats = {
    ...hero.stats,
    hp: Math.round(hero.stats.hp * multiplier),
    attack: Math.round((hero.stats.attack ?? hero.stats?.attack ?? 0) * multiplier),
    defense: Math.round((hero.stats.defense ?? hero.stats?.defense ?? 0) * multiplier)
  };

  scaled.maxMana = Math.round((hero.maxMana || 100) * multiplier);
  // scale abilities damage too
  scaled.basicAttacks = hero.basicAttacks.map(a => ({ ...a, damage: Math.round(a.damage * multiplier) }));
  scaled.uniqueAbilities = hero.uniqueAbilities.map(a => ({ ...a, damage: Math.round(a.damage * multiplier) }));
  scaled.ultimate = { ...hero.ultimate, damage: Math.round(hero.ultimate.damage * multiplier) };

  scaled.level = heroLevel;
  scaled.multiplier = multiplier;
  return scaled;
}

// ---------------------------
// Abrir ventanta para subir de nivel según el heroe
// ---------------------------
function openLevelWindowForHero(hero) {
  if (!hero) {
    alert('No hero provided');
    return;
  }
  const scaledHero = getScaledHeroForUser(hero);

  // Left side info
  levelHeroName.textContent = scaledHero.name;
  levelHeroImg.src = scaledHero.image;
  //Coge las estadisticas según el nivel
  nivelText.textContent = ` ${scaledHero.level}`;
  hpText.textContent = ` ${scaledHero.stats.hp}`;
  manaText.textContent = ` ${scaledHero.maxMana ?? scaledHero.stats.mana ?? 100}`;
  const currentLevel = currentUser.getHeroLevel(hero.name);
  const isMaxLevel = currentLevel >= 10;

  // Abilities section
  abilitiesContainer.innerHTML = "";
  //Coge las estadisticas según el nivel
  const allAbilities = [
    ...scaledHero.basicAttacks,
    ...scaledHero.uniqueAbilities,
    scaledHero.ultimate
  ];

  //Muestra todas las habilidades del personaje
  allAbilities.forEach((ability, idx) => {
    const card = document.createElement("div");
    card.className = "ability-card";

    const img = document.createElement("img");
    img.className = "ability-icon";
    img.src = ability.icon || "assets/img/Shared/default_icon.png";
    img.alt = ability.name || `ability-${idx}`;

    const info = document.createElement("div");
    info.className = "ability-info";

    const title = document.createElement("h3");
    title.textContent = ability.name || "Ability";

    const desc = document.createElement("p");
    desc.textContent = ability.description || "";

    const meta = document.createElement("div");
    meta.className = "ability-meta";

    const dmgWrap = document.createElement("div");
    dmgWrap.className = "meta-item";
    dmgWrap.textContent = `⚔️ Damage: ${ability.damage ?? 0}`;

    const manaWrap = document.createElement("div");
    manaWrap.className = "meta-item";

    //Depende de la posición del ataque le asigna una cantidad de maná por defecto en caso de que no tenga ya asignado
    const defaultMana = (idx < scaledHero.basicAttacks.length)
      ? (ability.manaCost ?? 0)
      : (idx < scaledHero.basicAttacks.length + scaledHero.uniqueAbilities.length)
        ? (ability.manaCost ?? 25)
        : (ability.manaCost ?? 50);
    manaWrap.textContent = `💧 ${defaultMana} Mana`;

    meta.appendChild(dmgWrap);
    meta.appendChild(manaWrap);

    info.appendChild(title);
    info.appendChild(desc);
    info.appendChild(meta);

    card.appendChild(img);
    card.appendChild(info);
    abilitiesContainer.appendChild(card);
  });

  // Cost info
  const heroPointsNow = currentUser.getHeroPoints();
  if (isMaxLevel) {
    // Nivel máximo: ocultar botón y mostrar mensaje
    costLevelUp.textContent = "¡Level max reached!";
    levelUpBtn.style.display = "none";
  } else {
    // No es nivel máximo: mostrar costo y botón normal
    const nextCost = currentUser.getHeroLevelCost(hero.name);
    costLevelUp.textContent = `Cost to level up: ${nextCost} points`;
    levelUpBtn.style.display = "block";
  }
  myPoints.textContent = `Your points: ${heroPointsNow}`;

  // Mostrar ventana
  try {
    levelWindow.showModal();
  } catch {
    levelWindow.setAttribute("open", "");
  }
  requestAnimationFrame(() => levelWindow.classList.add("showing"));

  levelUpBtn.onclick = () => {
    const currentLevel = currentUser.getHeroLevel(hero.name);
    if (currentLevel >= 10) {
      alert(`¡${hero.name} level max reached!`);
      return;
    }

    const result = currentUser.levelUpHero(hero.name);
    if (result === true || (result && result.success)) {
      const scaledHero = getScaledHeroForUser(currentUser.selectedHero);
      currentUser.selectedHero = scaledHero;
      currentUser.save();
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      heroPointsElement.textContent = currentUser.heroPoints;

      //-- Refrescar nivel después de subir ---
      updateLevelDisplay();
      if (currentUser.selectedHero) {
        const heroLevel = currentUser.getHeroLevel(currentUser.selectedHero.name) || 1;
        levelElement.textContent = `Level: ${heroLevel}`;
      }

      alert(`${hero.name} ha subido al nivel ${currentUser.getHeroLevel(hero.name)}!`);
      openLevelWindowForHero(hero); // refrescar info
    } else {
      const msg = (result && result.message)
        ? result.message
        : "Not enough points";
      alert(msg);
    }
  };

  // Botón cerrar
  levelBtnExit.onclick = () => closeModalWithAnimation(levelWindow);


}



// ===============================
//      Button Event Listeners
// ===============================
document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
});

// ==============
// Ventana modal (settings)
// ================
document.getElementById("settings").addEventListener("click", () => {
  dialogWindow.showModal();
  usernameWindow.textContent = currentUser.username;
  document.getElementById("userIcon").src = currentUser.profileImage ? currentUser.profileImage : "assets/img/Characters/Reilo/Reilo_Default.png";

  inputUser.disabled = true;
  inputPass.disabled = true;
  inputConfiPass.disabled = true;
  inputUser.value = currentUser.username;
  inputPass.value = currentUser.password;

  // Mostrar nivel del héroe seleccionado ---
  const heroLevelElement = document.querySelector('#cajaPrincipal #level');
  if (currentUser.selectedHero) {
    const heroLevel = currentUser.getHeroLevel(currentUser.selectedHero.name) || 1;
    heroLevelElement.textContent = `${heroLevel}`;
  } else {
    heroLevelElement.textContent = "No hero selected";
  }


  [inputUser, inputPass, inputConfiPass].forEach(inp => inp.disabled = true);
  requestAnimationFrame(() => {
    dialogWindow.classList.add("showing");
  });
});

//===================================
// Botones edit, editImg y save del formulario
//==================================
btnEditar.addEventListener("click", () => {
  inputConfiPass.style.display = "block";
  lblConfPass.style.display = "block";
  inputUser.disabled = false;
  inputPass.disabled = false;
  inputConfiPass.disabled = false;
});

formSettings.addEventListener("submit", (e) => {
  e.preventDefault();

  const newUsername = inputUser.value.trim().toLowerCase();
  const newPassword = inputPass.value.trim();
  const ConfirPass = inputConfiPass.value.trim();

  if (!newUsername || !newPassword) {
    alert("El usuario o la contrasena no puede estar vacia");
    return;
  }

  if (newPassword !== ConfirPass) {
    alert("Contrasenas no iguales");
    return;
  }

  if (newUsername !== currentUser.username && User.exist(newUsername)) {
    alert("El nombre de usuario ya esta tomado, elija otro por favor");
    return;
  }

  currentUser.updateProfile({
    username: newUsername,
    password: newPassword,
    profileImage: currentUser.profileImage
  });

  inputUser.disabled = true;
  inputPass.disabled = true;
  inputConfiPass.disabled = true;

  inputConfiPass.style.display = "none";
  lblConfPass.style.display = "none";

  alert("Perfil actualizado correctamente ✅");
  location.reload();
});

inputImg.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  try {
    const base64Image = await User.toBase64(file);
    profImg.src = base64Image;
    currentUser.updateProfile({
      username: currentUser.username,
      password: currentUser.password,
      profileImage: base64Image
    });
  } catch (err) {
    console.error("Error al cargar la imagen:", err);
    alert("No se pudo actualizar la imagen.");
  }
});


// ===============================
// Delete Account Button
// ===============================
btnDelete.addEventListener("click", () => {
  confirmDeleteDialog.showModal();
});

confirmYes.addEventListener("click", () => {
  localStorage.removeItem(currentUser.username);
  localStorage.removeItem("currentUser");
  confirmDeleteDialog.close();
  dialogWindow.close();
  window.location.href = "login.html";
});

confirmNo.addEventListener("click", () => {
  confirmDeleteDialog.close();
});

// ========================================
//  Botón Regresar - Cerrar Ventana Modal
// =======================================
if (btnRegresar && dialogWindow) {
  btnRegresar.addEventListener("click", () => closeModalWithAnimation(dialogWindow));
}
dialogWindow.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeModalWithAnimation(dialogWindow);
});

function closeModalWithAnimation(ventana) {
  ventana.classList.add("closing");
  ventana.classList.remove("showing");
  setTimeout(() => {
    try { ventana.close(); } catch (e) { ventana.removeAttribute("open"); }
    ventana.classList.remove("closing");
  }, 300);
}
profImg.addEventListener("click", () => {
  inputImg.click();
});


//====================
// Play button
//====================
document.getElementById("playBtn").addEventListener("click", () => {
  if (currentUser.selectedHero) {
    window.location.replace("matchmaking.html");
  } else {
    alert("Please select a hero first!");
    updateLevelDisplay();
  }
});

// ===============================
//      Run Initialization
// ===============================
function initProfile() {
  usernameElement.textContent = currentUser.username;
  levelElement.textContent = currentUser.level;
  winsElement.textContent = currentUser.wins;
  heroPointsElement.textContent = currentUser.heroPoints;

  //-- Mostrar u ocultar nivel según si hay héroe ---
  updateLevelDisplay();

  if (currentUser.selectedHero) {
    document.querySelector('#levelBox #level').textContent = currentUser.selectedHero.name;
  }
  champSelectBox.innerHTML = "";

  // Search input
  const searchInput = document.createElement("input");
  searchInput.id = "heroSearch";
  searchInput.type = "text";
  searchInput.placeholder = "Search heroes...";
  searchInput.style.textAlign = "center";
  searchInput.style.width = "93%";
  searchInput.style.marginBottom = "20px";
  searchInput.style.padding = "10px";
  searchInput.style.fontSize = "18px";
  searchInput.style.borderRadius = "15px";
  searchInput.style.border = "3px solid black";
  champSelectBox.appendChild(searchInput);

  // initial display
  displayHeroes();

  setTimeout(() => {
    const reiloHero = heroes.find(h => h.name === "Reilo");
    if (reiloHero) {
      const boxToSelect = Array.from(champSelectBox.querySelectorAll(".hero-box"))
        .find(b => b.querySelector("p").textContent === "Reilo");
      if (boxToSelect) {
        setCharacter(reiloHero, boxToSelect);
      }
    }
  }, 10);

  //Busca heroes según el texto de busqueda
  searchInput.addEventListener("input", (e) => {
    displayHeroes(e.target.value);
  });

  // restore selected hero if any
  const selectedHeroName = currentUser.selectedHero?.name;
  if (selectedHeroName) {
    // wait for the hero boxes to exist (they are created in displayHeroes)
    setTimeout(() => {
      const boxToSelect = Array.from(champSelectBox.querySelectorAll(".hero-box"))
        .find(b => b.querySelector("p").textContent === selectedHeroName);
      if (boxToSelect) {
        const heroObj = heroes.find(h => h.name === selectedHeroName);
        setCharacter(heroObj, boxToSelect);
      }
    }, 10);
  }
}

initProfile();

function updateLevelDisplay() {
  const levelElement = document.getElementById("level");

  if (!levelElement) return;

  if (currentUser.selectedHero) {
    const heroLevel = currentUser.getHeroLevel(currentUser.selectedHero.name) || 1;
    levelElement.textContent = `Level: ${heroLevel}`;
    levelElement.style.display = "block"; // Asegurar que sea visible
  } else {
    levelElement.style.display = "none"; // Ocultar cuando no hay héroe
  }
}
// ===============================
//      LeaderBoard Logic
// ===============================
leaderboardBtn.addEventListener("click", () => {
  window.location.replace("leaderboard.html");
}
);

//Lógica para cuando la pantalla es pequeña
let mostrar = false;
document.getElementById("heroes").addEventListener("click", () => {
  if (!mostrar) {
    champSelectBox.style.display = "flex";
    characterImage.style.display = "none";
    heroPointsBox.style.display = "none";
    userInfo.style.display = "none";
    mostrar = true;
  } else {
    champSelectBox.style.display = "none";
    characterImage.style.display = "flex";
    heroPointsBox.style.display = "flex";
    userInfo.style.display = "flex";
    mostrar = false;
  }
});

//Este Listener es para solucionar un problema que habia con el champbox al hacer grande y pequeño 
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) {
    champSelectBox.style.display = "flex";
    characterImage.style.display = "flex";
    heroPointsBox.style.display = "flex";
    userInfo.style.display = "flex";
    mostrar = false;
  } else {
    champSelectBox.style.display = "none";
    mostrar = false;
  }
});




