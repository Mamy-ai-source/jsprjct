

const root = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");

function changerTheme(theme) {
    root.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)
}

toggleBtn.addEventListener("click", () => {
    const themeActuel   = root.getAttribute("data-theme");
    const themeProchain = themeActuel === "light" ? "dark" : "light";
    changerTheme(themeProchain);
});