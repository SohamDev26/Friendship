// LOADER

window.addEventListener("load", () => {
    setTimeout(() => {
        document
            .getElementById("loader")
            .classList.add("loader-hide");
    }, 1800);
});

// OPEN BUTTON

const openBtn = document.getElementById("openBtn");
const content = document.getElementById("content");

openBtn.addEventListener("click", () => {
    content.classList.remove("hidden");

    content.scrollIntoView({
        behavior: "smooth"
    });
});

// MUSIC

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicBtn.textContent =
                "⏸ Pause Music";

        } catch (err) {

            alert(
                "Tap the button again if music doesn't start."
            );
        }

    } else {

        music.pause();

        musicBtn.textContent =
            "🎵 Play Music";
    }
});

// FLIP CARDS

document
.querySelectorAll(".flip-card")
.forEach(card => {

    card.addEventListener("click", () => {

        card
        .querySelector(".flip-inner")
        .classList
        .toggle("flipped");

    });

});

// SECRET BUTTON

const secretBtn =
document.getElementById("secretBtn");

const secretMessage =
document.getElementById("secretMessage");

const messages = [

    "💖 You are one of my favorite people.",

    "🌸 Thank you for making ordinary days feel special.",

    "✨ Someone spent time making this because you matter.",

    "🦋 Your smile is probably worth more than you realize.",

    "🌙 Some people are unforgettable."
];

secretBtn.addEventListener("click", () => {

    const random =
    Math.floor(
        Math.random() *
        messages.length
    );

    secretMessage.textContent =
    messages[random];

});

// FLOATING HEARTS

const particles =
document.getElementById("particles");

function createHeart() {

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    const emojis = [
        "💖",
        "💕",
        "🌸",
        "✨"
    ];

    heart.innerHTML =
    emojis[
        Math.floor(
            Math.random() *
            emojis.length
        )
    ];

    heart.style.left =
    Math.random() * 100 + "vw";

    heart.style.fontSize =
    Math.random() * 18 + 16 + "px";

    heart.style.animationDuration =
    Math.random() * 5 + 7 + "s";

    particles.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);
}

setInterval(createHeart, 500);

// EASTER EGG

const title =
document.getElementById("mainTitle");

let clicks = 0;

title.addEventListener("click", () => {

    clicks++;

    if (clicks === 5) {

        alert(
            "💌 Secret Message:\n\nMaybe you'll never fully understand how special you are to me. — Soham"
        );

        clicks = 0;
    }

});

// AUTO RESET SECRET MESSAGE

setInterval(() => {

    if (
        secretMessage.textContent !== ""
    ) {

        secretMessage.style.opacity =
        "0.5";

    }

}, 8000);

// LITTLE EFFECT ON OPEN

openBtn.addEventListener("click", () => {

    for(let i = 0; i < 20; i++){

        setTimeout(() => {

            createHeart();

        }, i * 80);

    }

});