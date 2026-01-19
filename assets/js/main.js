/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav__link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
    });
}

// Close menu on link click (mobile)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

/*=============== HOME TYPED JS ===============*/
const typed = new Typed('.home__description', {
    strings: ['Web Developer', 'Designer', 'Freelancer'],
    typeSpeed: 100,
    backSpeed: 50,
    loop: true
});

/*=============== ADD SHADOW HEADER ===============*/
function scrollHeader() {
    const header = document.getElementById('header');
    if (window.scrollY >= 50) header.classList.add('scroll-header');
    else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/*=============== CONTACT EMAIL JS ===============*/

// Initialize EmailJS
emailjs.init("9_bIaks9mjcz-rWKK"); // Your public key

// Handle form submission
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent page refresh

    emailjs
        .sendForm("service_1l0aaqk", "template_kctkx37", this)
        .then(() => {
            alert("Message sent successfully!");
            contactForm.reset(); // Clear form after sending
        })
        .catch((err) => {
            alert("Failed to send message: " + err.text);
        });
});


/*=============== SHOW SCROLL UP BUTTON ===============*/
// Get the button
const scrollUpButton = document.getElementById('scroll-up');

// Show button when user scrolls down 100px
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        scrollUpButton.style.display = 'block';
    } else {
        scrollUpButton.style.display = 'none';
    }
});

// Smooth scroll to top when button is clicked
scrollUpButton.addEventListener('click', (e) => {
    e.preventDefault(); // prevent default anchor behavior
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58; // adjust for header height
        const sectionId = current.getAttribute('id');
        const link = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            link.classList.add('active-link');
        } else {
            link.classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    // reset: true // Uncomment to animate again on scroll
});

// Home
sr.reveal('.home__title, .home__description, .button');
sr.reveal('.home__img', { delay: 400 });

// About
sr.reveal('.about__skills .skill', { interval: 100 });

// Projects
sr.reveal('.project__card', { interval: 100 });

// Resume
sr.reveal('.resume__experience, .resume__education', { interval: 200 });

// Contact
sr.reveal('.contact__form', { interval: 100 });

// Footer
sr.reveal('.footer', { interval: 100 });
