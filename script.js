const slides = document.getElementById("slides");
const dotsContainer = document.getElementById("dots");

const total = slides.children.length;
let index = 0;
let autoplay;

for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.onclick = () => showSlide(i);
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll(".dot");

function showSlide(n) {
    index = (n + total) % total;

    slides.style.transform =
        `translateX(-${index * 100}%)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function moveSlide(direction) {
    showSlide(index + direction);
    resetAutoplay();
}

function startAutoplay() {
    autoplay = setInterval(() => {
        showSlide(index + 1);
    }, 3000);
}

function resetAutoplay() {
    clearInterval(autoplay);
    startAutoplay();
}

showSlide(0);
startAutoplay();