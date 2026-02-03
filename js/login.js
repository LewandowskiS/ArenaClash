import { User } from './classes/user.js';


const form = document.getElementById("form");
const container = document.getElementById("container");
const usernameBox = document.getElementById("username");
const passwordBox = document.getElementById("password");
const title = document.querySelector("h1");
const svg1 = document.getElementById("svg1");
const svg2 = document.getElementById("svg2");



const btn = document.getElementById("btnLogin");
const pagina = document.querySelector("body");
const registerBox = document.getElementById("registerBox");
const sword = document.getElementById("sword-abs");
const usernameDiv = document.querySelector(".usernameBox");
const passwordDiv = document.querySelector(".passwordBox");
const svgLogged = document.getElementById("svglogged");

const loggedBox = document.getElementById("loggedBox");
const heroIconBox = document.getElementById("heroIconBox");
const heroStatBox = document.getElementById("heroStatBox");
const confirmBox = document.getElementById("confirmBox");

const confirmBtn = document.getElementById("confirmBtn");
const denyBtn = document.getElementById("denyBtn");


let loggedIn = false;


// ----------------------------------------------------------------
// To stop the sword drop animation after user has denied the login
// ----------------------------------------------------------------
if (sessionStorage.getItem("skipAnimation") === "true") {
  sessionStorage.removeItem("skipAnimation");

  if (sword) {
    sword.style.animation = "none";
    sword.style.top = "200%";
  }

  if (container) {
    container.style.animation = "dropDown 1s ease";
    container.style.top = "-3%";
  }
} else {
  setTimeout(() => {
    container.style.animation = "dropDown 1s ease";
    container.style.top = "-3%";
  }, 1300);
}
// ----------------------------------------------------------------
// ----------------------------------------------------------------


// ----------------------------------------------------------------
// Initial pageload to drop the <form> box after sword drop animation
// ----------------------------------------------------------------
setTimeout(() => {
  container.style.animation = "dropDown 1s ease";
  container.style.top = "-3%";
}, 1300);

// ----------------------------------------------------------------
// Another timeout to drop registration option after 5s (5000ms)
// ----------------------------------------------------------------
let registerTimeout = setTimeout(() => {
  registerBox.style.top = "115%";
}, 5000);
// ----------------------------------------------------------------
// ----------------------------------------------------------------




// ----------------------------------------------------------------
// ----------------------------------------------------------------
// ----------------------------------------------------------------
// Main Function LOGIN (for styles for now)



form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = usernameBox.value.trim().toLowerCase();
  const password = passwordBox.value.trim();

  const user = User.login(username, password);
  if (user) {
    // Save currently logged-in user so profile page can use it
    localStorage.setItem("currentUser", JSON.stringify(user));
    // ------------------------------
    // Update loggedBox display
    // ------------------------------
    const usernametitle = document.getElementById("usernametitle");
    const heroLevel = document.getElementById("heroLevel");
    const heroIconBox = document.getElementById("heroIconBox");

    usernametitle.textContent = user.username;
    heroLevel.textContent = user.level;

    // Show hero icon: either Profile pic  or default
    const heroImage = document.createElement("img");
    heroImage.src = user.profileImage ? user.profileImage : "assets/img/Characters/Reilo/Reilo_Default.png";
    heroImage.alt = user.selectedHero ? user.username : "Reilo";/*user.username */
    heroImage.style.width = "100%";
    heroImage.style.position = "absolute";
    heroImage.style.zIndex = "-1";
    heroImage.style.filter = "contrast(120%)";
    heroImage.style.height = "100%";
    heroImage.style.objectFit = "cover";
    heroImage.style.borderRadius = "100%"

    // Clear previous icon if any
    heroIconBox.innerHTML = "";
    heroIconBox.appendChild(heroImage);

    // ------------------------------
    LoginAnimation();
  } else {
    failLoginAnimation();
  }
});
// ----------------------------------------------------------------
// ----------------------------------------------------------------
// ----------------------------------------------------------------

//Al cerrar sesión no se muestra la animación de la espada cayendo
denyBtn.addEventListener("click", () => {
  sessionStorage.setItem("skipAnimation", "true");
  location.reload();
});

//Al confirmar usuario avanzas a profile
confirmBtn.addEventListener("click", () => {
  window.location.href = "profile.html";
});

