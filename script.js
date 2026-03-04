// ===== PARTICLES SYSTEM =====

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedY = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.y -= this.speedY;
        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.fillStyle = "rgba(255, 215, 0, 0.7)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < 80; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

// ===== BACKGROUND MUSIC CONTROL =====
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let isPlaying = false;

musicToggle.addEventListener("click", () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.textContent = "🔇";
    } else {
        bgMusic.play();
        musicToggle.textContent = "🔊";
    }
    isPlaying = !isPlaying;
});



const correctPassword = "crush"; // yaha tum password change kar sakte ho

const enterBtn = document.getElementById("enterBtn");
const passwordInput = document.getElementById("passwordInput");
const errorMsg = document.getElementById("errorMsg");
const gate = document.getElementById("gate");
const mainContent = document.getElementById("mainContent");

enterBtn.addEventListener("click", () => {
    if (passwordInput.value.toLowerCase() === correctPassword) {

        bgMusic.volume=0.4;
        bgMusic.play();
        isPlaying = true;
        
        gate.style.opacity = "0";
        
        setTimeout(() => {
            gate.style.display = "none";
            startCountdown();
        }, 500);

    } else {
        errorMsg.textContent = "Hmm… you don’t seem like today’s main character 😌";
    }
});

function typeText(element, text, speed, callback) {
    let i = 0;
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else {
            if (callback) 
            callback();
        }
    }
    typing();
}

function startTyping() {
    const line1 = document.getElementById("line1");
    const line2 = document.getElementById("line2");
    const herName = document.getElementById("herName");

    line1.innerHTML = "";
    line2.innerHTML = "";
    herName.classList.add("show-name"); 
    setTimeout(() => {
        const continueBtn = document.getElementById("continueBtn");
        continueBtn.classList.add("show-btn");
    }, 800);

    typeText(line1, "Today is not just a date...", 50, () => {
        setTimeout(() => {
            typeText(line2, "It's the day someone rare was born...", 50, () => {
                setTimeout(() => {
                    herName.classList.add("show-name");
                }, 800);
            });
        }, 500);
    });
}

const continueBtn = document.getElementById("continueBtn");
const chapterOne = document.getElementById("chapterOne");

continueBtn.addEventListener("click", () => {

    document.getElementById("mainContent").style.opacity = "0";

    setTimeout(() => {
        document.getElementById("mainContent").style.display = "none";
        chapterOne.classList.remove("hidden");
        startTyping();
        chapterOne.classList.add("show");
    }, 800);

});

const memorySection = document.getElementById("memorySection");

chapterOne.addEventListener("click", () => {
    chapterOne.style.opacity = "0";

    setTimeout(() => {
        chapterOne.style.display = "none";
        memorySection.classList.remove("hidden");
        memorySection.classList.add("show");
    }, 800);
});

const admireSection = document.getElementById("admireSection");

memorySection.addEventListener("click", () => {

    memorySection.style.opacity = "0";

    setTimeout(() => {
        memorySection.style.display = "none";
        admireSection.classList.remove("hidden");
        admireSection.classList.add("show");
    }, 800);

});

const finalSection= document.getElementById("finalSection");

admireSection.addEventListener("click", () => {

    admireSection.style.opacity = "0";

    setTimeout(() => {
        admireSection.style.display = "none";
        finalSection.classList.remove("hidden");
        finalSection.classList.add("show");

        startFinalTyping();

    }, 800);

});

function startFinalTyping() {

    const line1 = document.getElementById("finalLine1");
    const line2 = document.getElementById("finalLine2");
    const birthdayWish = document.getElementById("birthdayWish");
    const finalBtn = document.getElementById("finalBtn");

    line1.innerHTML = "";
    line2.innerHTML = "";
    birthdayWish.innerHTML = "";

    typeText(line1, "And today...", 50, () => {
        setTimeout(() => {
            typeText(line2, "I just hope you feel as special...", 50, () => {
                setTimeout(() => {

                    birthdayWish.innerHTML = "Happy Birthday, Sandhya ✨";
                    birthdayWish.style.opacity= "1";
                    birthdayWish.classList.add("show-wish");

                    setTimeout(() => {
                        finalBtn.classList.add("show-btn");
                    }, 1000);

                }, 800);
            });
        }, 500);
    });
}

// countdown //

function startCountdown() {

    const countdownSection = document.getElementById("countdownSection");
    countdownSection.classList.remove("hidden");

    setTimeout(() => {
        countdownSection.classList.add("show");
    }, 100);

    // 🎂 SET HER BIRTHDAY DATE HERE
    const birthday = new Date("2026-03-02T00:00:00").getTime(); 
    // 👆 Date change karna mat bhoolna

    const interval = setInterval(() => {

        const now = new Date().getTime();
        const distance = birthday - now;

        if (distance <= 0) {
            clearInterval(interval);
            countdownSection.classList.remove("show");

            setTimeout(() => {
                countdownSection.style.display = "none";
                document.getElementById("mainContent").classList.remove("hidden");
                startTyping();
            }, 1000);

            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days;
        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;

    }, 1000);
}