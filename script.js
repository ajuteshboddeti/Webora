const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", function () {

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        hamburger.textContent = "✕";
    } else {
        hamburger.textContent = "☰";
    }

});

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("active");
        hamburger.textContent = "☰";

    });

});

const startProjectButton = document.querySelector(".btn1");
const exploreWorkButton = document.querySelector(".btn2");

if (startProjectButton) {

    startProjectButton.addEventListener("click", function () {

        document.querySelector("#Contact").scrollIntoView({
            behavior: "smooth"
        });

    });

}

if (exploreWorkButton) {

    exploreWorkButton.addEventListener("click", function () {

        document.querySelector("#OurWork").scrollIntoView({
            behavior: "smooth"
        });

    });

}

const revealElements = document.querySelectorAll(
    ".s-card, .p-step, .project-card, .pricing-card, .founder-card"
);

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {

    observer.observe(element);

});

const intro = document.querySelector(".intro");
const desktopVideo = document.querySelector(".intro-desktop");
const mobileVideo = document.querySelector(".intro-mobile");

const activeVideo = window.innerWidth <= 768
    ? mobileVideo
    : desktopVideo;

if (activeVideo) {

    activeVideo.addEventListener("ended", function () {

        intro.classList.add("hide");

        const heroLines = document.querySelectorAll("#Hero h1 span");

        heroLines.forEach(function (line) {
            line.classList.add("animate");
        });

        const heroLogo = document.querySelector(".herologo");

        if (heroLogo) {
            heroLogo.classList.add("animate");
        }

    });

}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});
