const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelector(".cta").addEventListener("click", () => {
    alert("Gracias por suscribirte a Blossom Web Page");
});


// ================= IMPLEMENTACIÓN: EVENTO SCROLL =================
window.addEventListener("scroll", function () {
    const header = document.getElementById("header");

    if (window.scrollY > 100) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// ================= IMPLEMENTACIÓN: MOSTRAR / OCULTAR =================
function toggleBoletos() {
    const info = document.getElementById("infoBoletos");
    info.classList.toggle("show");
}


// ================= IMPLEMENTACIÓN: EVENTOS DEL MOUSE =================
const cta = document.querySelector(".cta");

cta.addEventListener("mouseover", () => {
    cta.style.transform = "scale(1.1)";
});

cta.addEventListener("mouseout", () => {
    cta.style.transform = "scale(1)";
});


// ================= IMPLEMENTACIÓN: CARRUSEL =================
let index = 0;
const imagenes = document.querySelectorAll(".carrusel img");

function mostrarImagen(i) {
    imagenes.forEach(img => img.classList.remove("activo"));
    imagenes[i].classList.add("activo");
}

function siguiente() {
    index = (index + 1) % imagenes.length;
    mostrarImagen(index);
}

function anterior() {
    index = (index - 1 + imagenes.length) % imagenes.length;
    mostrarImagen(index);
}