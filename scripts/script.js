const menuButton = document.getElementById("menuButton");
const siteMenu = document.getElementById("siteMenu");

function setMenuOpen(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Menu sluiten" : "Menu openen"
    );
    siteMenu.setAttribute("aria-hidden", String(!isOpen));
    siteMenu.classList.toggle("is-open", isOpen);
}

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
});

siteMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (event) => {
    const clickedOutside =
        !menuButton.contains(event.target) && !siteMenu.contains(event.target);

    if (clickedOutside) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.focus();
    }
});
