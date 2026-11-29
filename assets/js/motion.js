/* ==========================================================================
   Raja Surya Sinaga — Personal Portfolio
   GSAP 3.15.1 + ScrollTrigger + Flip + Lenis 1.3.28 Animation Engine
   (assets/js/motion.js)
   ========================================================================== */

(function () {
    'use strict';

    var isMobile = (window.innerWidth < 768);
    var lenis = null;

    function initMotion() {
        // 1. Initialize Lenis Smooth Inertia Scroll (Desktop & Laptop)
        if (!isMobile && typeof Lenis !== 'undefined') {
            try {
                lenis = new Lenis({
                    lerp: 0.1,
                    smoothWheel: true,
                    wheelMultiplier: 1.0,
                    autoResize: true
                });
            } catch (e) {
                console.warn('[Motion] Lenis init skipped:', e);
            }
        }

        // 2. Register GSAP Plugins
        if (typeof gsap === 'undefined') {
            console.warn('[Motion] GSAP not loaded.');
            return;
        }

        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }
        if (typeof Flip !== 'undefined') {
            gsap.registerPlugin(Flip);
        }

        // 3. Integrate Lenis with GSAP Ticker & ScrollTrigger
        if (lenis && typeof ScrollTrigger !== 'undefined') {
            lenis.on('scroll', ScrollTrigger.update);

            gsap.ticker.add(function (time) {
                lenis.raf(time * 1000);
            });

            gsap.ticker.lagSmoothing(0);
        }

        // ==========================================================================
        // A. Top Viewport Reading Progress Bar (Continuous Scroll Scrub)
        // ==========================================================================
        var progressBar = document.getElementById('scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.id = 'scroll-progress';
            document.body.appendChild(progressBar);
        }
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.to(progressBar, {
                scrollTrigger: {
                    trigger: document.body,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.2
                },
                width: '100%',
                ease: 'none'
            });
        }

        // ==========================================================================
        // B. Hero Entrance Orchestration
        // ==========================================================================
        var heroBadge = document.querySelector('#home .hero-badge');
        var heroTitle = document.querySelector('#home .hero-title');
        var heroSubtitle = document.querySelector('#home .hero-subtitle');
        var heroDesc = document.querySelector('#home .hero-desc');
        var heroCta = document.querySelector('#home .hero-cta');
        var heroStats = document.querySelectorAll('#home .hero-stat-card');
        var heroPhoto = document.querySelector('#home #profile-frame');

        var heroTl = gsap.timeline({ defaults: { ease: 'power2.out' }, delay: 0.1 });

        if (heroBadge) heroTl.from(heroBadge, { y: 16, duration: 0.6 }, 0);
        if (heroTitle) heroTl.from(heroTitle, { y: 24, duration: 0.8 }, 0.1);
        if (heroSubtitle) heroTl.from(heroSubtitle, { y: 16, duration: 0.7 }, 0.2);
        if (heroDesc) heroTl.from(heroDesc, { y: 16, duration: 0.7 }, 0.3);
        if (heroCta) heroTl.from(heroCta, { y: 16, duration: 0.6 }, 0.4);
        if (heroStats && heroStats.length) {
            heroTl.from(heroStats, { y: 20, stagger: 0.08, duration: 0.6 }, 0.5);
        }
        if (heroPhoto) {
            heroTl.from(heroPhoto, { scale: 0.95, duration: 0.8, ease: 'back.out(1.2)' }, 0.2);
        }

        // ==========================================================================
        // C. Hero 3D Mouse Parallax Tilt (Desktop / Laptop)
        // ==========================================================================
        if (!isMobile && heroPhoto) {
            heroPhoto.addEventListener('mousemove', function (e) {
                var rect = heroPhoto.getBoundingClientRect();
                var x = e.clientX - rect.left - rect.width / 2;
                var y = e.clientY - rect.top - rect.height / 2;
                gsap.to(heroPhoto, {
                    rotationY: (x / rect.width) * 12,
                    rotationX: -(y / rect.height) * 12,
                    transformPerspective: 900,
                    ease: 'power1.out',
                    duration: 0.3
                });
            });
            heroPhoto.addEventListener('mouseleave', function () {
                gsap.to(heroPhoto, {
                    rotationY: 0,
                    rotationX: 0,
                    ease: 'power2.out',
                    duration: 0.6
                });
            });
        }

        if (typeof ScrollTrigger === 'undefined') return;

        // ==========================================================================
        // D. Experience Timeline Cable Scrub (Continuous Interactive Motion)
        // ==========================================================================
        var timelineContainer = document.getElementById('experience-timeline');
        var timelineProgress = document.getElementById('timeline-cable-fill');
        if (timelineContainer && timelineProgress) {
            gsap.fromTo(timelineProgress,
                { height: '0%' },
                {
                    scrollTrigger: {
                        trigger: timelineContainer,
                        start: 'top 75%',
                        end: 'bottom 65%',
                        scrub: 0.3
                    },
                    height: '100%',
                    ease: 'none'
                }
            );
        }

        // ==========================================================================
        // E. 100% Fail-Safe ScrollTrigger Reveals
        // Elements are ALWAYS 100% visible (no opacity: 0 black voids).
        // They glide up smoothly (y: 28 -> y: 0) when entering the viewport.
        // ==========================================================================

        // Section Headings
        document.querySelectorAll('section h2, .section-heading').forEach(function (h2) {
            gsap.from(h2, {
                scrollTrigger: {
                    trigger: h2,
                    start: 'top 92%',
                    once: true
                },
                y: 24,
                duration: 0.7,
                ease: 'power2.out'
            });
        });

        // Bento Grid Cards
        var bentoCards = document.querySelectorAll('#about .bento-card');
        if (bentoCards.length) {
            gsap.from(bentoCards, {
                scrollTrigger: {
                    trigger: '#about',
                    start: 'top 85%',
                    once: true
                },
                y: 28,
                stagger: 0.08,
                duration: 0.7,
                ease: 'power2.out'
            });
        }

        // Experience Cards
        var expCards = document.querySelectorAll('#experience .exp-card');
        expCards.forEach(function (card) {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    once: true
                },
                y: 24,
                duration: 0.7,
                ease: 'power2.out'
            });
        });

        // Education Campus Cards
        var eduCards = document.querySelectorAll('#panel-campus > div');
        if (eduCards.length) {
            gsap.from(eduCards, {
                scrollTrigger: {
                    trigger: '#education',
                    start: 'top 85%',
                    once: true
                },
                y: 24,
                stagger: 0.08,
                duration: 0.7,
                ease: 'power2.out'
            });
        }

        // Technical Skills Groups
        var skillGroups = document.querySelectorAll('#skills .skill-group');
        if (skillGroups.length) {
            gsap.from(skillGroups, {
                scrollTrigger: {
                    trigger: '#skills',
                    start: 'top 88%',
                    once: true
                },
                y: 24,
                stagger: 0.06,
                duration: 0.65,
                ease: 'power2.out'
            });
        }

        // Featured Projects Cards
        var projectCards = document.querySelectorAll('#works article, .project-card');
        projectCards.forEach(function (card) {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    once: true
                },
                y: 28,
                duration: 0.7,
                ease: 'power2.out'
            });
        });

        // Contact Cards
        var contactCards = document.querySelectorAll('#contact .contact-card');
        if (contactCards.length) {
            gsap.from(contactCards, {
                scrollTrigger: {
                    trigger: '#contact',
                    start: 'top 90%',
                    once: true
                },
                y: 24,
                stagger: 0.08,
                duration: 0.65,
                ease: 'power2.out'
            });
        }

        // Back to Top Button
        var btt = document.getElementById('back-to-top');
        if (btt) {
            ScrollTrigger.create({
                start: 'top -300',
                onUpdate: function (self) {
                    if (window.scrollY > 300) {
                        btt.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
                        btt.classList.add('opacity-100', 'translate-y-0');
                    } else {
                        btt.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
                        btt.classList.remove('opacity-100', 'translate-y-0');
                    }
                }
            });
        }

        // Ensure triggers refresh
        ScrollTrigger.refresh();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMotion);
    } else {
        initMotion();
    }
})();
