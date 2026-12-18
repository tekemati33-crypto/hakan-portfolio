
// ============================================
// TEKE PORTFOLIO - COMPLETE JAVASCRIPT
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. DARK MODE
    // ==========================================

    const nav = document.querySelector("nav");
    const navList = document.querySelector("nav ul");

    let themeBtn = document.getElementById("themeBtn");

    if (navList && !themeBtn) {
        const themeItem = document.createElement("li");

        themeBtn = document.createElement("button");
        themeBtn.id = "themeBtn";
        themeBtn.type = "button";
        themeBtn.textContent = "🌙";
        themeBtn.setAttribute("aria-label", "Toggle dark mode");

        themeItem.appendChild(themeBtn);
        navList.appendChild(themeItem);
    }

    function applyTheme(isDark) {
        document.body.classList.toggle("dark", isDark);

        if (themeBtn) {
            themeBtn.textContent = isDark ? "☀️" : "🌙";
        }
    }

    let savedTheme = false;

    try {
        savedTheme = localStorage.getItem("theme") === "dark";
    } catch (error) {
        console.log("Theme storage unavailable.");
    }

    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {

            const isDark =
                !document.body.classList.contains("dark");

            applyTheme(isDark);

            try {
                localStorage.setItem(
                    "theme",
                    isDark ? "dark" : "light"
                );
            } catch (error) {
                console.log(error);
            }
        });
    }


    // ==========================================
    // 2. ACTIVE NAVIGATION
    // ==========================================

    const navLinks = document.querySelectorAll("nav ul li a");

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    function updateNavigation() {

        const navHeight = nav ? nav.offsetHeight : 0;

        const scrollPosition =
            window.scrollY + navHeight + 80;

        let currentSection = "";

        sections.forEach(function (section) {

            if (scrollPosition >= section.offsetTop) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );

        });
    }


    // ==========================================
    // 3. SMOOTH SCROLL
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId =
                    link.getAttribute("href").substring(1);

                const target =
                    document.getElementById(targetId);

                if (!target) return;

                event.preventDefault();

                const navHeight = nav ? nav.offsetHeight : 0;

                const position =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    navHeight;

                window.scrollTo({
                    top: position,
                    behavior: "smooth"
                });

            });
        }
    );


    // ==========================================
    // 4. BACK TO TOP BUTTON
    // ==========================================

    let topBtn = document.getElementById("topBtn");

    if (!topBtn) {

        topBtn = document.createElement("button");

        topBtn.id = "topBtn";
        topBtn.type = "button";
        topBtn.textContent = "↑";

        topBtn.setAttribute(
            "aria-label",
            "Back to top"
        );

        document.body.appendChild(topBtn);
    }

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ==========================================
    // 5. SCROLL EVENTS
    // ==========================================

    function handleScroll() {

        topBtn.classList.toggle(
            "show",
            window.scrollY > 300
        );

        updateNavigation();

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();


    // ==========================================
    // 6. SCROLL REVEAL ANIMATION
    // ==========================================

    const revealItems = document.querySelectorAll(
        ".section h2, .section-text, .skill-card, .project-card, .contact-box"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        revealItems.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealItems.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // ==========================================
    // 7. HERO TYPING EFFECT
    // ==========================================

    const heroTitle = document.querySelector(
        ".hero .left h1"
    );

    if (heroTitle) {

        const originalText = heroTitle.textContent.trim();

        heroTitle.textContent = "";

        let index = 0;

        function typeEffect() {

            if (index < originalText.length) {

                heroTitle.textContent +=
                    originalText.charAt(index);

                index++;

                setTimeout(typeEffect, 70);

            }

        }

        typeEffect();

    }


    // ==========================================
    // 8. AUTOMATIC FOOTER YEAR
    // ==========================================

    const footerText = document.querySelector("footer p");

    if (footerText) {

        footerText.innerHTML = footerText.innerHTML.replace(
            /\b\d{4}\b/,
            new Date().getFullYear()
        );

    }


    // ==========================================
    // 9. CONTACT FORM - MYSQL CONNECTION
    // ==========================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const subject = document.getElementById("subject");
            const message = document.getElementById("message");

            const formStatus =
                document.getElementById("formStatus");

            const sendButton =
                contactForm.querySelector('button[type="submit"]');

            if (!name || !email || !subject || !message) {

                console.error("Contact form fields are missing.");

                if (formStatus) {
                    formStatus.textContent =
                        "Contact form fields are missing.";
                }

                return;
            }

            const formData = {

                name: name.value.trim(),

                email: email.value.trim(),

                subject: subject.value.trim(),

                message: message.value.trim()

            };

            // Validate fields

            if (
                !formData.name ||
                !formData.email ||
                !formData.subject ||
                !formData.message
            ) {

                if (formStatus) {
                    formStatus.style.color = "red";
                    formStatus.textContent =
                        "Please complete all fields.";
                }

                return;
            }

            // Validate email

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(formData.email)) {

                if (formStatus) {
                    formStatus.style.color = "red";
                    formStatus.textContent =
                        "Please enter a valid email address.";
                }

                return;
            }

            // Start sending

            if (sendButton) {
                sendButton.disabled = true;
                sendButton.textContent = "Sending...";
            }

            if (formStatus) {
                formStatus.textContent = "";
            }

            try {

                const response = await fetch("/api/contact", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(formData)

                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Message could not be saved."
                    );
                }

                // Successful submission

                if (formStatus) {
                    formStatus.style.color = "green";
                    formStatus.textContent = result.message;
                }

                contactForm.reset();

                console.log("Message successfully saved to MySQL.");

            } catch (error) {

                console.error("Contact form error:", error);

                if (formStatus) {
                    formStatus.style.color = "red";
                    formStatus.textContent =
                        error.message || "Unable to send message.";
                }

            } finally {

                if (sendButton) {
                    sendButton.disabled = false;
                    sendButton.textContent = "Send Message →";
                }

            }

        });

    }

    // ==========================================
    // END OF TEKE PORTFOLIO JAVASCRIPT
    // ==========================================

});
