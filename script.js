
// ==================================
// TANGGAL JADIAN KALIAN
// GANTI SESUAI TANGGAL ASLI
// ==================================

const startDate = new Date("2026-01-01T00:00:00");

// ==================================
// LOVE COUNTER
// ==================================

function updateCounter() {
    const now = new Date();
    const difference = Math.max(0, now - startDate);

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor(difference / 3600000) % 24;
    const minutes = Math.floor(difference / 60000) % 60;
    const seconds = Math.floor(difference / 1000) % 60;

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);

// ==================================
// SURPRISE BUTTON
// ==================================

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", function() {
    surpriseMessage.style.display = "block";
    surpriseBtn.textContent = "I Love You Too! ♡";

    createHearts(30);
});

// ==================================
// HEART ANIMATION
// ==================================

function createHearts(amount) {
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            const heart = document.createElement("div");

            heart.className = "heart-animation";
            heart.innerHTML = "♥";

            heart.style.left = Math.random() * 100 + "vw";
            heart.style.top = (50 + Math.random() * 40) + "vh";
            heart.style.fontSize = (15 + Math.random() * 25) + "px";

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 3000);

        }, i * 100);
    }
}

// ==================================
// CLICK HEART EFFECT
// ==================================

document.addEventListener("click", function(event) {
    if (event.target.closest("a, button")) return;

    const heart = document.createElement("div");

    heart.className = "heart-animation";
    heart.innerHTML = "♡";
    heart.style.left = event.clientX + "px";
    heart.style.top = event.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
});
