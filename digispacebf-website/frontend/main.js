// Menu de navigation
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');

// Ouvre ou ferme le menu (mobile)
navToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Ferme le menu quand on clique sur un lien (mobile)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
});

// Effet au défilement sur la navbar
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (navbar) {
        navbar.style.background = scrolled > 100 ? 'rgba(255, 255, 255, 0.95)' : '#fff';
        navbar.style.backdropFilter = scrolled > 100 ? 'blur(10px)' : 'none';
        navbar.style.boxShadow = scrolled > 100 ? '0 4px 20px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Hero Carousel
const heroSlides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.querySelector('.hero-prev');
const nextBtn = document.querySelector('.hero-next');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    // Masquer toutes les slides
    heroSlides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Afficher la slide courante
    currentSlide = index;
    heroSlides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

function nextSlide() {
    let next = currentSlide + 1;
    if (next >= heroSlides.length) next = 0;
    showSlide(next);
}

function prevSlide() {
    let prev = currentSlide - 1;
    if (prev < 0) prev = heroSlides.length - 1;
    showSlide(prev);
}

// Événements pour les contrôles du carousel
nextBtn?.addEventListener('click', () => {
    nextSlide();
    resetInterval();
});

prevBtn?.addEventListener('click', () => {
    prevSlide();
    resetInterval();
});

// Événements pour les indicateurs
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        showSlide(index);
        resetInterval();
    });
});

// Auto-advance avec reset
function startInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

// Démarrer l'auto-advance
if (heroSlides.length > 0) {
    startInterval();
}

// Filtre des produits
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Active le bouton cliqué
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.dataset.filter;

        // Affiche uniquement les produits correspondants
        productCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Navigation fluide vers les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Fermer le menu mobile si ouvert
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        }
    });
});

// Animation à l'apparition des éléments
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

// Préparer les éléments à animer
document.querySelectorAll('.service-card, .product-card, .service-item, .benefit-item, .sector-card, .solution-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Navigation des services
const serviceNavItems = document.querySelectorAll('.service-nav-item');
const serviceSections = document.querySelectorAll('.service-detail-card');

serviceNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Active l'élément de navigation
        serviceNavItems.forEach(navItem => navItem.classList.remove('active'));
        item.classList.add('active');
        
        // Faire défiler jusqu'à la section correspondante
        const targetId = item.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Gestion des boutons de produits
document.querySelectorAll('.product-btn').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('h3').textContent;
        
        // Simulation d'action - à adapter selon les besoins
        if (this.classList.contains('primary')) {
            // Action principale (commande, devis, etc.)
            console.log(`Action principale pour: ${productName}`);
            // Redirection vers le formulaire de contact avec pré-remplissage
            window.location.href = '/contact';
        } else {
            // Action secondaire (détails, spécifications, etc.)
            console.log(`Action secondaire pour: ${productName}`);
            // Afficher les détails ou ouvrir une modal
            alert(`Plus d'informations sur: ${productName}`);
        }
    });
});

// Gestion des formulaires de contact additionnels
document.querySelectorAll('.method-btn').forEach(button => {
    button.addEventListener('click', function() {
        const method = this.closest('.method-card').querySelector('h3').textContent;
        
        switch(method) {
            case 'Rendez-vous en ligne':
                // Ouvrir un calendrier de rendez-vous
                window.open('https://calendly.com/digispace', '_blank');
                break;
            case 'Chat en direct':
                // Ouvrir le chat (à implémenter)
                alert('Fonctionnalité chat en direct à venir');
                break;
            case 'Demande de devis rapide':
                // Rediriger vers le formulaire de contact
                window.location.href = '/contact?sujet=devis';
                break;
        }
    });
});

// Gestion des cartes de catégories SpaceYaar
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function(e) {
        e.preventDefault();
        const category = this.querySelector('h3').textContent;
        
        // Faire défiler jusqu'à la section correspondante
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Année automatique dans le pied de page
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2025', currentYear);
}

// Gestion du chargement des images (placeholder pour future implémentation)
document.addEventListener('DOMContentLoaded', function() {
    // Préchargement des images ou autres initialisations
    console.log('Site Digital Space chargé avec succès!');
    
    // Ajouter une classe loaded au body pour les animations CSS
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Gestion du viewport pour mobile
function handleViewport() {
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport && window.innerWidth <= 768) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
}

window.addEventListener('resize', handleViewport);
handleViewport();

// Service Worker pour le cache (optionnel - pour PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}