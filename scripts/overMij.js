
// MENU ELEMENTEN

const menuToggle = document.getElementById("menuToggle");
const menuOverlay = document.getElementById("menuOverlay");
const closeMenu = document.getElementById("closeMenu");

const menuLinks = document.querySelectorAll(".menu-links a");

// MENU OPENEN

menuToggle.addEventListener("click", function () {
    menuOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
});

// MENU SLUITEN

function hideMenu() {
    menuOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

closeMenu.addEventListener("click", hideMenu);

// Menu sluiten na klikken op een link

menuLinks.forEach(function (link) {
    link.addEventListener("click", hideMenu);
});

// MENU SLUITEN MET ESCAPE

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hideMenu();
    }
});

// DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

// Eerder gekozen thema ophalen
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☀";
} else {
    themeToggle.textContent = "◐";
}

// Thema veranderen

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const isLightMode =
        document.body.classList.contains("light-mode");

    if (isLightMode) {
        themeToggle.textContent = "☀";
        localStorage.setItem("portfolioTheme", "light");
    } else {
        themeToggle.textContent = "◐";
        localStorage.setItem("portfolioTheme", "dark");
    }

});

