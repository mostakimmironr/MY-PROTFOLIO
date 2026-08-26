/* =========================================================
   MOSTAKIM RAHMAN PORTFOLIO
   Main JavaScript
========================================================= */


/* =========================================================
   1. SELECT ELEMENTS
========================================================= */

const body = document.body;

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

const themeToggle = document.getElementById("themeToggle");

const typingText = document.getElementById("typing-text");

const backToTop = document.getElementById("backToTop");

const contactForm = document.getElementById("contactForm");

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("section[id]");

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");


/* =========================================================
   2. MOBILE MENU
========================================================= */

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("show");

        const icon = menuToggle.querySelector("i");

        if (navMenu.classList.contains("show")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });


    /* Close menu when clicking a link */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        });

    });

}


/* =========================================================
   3. DARK / LIGHT THEME
========================================================= */

const savedTheme = localStorage.getItem("portfolio-theme");


if (savedTheme === "light") {

    body.classList.add("light-theme");

}


function updateThemeIcon() {

    if (!themeToggle) return;

    const icon = themeToggle.querySelector("i");

    if (body.classList.contains("light-theme")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

}


updateThemeIcon();


if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        body.classList.toggle("light-theme");

        const isLight =
            body.classList.contains("light-theme");

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon();

    });

}


/* =========================================================
   4. TYPING EFFECT
========================================================= */

const typingWords = [
    "Web Developer",
    "Frontend Developer",
    "UI Developer",
    "JavaScript Developer",
    "Freelancer"
];

let wordIndex = 0;
let characterIndex = 0;

let isDeleting = false;


function typeEffect() {

    if (!typingText) return;


    const currentWord =
        typingWords[wordIndex];


    if (!isDeleting) {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (characterIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= typingWords.length) {

                wordIndex = 0;

            }

        }

    }


    const typingSpeed =
        isDeleting ? 55 : 95;


    setTimeout(
        typeEffect,
        typingSpeed
    );

}


typeEffect();


/* =========================================================
   5. PROJECT FILTER
========================================================= */

if (filterButtons.length && projectCards.length) {

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            /* Remove active */

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            /* Add active */

            button.classList.add("active");


            const filter =
                button.getAttribute("data-filter");


            projectCards.forEach(card => {

                const category =
                    card.getAttribute("data-category");


                if (
                    filter === "all" ||
                    category === filter
                ) {

                    card.style.display = "";

                    requestAnimationFrame(() => {

                        card.style.opacity = "1";
                        card.style.transform =
                            "translateY(0)";

                    });

                } else {

                    card.style.opacity = "0";
                    card.style.transform =
                        "translateY(15px)";

                    setTimeout(() => {

                        card.style.display = "none";

                    }, 250);

                }

            });

        });

    });

}


/* =========================================================
   6. BACK TO TOP
========================================================= */

window.addEventListener(
    "scroll",
    () => {

        if (!backToTop) return;


        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    },
    {
        passive: true
    }
);


if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================================
   7. ACTIVE NAVIGATION LINK
========================================================= */

function updateActiveNav() {

    let currentSection = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        const scrollPosition =
            window.scrollY;


        if (
            scrollPosition >= sectionTop &&
            scrollPosition <
                sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");


        const href =
            link.getAttribute("href");


        if (href === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav,
    {
        passive: true
    }
);


updateActiveNav();


/* =========================================================
   8. SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-container, " +
    ".skill-card, " +
    ".service-card, " +
    ".project-card, " +
    ".contact-container"
);


revealElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   9. CONTACT FORM
========================================================= */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const button =
                contactForm.querySelector(
                    "button[type='submit']"
                );


            if (!button) return;


            const originalHTML =
                button.innerHTML;


            button.disabled = true;

            button.innerHTML =
                `<i class="fa-solid fa-spinner fa-spin"></i>
                 Sending...`;


            /*
                Demo behavior only.

                Later we can connect this form
                with EmailJS, Formspree or your
                own backend.
            */

            setTimeout(() => {

                button.innerHTML =
                    `<i class="fa-solid fa-check"></i>
                     Message Sent!`;


                button.style.background =
                    "linear-gradient(135deg, #00ff9d, #00d9ff)";


                contactForm.reset();


                setTimeout(() => {

                    button.innerHTML =
                        originalHTML;

                    button.disabled = false;

                    button.style.background = "";

                }, 2500);


            }, 1200);

        }
    );

}


/* =========================================================
   10. LOGO → HOME
========================================================= */

const logo =
    document.querySelector(".logo");


