import { User } from './classes/user.js';

document.getElementById('formulario').addEventListener('submit', async function (event) {
    event.preventDefault();

    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('passConfirm');
    const profileImageInput = document.getElementById('image');

    const username = usernameInput.value.trim().toLowerCase();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value;

    // Resetear estilos antes de validar
    resetStyles();

    //Si ya existe un usuario con ese nombre no se crea
    if (User.exist(username)) {
        aplicarEstiloError(usernameInput, "User already used, try another one");
        return;
    }

    //no se puede crear un usuario sin nombre
    if (username === "") {
        aplicarEstiloError(usernameInput, "The user cannot be empty");
        return;
    } else {
        if (password != confirmPassword) {
            aplicarEstiloError(passwordInput, "Passwords do not match");
            aplicarEstiloError(confirmPasswordInput, "Passwords do not match");
            return;
        } else {
            let profileImageData = null;
            //Mira si puede ponerse la foto de perfil seleccionada
            if (profileImageInput.files && profileImageInput.files[0]) {
                const file = profileImageInput.files[0];
                const validTypes = ["image/jpeg", "image/png", "image/.jpg"];/*Aqui esta los tipos validos de jpg */
                if (!validTypes.includes(file.type)) {
                    aplicarEstiloError(profileImageInput, "Solo se permiten imágenes JPG,PNG, Gif o JPEG");
                    return;
                }
                //se guarda en base64 porque las imagenes pesan mucho
                profileImageData = await User.toBase64(file);
            }
            const user = User.register(username, password, profileImageData);
            if (user) {
                window.location.href = "./login.html";
            } else {
                aplicarEstiloError(usernameInput, "No se ha podido registrar el usuario");
            }
        }
    }
});

// Función para aplicar estilos de error
function aplicarEstiloError(inputElement, mensaje) {
    inputElement.style.border = "2px solid #ff0000";
    inputElement.style.backgroundColor = "#ffe6e6";

    // Remover tooltip anterior si existe
    const tooltipAnterior = inputElement.parentNode.querySelector('.error-tooltip');
    if (tooltipAnterior) {
        tooltipAnterior.remove();
    }

    // Crear tooltip de error
    const tooltip = document.createElement('div');
    tooltip.className = 'error-tooltip';
    tooltip.textContent = mensaje;
    tooltip.style.color = "blueviolet";
    tooltip.style.fontSize = "20px";
    tooltip.style.marginTop = "5px";
    tooltip.style.letterSpacing = "5px";

    inputElement.parentNode.appendChild(tooltip);
}

function resetStyles() {
    const formBox = document.getElementById("form_box");
    const titleText = document.getElementById("title");
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('passConfirm');

    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.style.border = "none";
        input.style.backgroundColor = "";

        // Remover tooltips de error
        const tooltip = input.parentNode.querySelector('.error-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });

    if (formBox) {
        formBox.style.background = "rgb(137, 118, 206)";
        formBox.style.border = "15px solid rgb(175, 98, 175)";
    }

    if (titleText) {
        titleText.style.textShadow = "none";
    }
}

// Agregar event listeners para resetear estilos cuando el usuario escribe
document.getElementById('username').addEventListener("input", resetStyles);
document.getElementById('password').addEventListener("input", resetStyles);
document.getElementById('passConfirm').addEventListener("input", resetStyles);