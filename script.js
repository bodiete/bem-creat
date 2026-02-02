// Initialisation du site premium
document.addEventListener('DOMContentLoaded', function() {
    // Préloader
    const preloader = document.querySelector('.preloader');
    const progressBar = document.querySelector('.progress-bar');
    
    // Simulation de chargement
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Animation de disparition du préloader
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                
                // Animation d'entrée du contenu
                document.body.classList.add('loaded');
            }, 500);
        }
        progressBar.style.width = `${progress}%`;
    }, 100);
    
    // Navigation premium
    const nav = document.querySelector('.premium-nav');
    const menuToggle = document.querySelector('.premium-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Effet de scroll sur la navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    // Menu mobile
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Animation des lignes du menu burger
        const lines = menuToggle.querySelectorAll('.menu-line');
        lines.forEach(line => line.classList.toggle('active'));
    });
    
    // Fermer le menu en cliquant sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
    
    // Animations des statistiques
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    };
    
    // Observer pour déclencher l'animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(number => observer.observe(number));
    
    // Système d'onglets premium
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Retirer la classe active de tous les boutons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            btn.classList.add('active');
            
            // Cacher tous les panneaux
            tabPanes.forEach(pane => pane.classList.remove('active'));
            // Afficher le panneau correspondant
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Filtrage portfolio premium
    const filterBtns = document.querySelectorAll('.filter-premium');
    const portfolioItems = document.querySelectorAll('.masonry-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            // Animation des éléments du portfolio
            portfolioItems.forEach(item => {
                item.style.opacity = '0.3';
                item.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
    
    // Initialisation du swiper pour les témoignages
    if (document.querySelector('.testimonialsSwiper')) {
        const testimonialSwiper = new Swiper('.testimonialsSwiper', {
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            speed: 1000,
        });
    }
    
    // Animation au scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.philosophy-card, .service-card, .masonry-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animated');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Initial call
    
    // Formulaire de contact premium
    const contactForm = document.getElementById('premiumContactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des données du formulaire
            const formData = new FormData(this);
            const formObject = Object.fromEntries(formData);
            
            // Simulation d'envoi réussi
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.querySelector('span').textContent;
            
            submitBtn.querySelector('span').textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Message de succès
                const successMessage = document.createElement('div');
                successMessage.className = 'form-success';
                successMessage.innerHTML = `
                    <div class="success-icon">
                        <i class="fas fa-check"></i>
                    </div>
                    <h4>Message envoyé avec succès</h4>
                    <p>Merci ${formObject.name}, nous vous répondrons dans les plus brefs délais.</p>
                `;
                
                contactForm.innerHTML = '';
                contactForm.appendChild(successMessage);
                
                // Réinitialisation après 5 secondes
                setTimeout(() => {
                    contactForm.innerHTML = '';
                    contactForm.innerHTML = `
                        <div class="form-success">
                            <div class="success-icon">
                                <i class="fas fa-check"></i>
                            </div>
                            <h4>Message envoyé avec succès</h4>
                            <p>Nous vous contacterons rapidement.</p>
                        </div>
                    `;
                    
                    setTimeout(() => {
                        location.reload();
                    }, 3000);
                }, 5000);
                
            }, 1500);
        });
    }
    
    // Effets de hover premium sur les cartes
    const cards = document.querySelectorAll('.philosophy-card, .service-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Animation d'apparition progressive
    const fadeInElements = document.querySelectorAll('.fade-in');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    fadeInElements.forEach(el => fadeInObserver.observe(el));
    
    // Effet de parallaxe léger
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-speed') || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
});

// Effets sonores subtils (optionnel)
document.addEventListener('DOMContentLoaded', () => {
    const interactiveElements = document.querySelectorAll('.btn, .nav-link, .filter-premium');
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', () => {
            // Pourrait être utilisé pour des effets sonores subtils
            // en production avec des fichiers audio appropriés
        });
    });
});