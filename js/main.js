/**
 * ==============================================
 * MAIN.JS - Técnico TV Landing
 * GSAP + Vanilla JS
 * ==============================================
 */

(function() {
    'use strict';

    // ============================================
    // 1. VERIFICACIÓN SOPORTE MODERNO
    // ============================================
    const supportsES6 = (function() {
        try {
            return new Function('() => {}') && new Function('class Foo {}') && Symbol;
        } catch(e) {
            return false;
        }
    })();

    if (!supportsES6) {
        const legacy = document.createElement('script');
        legacy.src = 'js/legacy.js';
        document.head.appendChild(legacy);
        return;
    }

    // ============================================
    // 2. PREFERENCIAS USUARIO
    // ============================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ============================================
    // 3. CURSOR GLOW CON DELAY
    // ============================================
    class CursorGlow {
        constructor() {
            this.cursor = document.getElementById('cursor-glow');
            this.mouseX = 0;
            this.mouseY = 0;
            this.cursorX = 0;
            this.cursorY = 0;
            this.isVisible = false;
            
            this.init();
        }

        init() {
            if (prefersReducedMotion || !this.cursor) return;

            document.addEventListener('mousemove', this.onMouseMove.bind(this), { passive: true });
            document.addEventListener('mouseenter', () => this.show());
            document.addEventListener('mouseleave', () => this.hide());

            this.animate();
        }

        onMouseMove(e) {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            
            if (!this.isVisible) this.show();
        }

        show() {
            this.isVisible = true;
            this.cursor.style.opacity = '1';
            this.cursor.style.visibility = 'visible';
        }

        hide() {
            this.isVisible = false;
            this.cursor.style.opacity = '0';
            this.cursor.style.visibility = 'hidden';
        }

        animate() {
            const ease = 0.08;
            this.cursorX += (this.mouseX - this.cursorX) * ease;
            this.cursorY += (this.mouseY - this.cursorY) * ease;

            this.cursor.style.left = `${this.cursorX}px`;
            this.cursor.style.top = `${this.cursorY}px`;

            requestAnimationFrame(this.animate.bind(this));
        }
    }

    // ============================================
    // 4. PARALLAX EFFECT
    // ============================================
    class ParallaxEffect {
        constructor() {
            this.layers = document.querySelectorAll('.parallax-layer');
            this.enabled = !prefersReducedMotion;
            
            if (this.enabled && this.layers.length > 0) {
                this.init();
            }
        }

        init() {
            gsap.registerPlugin(ScrollTrigger);

            this.layers.forEach(layer => {
                const speed = parseFloat(layer.dataset.speed) || 0.1;
                
                gsap.to(layer, {
                    y: () => -(window.innerHeight * speed),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hero',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            });
        }
    }

    // ============================================
    // 5. NAVEGACIÓN
    // ============================================
    class Navigation {
        constructor() {
            this.toggle = document.querySelector('.nav-toggle');
            this.menu = document.querySelector('.nav-menu');
            this.links = this.menu?.querySelectorAll('a');
            
            if (this.toggle && this.menu) {
                this.init();
            }
        }

        init() {
            this.toggle.addEventListener('click', () => this.toggleMenu());
            
            this.links?.forEach(link => {
                link.addEventListener('click', () => this.closeMenu());
            });

            document.addEventListener('click', (e) => {
                if (!this.menu.contains(e.target) && !this.toggle.contains(e.target)) {
                    this.closeMenu();
                }
            });

            this.initSmoothScroll();
        }

        toggleMenu() {
            const isOpen = this.toggle.getAttribute('aria-expanded') === 'true';
            this.toggle.setAttribute('aria-expanded', !isOpen);
            this.menu.classList.toggle('active');
            document.body.style.overflow = isOpen ? '' : 'hidden';
        }

        closeMenu() {
            this.toggle.setAttribute('aria-expanded', 'false');
            this.menu.classList.remove('active');
            document.body.style.overflow = '';
        }

        initSmoothScroll() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    const targetId = anchor.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const target = document.querySelector(targetId);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            });
        }
    }

    // ============================================
    // 6. ANIMACIONES ENTRADA GSAP
    // ============================================
    class EntryAnimations {
        constructor() {
            if (prefersReducedMotion) return;
            this.init();
        }

        init() {
            gsap.registerPlugin(ScrollTrigger);

            // Problemas
            gsap.utils.toArray('.problem-card').forEach((card, i) => {
                gsap.from(card, {
                    y: 50,
                    opacity: 0,
                    duration: 0.7,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    },
                    delay: i * 0.1
                });
            });

            // Pasos del proceso
            gsap.utils.toArray('.step').forEach((step, i) => {
                gsap.from(step, {
                    x: -30,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: step,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    },
                    delay: i * 0.15
                });
            });

            // Testimonios
            gsap.utils.toArray('.testimonial').forEach((testimonial, i) => {
                gsap.from(testimonial, {
                    y: 40,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: testimonial,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    },
                    delay: i * 0.1
                });
            });

            // Formulario
            const contactForm = document.querySelector('.contact-form');
            if (contactForm) {
                gsap.from(contactForm, {
                    y: 30,
                    opacity: 0,
                    duration: 0.7,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: contactForm,
                        start: 'top 80%'
                    }
                });
            }
        }
    }

    // ============================================
    // 7. HEADER SCROLL
    // ============================================
    class HeaderScroll {
        constructor() {
            this.header = document.querySelector('.site-header');
            this.lastScroll = 0;
            
            if (this.header) {
                this.init();
            }
        }

        init() {
            window.addEventListener('scroll', 
                this.throttle(this.onScroll.bind(this), 100),
                { passive: true }
            );
        }

        onScroll() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                this.header.classList.add('scrolled');
            } else {
                this.header.classList.remove('scrolled');
            }

            this.lastScroll = currentScroll;
        }

        throttle(func, limit) {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        }
    }

    // ============================================
    // 8. FORMULARIO CONTACTO
    // ============================================
    class ContactForm {
        constructor() {
            this.form = document.querySelector('.contact-form');
            
            if (this.form) {
                this.init();
            }
        }

        init() {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        async handleSubmit(e) {
            e.preventDefault();
            
            const btn = this.form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            await new Promise(resolve => setTimeout(resolve, 1500));

            btn.textContent = '¡Enviado!';
            btn.style.backgroundColor = 'oklch(70% 0.15 160)';
            
            setTimeout(() => {
                this.form.reset();
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.backgroundColor = '';
            }, 2000);
        }
    }

    // ============================================
    // 9. INICIALIZACIÓN
    // ============================================
    document.addEventListener('DOMContentLoaded', () => {
        new CursorGlow();
        new ParallaxEffect();
        new Navigation();
        new EntryAnimations();
        new HeaderScroll();
        new ContactForm();

        console.log('📺 Técnico TV loaded');
    });

})();