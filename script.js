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

document.addEventListener("DOMContentLoaded", function () {
    const intro = document.querySelector(".intro");

    if (intro) {
        setTimeout(function () {
            intro.classList.add("hide");
        }, 4750);
    }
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
const introVideo = document.querySelector(".intro video");

if (introVideo) {
    introVideo.addEventListener("ended", function () {
        intro.classList.add("hide");
    });
}