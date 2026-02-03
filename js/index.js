const swrd1 = document.getElementById("abs1");
const swrd2 = document.getElementById("abs2");
const container = document.getElementById("container");
const strtBtn = document.getElementById("btnStart");


//Animaciones de las espadas al iniciar la página
setTimeout(() => {
    swrd1.style.left = "25%";
}, 1000);
setTimeout(() => {
    swrd2.style.right = "25%";
}, 1500);
setTimeout(() => {
    swrd1.style.transform = "rotate(60deg)";
    swrd2.style.transform = "rotate(-60deg)";
    container.style.top = "-8%";
}, 2400);
setTimeout(() => {
    strtBtn.style.top = "80%";
    strtBtn.style.opacity = "1";
}, 2400);
setTimeout(() => {
    strtBtn.style.zIndex = "1";
}, 2600);


//Mas animaciones cuande haces click en start
strtBtn.addEventListener("click", () => {

    strtBtn.style.opacity = "0";
    swrd1.style.transform = "rotate(0deg)";
    swrd2.style.transform = "rotate(0deg)";

    swrd1.style.left = "15%";
    swrd2.style.right = "15%";

    setTimeout(() => {
        container.style.top = "-100%";
    }, 1000);

    setTimeout(() => {
        swrd2.style.opacity = "0"; 
    }, 1100);

    setTimeout(() => {
    swrd1.style.left = "50%";
    swrd1.style.translate = "-50% 0";
    swrd2.style.right = "50%";
    }, 1500);

    
    setTimeout(() => {
        swrd1.style.top = "-100%";
    }, 2000);

    //Hasta que entras en login.html
    setTimeout(() => {
        window.location.href = "login.html";
    }, 2800);
});

