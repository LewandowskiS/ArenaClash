import { User } from './classes/user.js';
const boton = document.getElementById("salir");

//recoger a todos los usuarios
let users = User.getAllUsers();
//ordenarlos según sus heroPoints actuales
users = users.sort((a, b) => b.heroPoints - a.heroPoints);



const usernamesVistos = new Set(); //Array sin repetidos

// Filtramos los usuarios
const usersSinDuplicados = users.filter(u => {
    // Extraemos la key del objeto, porque con el currentUser aparecia 2 veces el mismo usuario
    const key = Object.keys(u)[0];
    const username = u[key].username;

    if (usernamesVistos.has(username)) {
        return true;
    } else {
        usernamesVistos.add(username);
        return false;
    }
});


//Sacamos al top 10
const top10 = usersSinDuplicados.slice(0, 10);

//Insertamos al top 10 en la tabla del ranking
for (let i = 0; i < 10; i++) {
    const usuario = top10[i];
    const topElem = document.getElementById("top" + (i + 1));

    //En caso de que haya menos de 10 usuarios ocultamos las filas que no estén
    if (!usuario) {
        topElem.style.display = "none"; // ocultar toda la fila
    } else {
        //Sacamos la fecha de la última victoria realizada por el usuario
        const fecha = new Date(usuario.fechaVictory);
        topElem.querySelector(".imagen img").setAttribute('src', usuario.profileImage);
        topElem.querySelector(".nombre").innerText = usuario.username;
        topElem.querySelector(".puntos").innerText = usuario.heroPoints;
        topElem.querySelector(".tiempo").innerText = fecha.getDate() + "-" + (fecha.getMonth() + 1) + "-" + fecha.getFullYear();
    }
}

//Botón para salir del leaderboard
boton.addEventListener("click", () => {
    window.location.href = "profile.html";
});
