(async function checkForUpdates() {
    const currentVersion = "1.1";
    const versionUrl = "https://raw.githubusercontent.com/LuisCantu2005/Valentine/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            return; // No mostrar nada si falla la conexión
        }

        const data = await response.json();
        const latestVersion = data.version;

        // Si hay una nueva versión, no se muestra nada al usuario
        if (currentVersion !== latestVersion) {
            // Puedes agregar aquí lógica silenciosa si quieres hacer algo sin mostrar alertas
            console.log("Nueva versión disponible:", data.updateMessage || "Actualización detectada.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();


const messages = [
    "Amor Estas Segura? 🥺",
    "100% segura?? 😰",
    "Muy Muy Muy Muy Muy segura? 😳💭",
    "Ni Naruto se rindió tan fácil... 🍥🔥",
    "Si dices que no, viajo al pasado como Takemichi para arreglarlo 😭! ⏳🤝",
    "Mi magia es no rendirme... 🍀💪",
    "Te ofrezco mi carta más rara de Greed Island 🎴✨",
    "Amor eres mi único punto fijo en la línea del tiempo 🕒❤️",
    "Prometo cambiar mi futuro por ti 🔄💖",
    "Solo di que siii😩😭! ❤️✨"
];

let messageIndex = 0;
let clickCount = 0;
let lastMessageShown = false;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    
    if (lastMessageShown) {
        yesButton.style.position = 'fixed';
        yesButton.style.top = '0';
        yesButton.style.left = '0';
        yesButton.style.width = '100vw';
        yesButton.style.height = '100vh';
        yesButton.style.fontSize = '10em';
        yesButton.style.padding = '0';
        yesButton.style.border = 'none';
        yesButton.style.cursor = 'pointer';
        yesButton.style.zIndex = '9999';
        return;
    }
    
    if (messageIndex < messages.length) {
        noButton.textContent = messages[messageIndex];
        messageIndex++;
        if (messageIndex === messages.length) {
            lastMessageShown = true;
        }
    }
    
    clickCount++;
    if (clickCount <= messages.length) {
        const growthFactor = Math.pow(1.35, clickCount);
        yesButton.style.fontSize = `${1.5 * growthFactor}em`;
        yesButton.style.padding = `${10 * growthFactor}px ${20 * growthFactor}px`;
    }
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}