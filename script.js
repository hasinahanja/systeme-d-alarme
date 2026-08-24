/* =========================
   SMARTGUARD
   MAIN JAVASCRIPT
========================= */


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


/* Fermer menu après clic */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================
   HEADER SCROLL
========================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(3, 6, 17, .95)";
        header.style.boxShadow = "0 10px 40px rgba(0,0,0,.25)";

    } else {

        header.style.background = "rgba(5, 8, 22, .72)";
        header.style.boxShadow = "none";

    }

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".objective-card, .process-card, .material-card, .member, .gallery-item, .about-grid, .contact-box"
);

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity .7s ease, transform .7s ease";

});


const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(element => {
    observer.observe(element);
});


/* =========================
   BACK TO TOP
========================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topBtn.style.display = "grid";
    } else {
        topBtn.style.display = "none";
    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   GALLERY LIGHTBOX
========================= */

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.inset = "0";
        overlay.style.background = "rgba(0,0,0,.92)";
        overlay.style.display = "grid";
        overlay.style.placeItems = "center";
        overlay.style.padding = "30px";
        overlay.style.zIndex = "2000";
        overlay.style.cursor = "zoom-out";

        const img = document.createElement("img");

        img.src = image.src;

        img.style.maxWidth = "900px";
        img.style.maxHeight = "90vh";
        img.style.objectFit = "contain";
        img.style.borderRadius = "15px";
        img.style.boxShadow = "0 30px 80px rgba(0,0,0,.6)";

        overlay.appendChild(img);

        document.body.appendChild(overlay);


        overlay.addEventListener("click", () => {
            overlay.remove();
        });

    });

});


/* =========================
   CONSOLE
========================= */

console.log(
    "%c SMARTGUARD ",
    "background:#22c55e;color:#020617;font-weight:bold;padding:8px;"
);

console.log(
    "Système d'Alarme & Anti-Intrusion — ESIIA / ISPM"
);