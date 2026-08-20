// ========================================
// NKULULEKO HLABISA
// DEVELOPER PORTFOLIO
// ========================================

document.addEventListener("DOMContentLoaded", () => {


    // ========================================
    // ELEMENTS
    // ========================================

    const navbar =
        document.querySelector(".navbar");

    const menuToggle =
        document.querySelector(".menu-toggle");

    const mobileNavigation =
        document.querySelector(".nav-links");

    const navLinks =
        document.querySelectorAll(".nav-links a");

    const sections =
        document.querySelectorAll("section[id]");


    // ========================================
    // SMOOTH SCROLLING
    // ========================================

    const navigationLinks =
        document.querySelectorAll(
            '.nav-links a, .nav-button, .hero-buttons a'
        );

    navigationLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                !targetId.startsWith("#")
            ) {
                return;
            }

            const targetSection =
                document.querySelector(targetId);

            if (!targetSection) {
                return;
            }

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // ========================================
    // MOBILE NAVIGATION
    // ========================================

    if (
        menuToggle &&
        mobileNavigation
    ) {

        menuToggle.addEventListener(
            "click",
            () => {

                menuToggle.classList.toggle(
                    "active"
                );

                mobileNavigation.classList.toggle(
                    "open"
                );

                const isOpen =
                    mobileNavigation.classList.contains(
                        "open"
                    );

                menuToggle.setAttribute(
                    "aria-label",
                    isOpen
                        ? "Close navigation menu"
                        : "Open navigation menu"
                );

            }
        );


        navLinks.forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    menuToggle.classList.remove(
                        "active"
                    );

                    mobileNavigation.classList.remove(
                        "open"
                    );

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );

                }
            );

        });

    }


    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================

    const updateNavbar = () => {

        if (!navbar) {
            return;
        }

        if (window.scrollY > 50) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    };

    window.addEventListener(
        "scroll",
        updateNavbar
    );

    updateNavbar();


    // ========================================
    // ACTIVE NAVIGATION
    // ========================================

    const updateActiveNavigation = () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    };

    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );

    updateActiveNavigation();


    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================

    const revealElements =
        document.querySelectorAll(
            `
            .section-heading,
            .about-grid,
            .skill-card,
            .project-card,
            .experience-item,
            .contact-container
            `
        );


    revealElements.forEach(element => {

        element.classList.add(
            "reveal"
        );

    });


    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );


        revealElements.forEach(element => {

            revealObserver.observe(
                element
            );

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add(
                "visible"
            );

        });

    }


    // ========================================
    // EXTERNAL LINK SECURITY
    // ========================================

    const externalLinks =
        document.querySelectorAll(
            'a[target="_blank"]'
        );

    externalLinks.forEach(link => {

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });


    // ========================================
    // CURRENT YEAR
    // ========================================

    const yearElements =
        document.querySelectorAll(
            ".current-year"
        );

    yearElements.forEach(element => {

        element.textContent =
            new Date().getFullYear();

    });


    // ========================================
    // CONSOLE MESSAGE
    // ========================================

    console.log(
        "Nkululeko Hlabisa Portfolio loaded successfully."
    );

});