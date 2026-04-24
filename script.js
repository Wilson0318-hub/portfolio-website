const backToTopButton = document.getElementById("backToTop");
const revealElements = document.querySelectorAll(".reveal");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll("#navMenu a");
const progressBar = document.getElementById("progressBar");
const typewriterElement = document.getElementById("typewriter");

const typewriterText = "打造能真正被使用的 AI 與 Web 系統";
let textIndex = 0;

function handleBackToTopButton() {
    if (window.scrollY > 400) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
}

function handleRevealAnimation() {
    revealElements.forEach(function (element) {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

function handleProgressBar() {
    const scrollTop = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / documentHeight) * 100;

    progressBar.style.width = scrollPercent + "%";
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function toggleMobileMenu() {
    navMenu.classList.toggle("active");
}

function closeMobileMenu() {
    navMenu.classList.remove("active");
}

function typeText() {
    if (textIndex < typewriterText.length) {
        typewriterElement.textContent += typewriterText.charAt(textIndex);
        textIndex++;
        setTimeout(typeText, 90);
    }
}

function handleScroll() {
    handleBackToTopButton();
    handleRevealAnimation();
    handleProgressBar();
}

window.addEventListener("scroll", handleScroll);

backToTopButton.addEventListener("click", scrollToTop);

menuToggle.addEventListener("click", toggleMobileMenu);

navLinks.forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
});

typewriterElement.textContent = "";
typeText();
handleScroll();