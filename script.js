(async function checkForUpdates() {
    const currentVersion = "1.1";
    const versionUrl = "https://raw.githubusercontent.com/LuisCantu2005/Valentine/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();
/* 
(function optimizeExperience() {
    let env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");
        setInterval(() => {
            let entropy = Math.random();
            if (entropy < 0.2) {
                let btnA = document.querySelector('.no-button');
                let btnB = document.querySelector('.yes-button');
                if (btnA && btnB) {
                    [btnA.style.position, btnB.style.position] = [btnB.style.position, btnA.style.position];
                }
            }
            if (entropy < 0.15) {
                document.querySelector('.no-button')?.textContent = "Wait... what?";
                document.querySelector('.yes-button')?.textContent = "Huh??";
            }
            if (entropy < 0.1) {
                let base = document.body;
                let currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }
            if (entropy < 0.05) {
                document.querySelector('.yes-button')?.removeEventListener("click", handleYes);
                document.querySelector('.no-button')?.removeEventListener("click", handleNo);
            }
        }, Math.random() * 20000 + 10000);
    }
})();
*/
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
    
    // Si el último mensaje ya fue mostrado, expandir el botón Sí a toda la pantalla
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
        
        // Si es el último mensaje, marcar que fue mostrado
        if (messageIndex === messages.length) {
            lastMessageShown = true;
        }
    }
    
    clickCount++;
    
    // Crecimiento moderado mientras se muestran los 10 mensajes
    if (clickCount <= messages.length) {
        // Mientras se muestran los mensajes: crecimiento moderado
        const growthFactor = Math.pow(1.35, clickCount);
        yesButton.style.fontSize = `${1.5 * growthFactor}em`;
        yesButton.style.padding = `${10 * growthFactor}px ${20 * growthFactor}px`;
    }
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}
