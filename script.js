const ID_PASSCODE = "1234";

// State variables
let logoClickCount = 0;
let gameScore = 0;
let gameActive = false;
let gameTimer = null;
let viewCount = 1247;

window.onload = () => {
    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme, false);

    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) {
            loader.style.opacity = "0";
            setTimeout(() => loader.remove(), 600);
        }
    }, 2000);

    // Animate view count
    setTimeout(() => {
        viewCount++;
        updateViewCount();
    }, 3000);
};

// View Counter
function updateViewCount() {
    const counter = document.getElementById("viewCount");
    if (counter) {
        counter.textContent = viewCount.toLocaleString();
    }
}

// Theme Management
function toggleMode() {
    const body = document.body;
    const currentTheme = body.classList.contains('dark') ? 'dark' : 
                        body.classList.contains('midnight') ? 'midnight' : 'light';
    
    const nextTheme = currentTheme === 'light' ? 'dark' : 
                     currentTheme === 'dark' ? 'midnight' : 'light';
    
    applyTheme(nextTheme);
}

function toggleThemeSelector() {
    const selector = document.getElementById("theme-selector");
    selector.classList.toggle("hidden");
}

function applyTheme(theme, showNotification = true) {
    const body = document.body;
    const icon = document.getElementById("theme-icon");
    
    // Remove all theme classes
    body.classList.remove('dark', 'midnight');
    
    // Apply selected theme
    if (theme === 'dark') {
        body.classList.add('dark');
        icon.className = "bi bi-moon-stars";
    } else if (theme === 'midnight') {
        body.classList.add('midnight');
        icon.className = "bi bi-moon-fill";
    } else {
        icon.className = "bi bi-sun";
    }
    
    localStorage.setItem("theme", theme);
    
    // Hide theme selector
    const selector = document.getElementById("theme-selector");
    if (selector) {
        selector.classList.add("hidden");
    }
    
    if (showNotification) {
        const themeName = theme.charAt(0).toUpperCase() + theme.slice(1);
        showToast(`${themeName} theme activated!`);
    }
}

// Easter Egg Game
function handleLogoClick() {
    logoClickCount++;
    if (logoClickCount === 5) {
        openGame();
        logoClickCount = 0;
    }
}

function openGame() {
    const modal = document.getElementById("game-modal");
    modal.classList.remove("hidden");
    showToast("🎮 Easter Egg Found! Play the game!");
    resetGame();
}

function closeGame() {
    const modal = document.getElementById("game-modal");
    modal.classList.add("hidden");
    resetGame();
}

function resetGame() {
    gameScore = 0;
    gameActive = false;
    updateGameUI();
    clearInterval(gameTimer);
}

function handleGameClick() {
    const button = document.getElementById("gameButton");
    
    if (!gameActive) {
        startGame();
    } else {
        gameScore++;
        updateGameUI();
    }
}

function startGame() {
    gameActive = true;
    gameScore = 0;
    updateGameUI();
    
    const button = document.getElementById("gameButton");
    button.textContent = "CLICK ME! 🚀";
    button.classList.add("active");
    
    const scoreEl = document.getElementById("gameScore");
    scoreEl.classList.add("active");
    
    gameTimer = setTimeout(() => {
        endGame();
    }, 10000);
}

function endGame() {
    gameActive = false;
    clearInterval(gameTimer);
    
    const button = document.getElementById("gameButton");
    button.textContent = "Start Game";
    button.classList.remove("active");
    
    const scoreEl = document.getElementById("gameScore");
    scoreEl.classList.remove("active");
    
    showToast(`Game Over! Score: ${gameScore}`);
}

function updateGameUI() {
    const scoreEl = document.getElementById("gameScore");
    scoreEl.textContent = gameScore;
}

// Vault Functions
function pressNum(num) {
    const input = document.getElementById("passcodeInput");
    if (num === 'C') {
        input.value = "";
    } else {
        if (input.value.length < 4) input.value += num;
    }
}

function unlockID() {
    const input = document.getElementById("passcodeInput");
    if (input.value === ID_PASSCODE) {
        const lockScreen = document.getElementById("lock-screen");
        const idContent = document.getElementById("id-content");

        lockScreen.style.transition = "0.4s cubic-bezier(0.4, 0, 0.2, 1)";
        lockScreen.style.transform = "scale(0.8)";
        lockScreen.style.opacity = "0";

        setTimeout(() => {
            lockScreen.classList.add("hidden");
            idContent.classList.remove("hidden");
            showToast("Vault Unlocked");
            
            lockScreen.style.transform = "scale(1)";
            lockScreen.style.opacity = "1";
        }, 400);
    } else {
        input.value = "";
        showToast("Invalid Passcode");
    }
}

function lockID() {
    document.getElementById("lock-screen").classList.remove("hidden");
    document.getElementById("id-content").classList.add("hidden");
    document.getElementById("passcodeInput").value = "";
    showToast("Vault Locked");
}

// Progress Bars Animation
let webProgressInterval;
let unityProgressInterval;

function animateProgressBars() {
    // Reset
    document.getElementById("webProgress").style.width = "0%";
    document.getElementById("unityProgress").style.width = "0%";
    document.getElementById("webPercent").textContent = "0%";
    document.getElementById("unityPercent").textContent = "0%";
    
    clearInterval(webProgressInterval);
    clearInterval(unityProgressInterval);
    
    // Animate Web Development
    let webCount = 0;
    webProgressInterval = setInterval(() => {
        webCount++;
        document.getElementById("webProgress").style.width = webCount + "%";
        document.getElementById("webPercent").textContent = webCount + "%";
        if (webCount >= 87) {
            clearInterval(webProgressInterval);
        }
    }, 12);
    
    // Animate Unity Engine with delay
    setTimeout(() => {
        let unityCount = 0;
        unityProgressInterval = setInterval(() => {
            unityCount++;
            document.getElementById("unityProgress").style.width = unityCount + "%";
            document.getElementById("unityPercent").textContent = unityCount + "%";
            if (unityCount >= 76) {
                clearInterval(unityProgressInterval);
            }
        }, 15);
    }, 200);
}

// Tab Management
function openTab(evt, tabName) {
    const contents = document.querySelectorAll(".tab-content");
    const tabs = document.querySelectorAll(".tab-link");

    contents.forEach(c => c.classList.remove("active"));
    tabs.forEach(t => t.classList.remove("active"));

    const target = document.getElementById(tabName);
    target.classList.add("active");
    evt.currentTarget.classList.add("active");

    if(tabName === 'details') {
        animateProgressBars();
    }
}

// Utility Functions
function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} Copied`);
    });
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}

function shareProfile() {
    if (navigator.share) {
        navigator.share({ title: 'Joonnie Morales', url: window.location.href });
    } else {
        copyText(window.location.href, "Link");
    }
}

function sendMessage() {
    showToast("Message sent successfully!");
    // Reset form
    document.querySelectorAll('.input-group-custom input, .input-group-custom textarea').forEach(input => {
        input.value = '';
    });
}