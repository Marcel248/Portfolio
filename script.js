// Menu mobile
const mobileMenu = document.getElementById('mobile_menu');
const sidebar = document.getElementById('sidebar');

mobileMenu.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    mobileMenu.setAttribute('aria-label', 
        sidebar.classList.contains('active') ? 'Close menu' : 'Open menu'
    );
});

// Fermer le menu au clic sur un lien
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        sidebar.classList.remove('active');
        mobileMenu.setAttribute('aria-label', 'Open menu');
    });
});

// Scroll fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Surlignage du menu actif au scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY || document.documentElement.scrollTop;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollPos >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Fonction d'envoi WhatsApp
function envoyerWhatsApp() {
    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const numero = "22948079958"; // Ton numéro

    if (nom.trim() !== "" && message.trim() !== "") {
        const texte = "Bonjour, je m'appelle " + nom + " mon adress email est " + email + ". " + message;
        const url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(texte);
        window.open(url, "_blank");
    } else {
        alert("Veuillez remplir les champs obligatoires.");
    }
}

// Animations au scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service_card, .about_content, .contact_form');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});