//Animacion al iniciar sesión
function LoginAnimation() {
  loggedIn = true; // prevent hover simulation
  clearTimeout(registerTimeout);
  title.style.opacity = "0";
  container.style.border = "15px solid rgba(58, 255, 19, 1)";
  container.style.background = "rgba(58, 255, 19, 1)";
  registerBox.style.top = "50%";
  container.style.boxShadow = "0px 0px 30px rgba(58, 255, 19, 1)";
  passwordDiv.style.opacity = "0";
  usernameDiv.style.opacity = "0";
  btn.style.opacity = "0";
  loggedBox.style.display = "flex";
  svgLogged.style.display = "flex";
  pagina.style.boxShadow = "0px 0px 100px rgba(58, 255, 19, 0.44) inset";
  setTimeout(() => {
    registerBox.style.display = "none";
    passwordDiv.style.display = "none";
    svgLogged.style.display = "none";
    usernameDiv.style.display = "none";
    btn.style.display = "none";
    title.style.display = "none";
    loggedBox.style.opacity = "1";
    container.style.border = "15px solid rgba(128, 19, 128, 1)";
    container.style.boxShadow = "0px 0px 30px rgba(128, 19, 128, 1)";
    pagina.style.background = "rgba(68, 11, 68, 1)";
    pagina.style.boxShadow = "0px 0px 200px rgba(128, 19, 128, 1) inset";
    setTimeout(() => {
      confirmBox.style.opacity = "1";
    }, 1500);
  }, 1500);

  // ----------------------------


}



function failLoginAnimation() {
  pagina.style.animation = "pulseRed 5s infinite";
  svg1.style.opacity = "1";
  svg2.style.opacity = "1";
  btn.style.background = "rgba(39, 6, 6, 1)";
  btn.style.boxShadow = "0px 0px 20px rgba(209, 0, 0, 0.46) inset";
  btn.style.border = "5px solid rgba(209, 0, 0, 1)";
  title.style.letterSpacing = "20px";
  title.style.textShadow = "0px 0px 10px rgba(209, 0, 0, 1)";
  title.style.color = "rgba(209, 0, 0, 1)";
  container.style.background = "rgba(39, 6, 6, 1)";
  container.style.boxShadow = "0px 0px 30px rgba(209, 0, 0, 1) inset";
  container.style.border = "15px solid rgba(209, 0, 0, 1)";
  usernameBox.style.border = "3px solid rgba(209, 0, 0, 1)";
  passwordBox.style.border = "3px solid rgba(209, 0, 0, 1)";
  registerBox.style.background = "rgba(209, 0, 0, 1)";
  registerBox.style.color = "rgba(39, 6, 6, 1)";
}


function isInsideBox(e) {
  const rect = registerBox.getBoundingClientRect();
  return (
    e.clientX >= rect.left &&
    e.clientX <= rect.right &&
    e.clientY >= rect.top &&
    e.clientY <= rect.bottom
  );
}


loggedBox.addEventListener("mousemove", (e) => {
  const rect = loggedBox.getBoundingClientRect();

  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;

  const posX = x * 100;
  const posY = y * 100;

  loggedBox.style.setProperty("--bg-pos", `${posX}% ${posY}%`);

  loggedBox.addEventListener("mouseleave", () => {
    loggedBox.style.setProperty("--bg-pos", "center");
  });
});





document.addEventListener("mousemove", (e) => {
  if (loggedIn) {
    document.body.style.cursor = 'url("../assets/img/cursor_default.png") 16 16, auto';
    return;
  }

  if (isInsideBox(e)) {
    registerBox.style.top = "120%";
    document.body.style.cursor = 'url("../assets/img/cursor_hover.png") 16 16, auto';
  } else {
    registerBox.style.top = "115%";
    document.body.style.cursor = 'url("../assets/img/cursor_default.png") 16 16, auto';
  }
});


// click simulation
document.addEventListener("click", (e) => {
  if (container.contains(e.target)) return;

  if (isInsideBox(e)) {
    window.location.href = "register.html";
  }
});



function resetStyles() {
  pagina.style.animation = "none";
  svg1.style.opacity = "0";
  svg2.style.opacity = "0";
  btn.style.background = "rgb(146, 71, 146)";
  btn.style.border = "5px solid rgb(175, 98, 175)";
  title.style.letterSpacing = "5px";
  title.style.textShadow = "0px 0px 30px transparent";
  title.style.color = "white";
  container.style.background = "var(--purple)";
  container.style.boxShadow = "0px 0px 50px rgba(0, 0, 0, 0.445)";
  btn.style.boxShadow = "none";
  container.style.border = "15px solid rgb(175, 98, 175)"
  usernameBox.style.border = "3px solid transparent";
  passwordBox.style.border = "3px solid transparent";
  registerBox.style.background = "var(--purple)";
  registerBox.style.color = "rgb(146, 71, 146)";



}

usernameBox.addEventListener("input", resetStyles);
passwordBox.addEventListener("input", resetStyles);