if (logo) {

    logo.addEventListener("click", event => {

        /*
            Home-এ smooth scroll করবে।
        */

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        /*
            Mobile menu open থাকলে বন্ধ করবে।
        */

        if (navMenu) {

            navMenu.classList.remove("show");

        }

        if (menuToggle) {

            const icon =
                menuToggle.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}


/* =========================================================
   11. IMAGE LOAD OPTIMIZATION
========================================================= */

const images =
    document.querySelectorAll("img");


images.forEach(image => {

    if (!image.hasAttribute("loading")) {

        image.setAttribute(
            "loading",
            "lazy"
        );

    }

});


/*
    Hero profile image should load immediately.
*/

const heroProfile =
    document.querySelector(".hero .profile-image");


if (heroProfile) {

    heroProfile.setAttribute(
        "loading",
        "eager"
    );

}


/* =========================================================
   12. PREVENT EMPTY LINKS FROM JUMPING
========================================================= */

const emptyLinks =
    document.querySelectorAll(
        'a[href="#"]'
    );


emptyLinks.forEach(link => {

    link.addEventListener(
        "click",
        event => {

            event.preventDefault();

        }
    );

});


/* =========================================================
   13. YEAR AUTO UPDATE
========================================================= */

const footerText =
    document.querySelector(".footer-container p");


if (footerText) {

    const currentYear =
        new Date().getFullYear();


    footerText.innerHTML =
        `© ${currentYear} Mostakim Rahman. All Rights Reserved.`;

}


/* =========================================================
   14. PERFORMANCE FRIENDLY SCROLL HANDLING
========================================================= */

let scrollTicking = false;


window.addEventListener(
    "scroll",
    () => {

        if (!scrollTicking) {

            window.requestAnimationFrame(() => {

                updateActiveNav();

                scrollTicking = false;

            });

            scrollTicking = true;

        }

    },
    {
        passive: true
    }
);


/* =========================================================
   15. CONSOLE MESSAGE
========================================================= */

console.log(
    "%cMostakim Rahman Portfolio",
    "color:#00f5ff;font-size:20px;font-weight:bold;"
);

console.log(
    "%cBuilt with HTML, CSS & JavaScript",
    "color:#ff2bd6;font-size:13px;"
);
/* =========================================================
   16. ANIMATED COUNTERS
========================================================= */

const counters =
    document.querySelectorAll(".counter");

let countersStarted = false;


function startCounters() {

    if (countersStarted) return;

    countersStarted = true;


    counters.forEach(counter => {

        const target =
            Number(counter.dataset.target);

        let current = 0;

        const increment =
            Math.max(1, Math.ceil(target / 70));


        function updateCounter() {

            current += increment;


            if (current >= target) {

                counter.textContent = target;

                return;

            }


            counter.textContent = current;

            requestAnimationFrame(
                updateCounter
            );

        }


        updateCounter();

    });

}


const statsSection =
    document.querySelector(".stats");


if (statsSection) {

    const statsObserver =
        new IntersectionObserver(
            entries => {

                if (entries[0].isIntersecting) {

                    startCounters();

                    statsObserver.disconnect();

                }

            },
            {
                threshold: 0.3
            }
        );


    statsObserver.observe(statsSection);

}


/* =========================================================
   17. PROJECT DETAILS MODAL
========================================================= */

const detailsButtons =
    document.querySelectorAll(
        ".project-details-btn"
    );

const projectModal =
    document.getElementById("projectModal");

const modalOverlay =
    document.getElementById("modalOverlay");

const modalClose =
    document.getElementById("modalClose");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalTech =
    document.getElementById("modalTech");

const modalTechList =
    document.getElementById("modalTechList");


function openProjectModal(button) {

    if (!projectModal) return;


    const title =
        button.dataset.title || "Project";

    const description =
        button.dataset.description ||
        "Project description.";

    const tech =
        button.dataset.tech || "";

    const image =
        button.dataset.image || "";


    modalTitle.textContent =
        title;

    modalDescription.textContent =
        description;

    modalTech.textContent =
        "Project Details";


    if (image) {

        modalImage.src = image;

    }


    modalTechList.innerHTML = "";


    tech.split(",").forEach(item => {

        const technology =
            item.trim();


        if (!technology) return;


        const span =
            document.createElement("span");

        span.textContent =
            technology;

        modalTechList.appendChild(
            span
        );

    });


    projectModal.classList.add("show");

    body.style.overflow = "hidden";

}


function closeProjectModal() {

    if (!projectModal) return;


    projectModal.classList.remove("show");

    body.style.overflow = "";

}


detailsButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            openProjectModal(button);

        }
    );

});


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeProjectModal
    );

}


if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        closeProjectModal
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            projectModal &&
            projectModal.classList.contains("show")
        ) {

            closeProjectModal();

        }

    }
);


/* =========================================================
   18. COPY EMAIL
========================================================= */

const emailLinks =
    document.querySelectorAll(
        '.contact-item a[href^="mailto:"]'
    );


emailLinks.forEach(link => {

    link.addEventListener(
        "click",
        async event => {

            const email =
                link
                    .getAttribute("href")
                    .replace("mailto:", "");


            if (
                navigator.clipboard &&
                window.isSecureContext
            ) {

                event.preventDefault();


                try {

                    await navigator.clipboard.writeText(
                        email
                    );


                    const original =
                        link.textContent;


                    link.textContent =
                        "Email Copied ✓";


                    link.style.color =
                        "#00ff9d";


                    setTimeout(() => {

                        link.textContent =
                            original;

                        link.style.color = "";

                    }, 1800);


                } catch (error) {

                    console.log(
                        "Copy failed:",
                        error
                    );

                }

            }

        }
    );

});