console.log("Sun Ray Foundations Website Loaded");

// ================= HERO IMAGE SLIDER =================
const hero = document.querySelector(".hero");

const heroImages = [
    "images/together.jpg",
    "images/special_pic.jpg",
    "images/hands.jpg",
    "images/awareness.jpg",
    "images/care1.jpg"
];

let currentIndex = 0;

// Set first hero image
hero.style.backgroundImage = `url(${heroImages[0]})`;

// Change hero image every 5 seconds
setInterval(() => {
    currentIndex = (currentIndex + 1) % heroImages.length;
    hero.style.backgroundImage = `url(${heroImages[currentIndex]})`;
}, 5000);

// ================= FADE-IN SCROLL ANIMATION =================
document.addEventListener("DOMContentLoaded", () => {
    const fadeElements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.2 });

    fadeElements.forEach(el => observer.observe(el));
});

// ================= COUNTER ANIMATION =================
const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const increment = target / 120; // controls speed

    const updateCount = () => {
        count += increment;
        if (count < target) {
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(updateCount);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
};

// Animate counters when they appear in viewport
const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target); // prevent repeat animation
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));


