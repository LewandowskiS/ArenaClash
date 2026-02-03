import { User } from "./classes/user.js";

const roulette = document.getElementById("roulette");
const btnStart = document.getElementById("btnStart");
const title = document.getElementById("rouletteTitle");
const victoryText = String("Reward Roulette");
const defeatText = String("Punishment Roulette");

let cards = [];
const repeatFactor = 15;

// ================================
// Construcción de cartas
// ================================
function buildCards() {
    //Vacía contenido previo
    cards = [];

    const battleResult = localStorage.getItem("battleResult");
    const isWin = battleResult === "win";

    //El texto de la ruleta cambia según es victoria o derrota
    title.textContent = isWin ? victoryText : defeatText;

    //Según si es victoria o derrota los valores de los HeroPoints serán negativos o positivos
    for (let i = 1; i <= 10; i++) {
        const value = isWin ? i : -i;
        cards.push({ text: `${value > 0 ? "+" : ""}${value} Hero Points`, value });
    }

    roulette.innerHTML = "";
    //se crean cartas con los valores del 1 al 10
    for (let r = 0; r < repeatFactor; r++) {
        for (const c of cards) {
            const cardEl = document.createElement("div");
            cardEl.className = "reward-card";
            cardEl.dataset.value = c.value;
            cardEl.textContent = c.text;
            roulette.appendChild(cardEl);
        }
    }

    const cardWidth = roulette.children[0].offsetWidth + 20;
    const containerWidth = roulette.parentElement.offsetWidth;
    roulette.style.transition = "none";
    roulette.style.transform = `translateX(${containerWidth / 2 - cardWidth / 2}px)`;
}

// ================================
// Animación de la ruleta
// ================================
function spinRoulette() {
    //desactiva el botón despues de pulsarlo
    btnStart.disabled = true;
    btnStart.classList.add("disabled");

    const cardWidth = roulette.children[0].offsetWidth + 20;
    const containerWidth = roulette.parentElement.offsetWidth;

    // Aleatorizar cuántas cartas avanza (no el resultado todavía)
    const randomExtraCards = Math.floor(Math.random() * cards.length);
    const totalSpins = Math.floor(Math.random() * 3) + 3; // vueltas completas
    const totalAdvance = totalSpins * cards.length + randomExtraCards;

    const startX = getCurrentTranslateX();
    const targetX = -(totalAdvance * cardWidth) + (containerWidth / 2 - cardWidth / 2);
    const duration = 4000;
    let startTime = null;

    function animate(time) {
        if (!startTime) startTime = time;
        const progress = (time - startTime) / duration;
        const eased = easeOutCubic(Math.min(progress, 1));
        const currentX = startX + (targetX - startX) * eased;

        roulette.style.transform = `translateX(${currentX}px)`;

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Cuando termina la animación, calcular qué carta quedó bajo el puntero
            const selectedIndex = getCardIndexUnderPointer();
            const selectedElement = roulette.children[selectedIndex];
            const selectedValue = parseInt(selectedElement.dataset.value);

            highlightCard(selectedElement);
            console.log("Carta bajo el puntero:", selectedElement.textContent, "Valor:", selectedValue);

            applyRewardOrPenalty(selectedValue);

            setTimeout(() => {
                roulette.style.transition = "none";
                const centerX = -(selectedIndex * cardWidth) + (containerWidth / 2 - cardWidth / 2);
                roulette.style.transform = `translateX(${centerX}px)`;
            }, 100);

            btnStart.disabled = false;
            btnStart.classList.remove("disabled");
        }
    }

    requestAnimationFrame(animate);
}

// ================================
// Función para obtener carta bajo el puntero
// ================================
function getCardIndexUnderPointer() {
    const containerRect = roulette.parentElement.getBoundingClientRect();
    const pointerX = containerRect.left + containerRect.width / 2; // centro visual

    let closestIndex = 0;
    let smallestDistance = Infinity;

    // Buscar la carta cuyo centro esté más cerca del puntero rojo
    Array.from(roulette.children).forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(pointerX - cardCenter);
        if (distance < smallestDistance) {
            smallestDistance = distance;
            closestIndex = index;
        }
    });

    return closestIndex;
}


// ================================
// Suavizado del movimiento
// ================================
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// ================================
// Obtener translateX actual
// ================================
function getCurrentTranslateX() {
    const transform = roulette.style.transform;
    if (!transform.includes("translateX")) return 0;
    return parseFloat(transform.replace("translateX(", "").replace("px)", ""));
}

// ================================
// Resaltar carta ganadora
// ================================
function highlightCard(cardEl) {
    for (const c of roulette.children) {
        c.style.transform = "scale(1)";
        c.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
    }
    cardEl.style.transform = "scale(1.3)";
    cardEl.style.boxShadow = "0 15px 40px rgba(0,0,0,0.7)";
}

// ================================
// Aplicar puntos al usuario
// ================================
function applyRewardOrPenalty(value) {
    const data = JSON.parse(localStorage.getItem("currentUser"));
    const user = Object.assign(new User(), data);

    if (value > 0) user.addHeroPoints(value);
    else user.removeHeroPoints(-value);

    user.save();
    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.removeItem("battleResult");

    // Crear overlay
    const overlay = document.createElement('div');
    overlay.id = 'cardOverlay';

    const cardEl = document.createElement('div');
    cardEl.className = 'reward-card';
    cardEl.textContent = `${value > 0 ? "+" : ""}${value} Hero Points`;
    overlay.appendChild(cardEl);

    const menuBtn = document.createElement('button');
    menuBtn.className = 'menuBtn';
    menuBtn.textContent = 'Back to main menu';
    overlay.appendChild(menuBtn);

    document.body.appendChild(overlay);

    // Activar overlay
    setTimeout(() => overlay.classList.add('active'), 10);

    menuBtn.addEventListener('click', () => {
        window.location.replace("profile.html");
    });
}


// ================================
// Inicialización
// ================================
window.addEventListener('DOMContentLoaded', () => {
    const battleResult = localStorage.getItem("battleResult");

    if (!battleResult) {
        // Si no hay battleResult, mostrar mensaje y deshabilitar botón
        title.textContent = "Match result not found";
        btnStart.disabled = true;
        btnStart.classList.add('disabled');
        roulette.innerHTML = `<p style="color:white; font-size:24px;">Come back later</p>`;
        return; // No construimos cartas ni agregamos evento
    }

    // Sí hay battleResult, construimos cartas y activamos ruleta
    buildCards();
    btnStart.addEventListener('click', spinRoulette);
});