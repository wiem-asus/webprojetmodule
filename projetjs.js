// ==================== MENU MOBILE ====================
// Fonction pour ouvrir/fermer le menu sur mobile
function toggleMenu() {
    const header = document.getElementById('header');
    header.classList.toggle('active');
}

// Ferme le menu si on clique en dehors
document.addEventListener('click', function(event) {
    const header = document.getElementById('header');
    const menuToggle = document.querySelector('.menu-toggle');
    
    // Vérifie si le menu est ouvert ET si on clique en dehors
    if (header.classList.contains('active') && 
        !header.contains(event.target) && 
        !menuToggle.contains(event.target)) {
        header.classList.remove('active');
    }
});

// ==================== DÉFILEMENT FLUIDE ====================
// Ajoute un défilement fluide quand on clique sur les liens du menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Trouve la section cible
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            // Enlève la classe active de tous les liens
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
            });
            
            // Ajoute la classe active au lien cliqué
            this.classList.add('active');
            
            // Ferme le menu mobile
            const header = document.getElementById('header');
            header.classList.remove('active');
            
            // Fait défiler vers la section
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== ANIMATION DES BARRES DE COMPÉTENCES ====================
// Anime les barres de compétences quand elles deviennent visibles
function animateSkillBars() {
    const skills = document.querySelectorAll('.skill-progress');
    
    skills.forEach(skill => {
        // Récupère la largeur cible de la barre
        const targetWidth = skill.style.width;
        
        // Démarre à 0
        skill.style.width = '0';
        
        // Anime jusqu'à la largeur cible
        setTimeout(() => {
            skill.style.width = targetWidth;
        }, 100);
    });
}

// Observe quand la section compétences devient visible
const skillsSection = document.getElementById('skills');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
            observer.unobserve(entry.target); // Anime une seule fois
        }
    });
});

if (skillsSection) {
    observer.observe(skillsSection);
}

// ==================== FORMULAIRE DE CONTACT ====================
function handleSubmit(event) {
    event.preventDefault(); // Empêche le rechargement de la page
    
    const button = event.target.querySelector('.btn-submit');
    
    // Change le texte du bouton
    button.textContent = 'Envoi en cours...';
    button.disabled = true;
    
    // Simule l'envoi (2 secondes)
    setTimeout(() => {
        button.textContent = '✓ Envoyé!';
        button.style.background = '#28a745';
        
        // Affiche un message de succès
        alert('Message envoyé avec succès! Je vous répondrai bientôt.');
        
        // Réinitialise le formulaire
        event.target.reset();
        
        // Réinitialise le bouton après 3 secondes
        setTimeout(() => {
            button.textContent = 'Envoyer le message';
            button.style.background = '';
            button.disabled = false;
        }, 3000);
    }, 2000);
}

// ==================== EFFET DE TEXTE QUI S'ÉCRIT ====================
const typed = document.querySelector('.typed');
if (typed) {
    const text = typed.textContent;
    typed.textContent = ''; // Vide le texte
    
    let i = 0;
    
    // Fonction qui ajoute une lettre à la fois
    function typeWriter() {
        if (i < text.length) {
            typed.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80); // Attend 80ms avant la lettre suivante
        }
    }
    
    // Commence l'animation après 800ms
    setTimeout(typeWriter, 800);
}

// ==================== LIEN ACTIF SELON LE SCROLL ====================
// Met à jour le lien actif du menu selon la section visible
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.pageYOffset + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        // Vérifie si on est dans cette section
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Enlève la classe active de tous les liens
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
            });
            
            // Ajoute la classe active au lien correspondant
            const activeLink = document.querySelector(`nav a[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
});

// ==================== EFFET PARALLAXE HERO ====================
// Crée un effet de parallaxe sur la section hero
window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        // Applique l'effet seulement si le hero est visible
        if (scrolled < heroHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / heroHeight) * 0.5;
        }
    }
});