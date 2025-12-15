const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section, footer");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const scrollY = window.pageYOffset;

        if (scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });


    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
        current = "footer";
    }

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});
