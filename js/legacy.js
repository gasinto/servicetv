/**
 * ==============================================
 * LEGACY.JS - Soporte navegadores viejos
 * TV Service
 * ==============================================
 */

(function() {
    'use strict';

    // ============================================
    // 1. DETECCIÓN DE SOPORTE
    // ============================================
    var supports = {
        modernCSS: false,
        es6: false
    };

    try {
        var div = document.createElement('div');
        div.style.display = 'grid';
        div.style.gridTemplateColumns = 'subgrid';
        supports.modernCSS = !!div.style.gridTemplateColumns;
    } catch(e) {
        supports.modernCSS = false;
    }

    try {
        new Function('() => {}');
        supports.es6 = true;
    } catch(e) {
        supports.es6 = false;
    }

    if (supports.es6 && supports.modernCSS) {
        return;
    }

    // ============================================
    // 2. CURSOR GLOW SIMPLIFICADO
    // ============================================
    (function initCursorGlow() {
        var cursor = document.getElementById('cursor-glow');
        if (!cursor) return;

        var mouseX = 0, mouseY = 0;
        
        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        }, { passive: true });

        cursor.style.opacity = '0.7';
    })();

    // ============================================
    // 3. NAVEGACIÓN LEGACY
    // ============================================
    (function initNavigation() {
        var toggle = document.querySelector('.nav-toggle');
        var menu = document.querySelector('.nav-menu');
        
        if (!toggle || !menu) return;

        toggle.addEventListener('click', function() {
            var isOpen = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !isOpen);
            
            if (!isOpen) {
                menu.classList.add('active');
            } else {
                menu.classList.remove('active');
            }
        });

        var links = menu.querySelectorAll('a');
        Array.prototype.forEach.call(links, function(link) {
            link.addEventListener('click', function(e) {
                var href = link.getAttribute('href');
                if (href && href.charAt(0) === '#') {
                    var target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        var top = target.getBoundingClientRect().top + window.pageYOffset;
                        window.scrollTo(0, top);
                    }
                }
            });
        });
    })();

    // ============================================
    // 4. HEADER SCROLL EFFECT
    // ============================================
    (function initHeaderScroll() {
        var header = document.querySelector('.site-header');
        if (!header) return;

        var lastScroll = 0;
        var ticking = false;

        function onScroll() {
            var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScroll = scrollTop;
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(onScroll);
                ticking = true;
            }
        }, { passive: true });
    })();

    // ============================================
    // 5. ANIMACIONES INTERSECTION OBSERVER
    // ============================================
    (function initAnimations() {
        var supportsIntersectionObserver = 'IntersectionObserver' in window;
        
        if (!supportsIntersectionObserver) {
            var hidden = document.querySelectorAll('.problem-card, .step, .testimonial');
            Array.prototype.forEach.call(hidden, function(el) {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
            return;
        }

        var observer = new IntersectionObserver(function(entries) {
            Array.prototype.forEach.call(entries, function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        var animated = document.querySelectorAll('.problem-card, .step, .testimonial');
        Array.prototype.forEach.call(animated, function(el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        var style = document.createElement('style');
        style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
        document.head.appendChild(style);
    })();

    // ============================================
    // 6. FORMULARIO LEGACY
    // ============================================
    (function initForm() {
        var form = document.querySelector('.contact-form');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var btn = form.querySelector('button[type="submit"]');
            if (!btn) return;

            var originalText = btn.textContent;
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            setTimeout(function() {
                btn.textContent = '¡Enviado!';
                form.reset();
                
                setTimeout(function() {
                    btn.textContent = originalText;
                    btn.disabled = false;
                }, 2000);
            }, 1500);
        });
    })();

    // ============================================
    // 7. IMÁGENES LAZY FALLBACK
    // ============================================
    (function initImageFallback() {
        var images = document.querySelectorAll('img[loading="lazy"]');
        
        Array.prototype.forEach.call(images, function(img) {
            if (!('loading' in document.createElement('img'))) {
                img.removeAttribute('loading');
            }
        });
    })();

    // ============================================
    // 8. PARALLAX FALLBACK
    // ============================================
    (function initParallaxFallback() {
        var layers = document.querySelectorAll('.parallax-layer');
        
        if (typeof gsap === 'undefined') {
            Array.prototype.forEach.call(layers, function(layer) {
                layer.style.transform = 'none';
            });
        }
    })();

    console.log('📺 Legacy TV loaded');

})();