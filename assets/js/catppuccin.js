const latte = document.getElementById("latte");
const frappe = document.getElementById("frappe");
const macchiato = document.getElementById("macchiato");
const mocha = document.getElementById("mocha");

// Latte theme
latte.addEventListener("click", function () {
    document.documentElement.setAttribute("data-theme", "latte");
    localStorage.setItem("theme", "latte");
    latte.style.fontWeight = "700"
    frappe.style.fontWeight = "300"
    macchiato.style.fontWeight = "300"
    mocha.style.fontWeight = "300"
});

// Frappe theme
frappe.addEventListener("click", function () {
    document.documentElement.setAttribute("data-theme", "frappe");
    localStorage.setItem("theme", "frappe");
    latte.style.fontWeight = "300"
    frappe.style.fontWeight = "700"
    macchiato.style.fontWeight = "300"
    mocha.style.fontWeight = "300"
});

// Macchiato theme
macchiato.addEventListener("click", function () {
    document.documentElement.setAttribute("data-theme", "macchiato");
    localStorage.setItem("theme", "macchiato");
    latte.style.fontWeight = "300"
    frappe.style.fontWeight = "300"
    macchiato.style.fontWeight = "700"
    mocha.style.fontWeight = "300"
});

// Mocha theme
mocha.addEventListener("click", function () {
    document.documentElement.setAttribute("data-theme", "mocha");
    localStorage.setItem("theme", "mocha");
    latte.style.fontWeight = "300"
    frappe.style.fontWeight = "300"
    macchiato.style.fontWeight = "300"
    mocha.style.fontWeight = "700"
});

// Load default theme
const saved = localStorage.getItem("theme");
if (saved) {
    // Has default theme
    if (saved !== "latte" && saved !== "frappe" && saved !== "macchiato" && saved !== "mocha") {
        // Corrupted default theme, set it to latte
        localStorage.setItem("theme", "latte");
        document.documentElement.setAttribute("data-theme", "latte");
        latte.style.fontWeight = "700"
    } else {
        // Set default theme
        document.documentElement.setAttribute("data-theme", saved);
        if (saved === "latte") {
            latte.style.fontWeight = "700"
        }
        if (saved === "frappe") {
            frappe.style.fontWeight = "700"
        }
        if (saved === "macchiato") {
            macchiato.style.fontWeight = "700"
        }
        if (saved === "mocha") {
            mocha.style.fontWeight = "700"
        }
    }
} else {
    // No default theme, set it to latte
    localStorage.setItem("theme", "latte");
    document.documentElement.setAttribute("data-theme", "latte");
    latte.style.fontWeight = "700"
}