/* ==========================================================================
   Raja Surya Sinaga — Personal Portfolio
   GSAP 3.15.1 + ScrollTrigger + Flip + Lenis 1.3.28 Animation Engine
   60fps GPU-Accelerated Micro-Interactions (assets/js/motion.js)
   ========================================================================== */

(function () {
    'use strict';

    var supportsHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var isTouchOrMobile = !supportsHover || window.innerWidth < 768;
    var lenis = null;

    function initMotion() {
        // 1. Initialize Lenis Smooth Scrolling (Desktop & Laptop)
        if (!isTouchOrMobile && typeof Lenis !== 'undefined') {
            try {
                lenis = new Lenis({
                    lerp: 0.09,
                    smoothWheel: true,
                    wheelMultiplier: 1.0,
                    autoResize: true,
                    prevent: function (node) {
                        return Boolean(node && node.closest && node.closest('#project-modal, [data-lenis-prevent]'));
                    }
                });
                window.__lenis = lenis;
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

        // 3. Synchronize Lenis with GSAP Ticker & ScrollTrigger
        if (lenis && typeof ScrollTrigger !== 'undefined') {
            lenis.on('scroll', ScrollTrigger.update);

            gsap.ticker.add(function (time) {
                lenis.raf(time * 1000);
            });

            gsap.ticker.lagSmoothing(0);
        }

        // ==========================================================================
        // A. Top Viewport Scroll Progress Bar (GPU scaleX Scrub)
        // ==========================================================================
        var progressBar = document.getElementById('scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.id = 'scroll-progress';
            document.body.appendChild(progressBar);
        }
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.fromTo(progressBar,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: document.documentElement,
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 0.15
                    }
                }
            );
        }

        // ==========================================================================
        // B. Hero Entrance Orchestration (Staggered Fade-Up)
        // ==========================================================================
        (function () {
            var heroBadge = document.querySelector('#home .hero-badge');
            var heroTitles = document.querySelectorAll('#home .hero-title');
            var heroSubtitle = document.querySelector('#home .hero-subtitle');
            var heroDesc = document.querySelector('#home .hero-desc');
            var heroCta = document.querySelector('#home .hero-cta');
            var heroStats = document.querySelectorAll('#home .hero-stat-card');
            var heroPhoto = document.querySelector('#home #profile-frame');

            var heroTl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 });

            if (heroBadge) {
                heroTl.fromTo(heroBadge,
                    { opacity: 0, y: 18 },
                    { opacity: 1, y: 0, duration: 0.55, clearProps: 'transform,opacity' },
                    0
                );
            }
            if (heroTitles && heroTitles.length) {
                heroTl.fromTo(heroTitles,
                    { opacity: 0, y: 24 },
                    { opacity: 1, y: 0, stagger: 0.08, duration: 0.65, clearProps: 'transform,opacity' },
                    0.1
                );
            }
            if (heroSubtitle) {
                heroTl.fromTo(heroSubtitle,
                    { opacity: 0, y: 18 },
                    { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
                    0.24
                );
            }
            if (heroDesc) {
                heroTl.fromTo(heroDesc,
                    { opacity: 0, y: 18 },
                    { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
                    0.34
                );
            }
            if (heroCta) {
                heroTl.fromTo(heroCta,
                    { opacity: 0, y: 18 },
                    { opacity: 1, y: 0, duration: 0.55, clearProps: 'transform,opacity' },
                    0.44
                );
            }
            if (heroStats && heroStats.length) {
                heroTl.fromTo(heroStats,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, stagger: 0.08, duration: 0.55, clearProps: 'transform,opacity' },
                    0.54
                );
            }
            if (heroPhoto) {
                heroTl.fromTo(heroPhoto,
                    { opacity: 0, y: 26, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' },
                    0.22
                );
            }
        })();

        // ==========================================================================
        // C. Desktop-Only Cursor Micro-Interactions (Disabled on Mobile/Touch)
        // ==========================================================================
        if (!isTouchOrMobile) {
            // C1. Hero Ambient Radial Spotlight Glow Following Mouse
            var heroSection = document.getElementById('home');
            var spotlightGlow = document.getElementById('hero-spotlight-glow');
            if (heroSection && spotlightGlow) {
                var moveGlowX = gsap.quickTo(spotlightGlow, 'x', { duration: 0.45, ease: 'power3.out' });
                var moveGlowY = gsap.quickTo(spotlightGlow, 'y', { duration: 0.45, ease: 'power3.out' });

                heroSection.addEventListener('mouseenter', function (e) {
                    var rect = heroSection.getBoundingClientRect();
                    gsap.set(spotlightGlow, {
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top
                    });
                    spotlightGlow.style.opacity = '1';
                });

                heroSection.addEventListener('mousemove', function (e) {
                    var rect = heroSection.getBoundingClientRect();
                    moveGlowX(e.clientX - rect.left);
                    moveGlowY(e.clientY - rect.top);
                    if (spotlightGlow.style.opacity !== '1') {
                        spotlightGlow.style.opacity = '1';
                    }
                }, { passive: true });

                heroSection.addEventListener('mouseleave', function () {
                    spotlightGlow.style.opacity = '0';
                });
            }

            // C2. Profile Photo Frame Interactive 3D Tilt & Specular Glare
            var profileFrame = document.getElementById('profile-frame');
            if (profileFrame) {
                var glareEl = profileFrame.querySelector('.profile-glare');

                profileFrame.addEventListener('mouseenter', function () {
                    if (glareEl) glareEl.style.opacity = '1';
                });

                profileFrame.addEventListener('mousemove', function (e) {
                    var rect = profileFrame.getBoundingClientRect();
                    var relX = (e.clientX - rect.left) / rect.width;
                    var relY = (e.clientY - rect.top) / rect.height;
                    var rotY = (relX - 0.5) * 16;
                    var rotX = -(relY - 0.5) * 16;

                    gsap.to(profileFrame, {
                        rotationY: rotY,
                        rotationX: rotX,
                        scale: 1.02,
                        transformPerspective: 1000,
                        ease: 'power2.out',
                        duration: 0.28,
                        overwrite: 'auto'
                    });

                    if (glareEl) {
                        glareEl.style.setProperty('--glare-x', (relX * 100).toFixed(1) + '%');
                        glareEl.style.setProperty('--glare-y', (relY * 100).toFixed(1) + '%');
                    }
                }, { passive: true });

                profileFrame.addEventListener('mouseleave', function () {
                    if (glareEl) glareEl.style.opacity = '0';
                    gsap.to(profileFrame, {
                        rotationY: 0,
                        rotationX: 0,
                        scale: 1,
                        ease: 'power3.out',
                        duration: 0.6,
                        overwrite: 'auto'
                    });
                });
            }

            // C3. Card Border Spotlight Hover (About Me, Technical Skills, Featured Projects)
            var spotlightCards = document.querySelectorAll('.spotlight-card');
            spotlightCards.forEach(function (card) {
                var rafId = null;
                card.addEventListener('mousemove', function (e) {
                    if (rafId) return;
                    var clientX = e.clientX;
                    var clientY = e.clientY;
                    rafId = requestAnimationFrame(function () {
                        var rect = card.getBoundingClientRect();
                        card.style.setProperty('--spot-x', (clientX - rect.left) + 'px');
                        card.style.setProperty('--spot-y', (clientY - rect.top) + 'px');
                        rafId = null;
                    });
                }, { passive: true });
            });

            // C4. Subtle Magnetic Effect on Hubungi Saya & Download CV Buttons
            var magneticBtns = document.querySelectorAll('.magnetic-btn');
            magneticBtns.forEach(function (btn) {
                btn.addEventListener('mousemove', function (e) {
                    var rect = btn.getBoundingClientRect();
                    var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
                    var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
                    var clampedX = Math.max(-7, Math.min(7, dx));
                    var clampedY = Math.max(-6, Math.min(6, dy));

                    gsap.to(btn, {
                        x: clampedX,
                        y: clampedY,
                        duration: 0.28,
                        ease: 'power2.out',
                        overwrite: 'auto'
                    });
                }, { passive: true });

                btn.addEventListener('mouseleave', function () {
                    gsap.to(btn, {
                        x: 0,
                        y: 0,
                        duration: 0.5,
                        ease: 'elastic.out(1, 0.5)',
                        overwrite: 'auto'
                    });
                });
            });
        }

        if (typeof ScrollTrigger === 'undefined') return;

        // ==========================================================================
        // D. Experience Vertical Timeline Scrub & Illuminated Nodes
        // ==========================================================================
        var timelineContainer = document.getElementById('experience-timeline');
        var timelineProgress = document.getElementById('timeline-cable-fill');
        if (timelineContainer && timelineProgress) {
            gsap.fromTo(timelineProgress,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: timelineContainer,
                        start: 'top 72%',
                        end: 'bottom 68%',
                        scrub: 0.25
                    }
                }
            );
        }

        var timelineNodes = document.querySelectorAll('#experience-timeline .timeline-node');
        timelineNodes.forEach(function (node) {
            ScrollTrigger.create({
                trigger: node,
                start: 'top 72%',
                onEnter: function () {
                    node.classList.add('is-active');
                },
                onLeaveBack: function () {
                    node.classList.remove('is-active');
                }
            });
        });

        // ==========================================================================
        // E. 60fps Fail-Safe ScrollTrigger Reveals (once: true, transform & opacity only)
        // Uses onEnter fromTo so cards are NEVER left stuck at opacity: 0 on filter or jump
        // ==========================================================================
        function attachScrollReveal(triggerEl, targets, opts) {
            if (!triggerEl || !targets || (targets.length !== undefined && !targets.length)) return;
            var yOffset = (opts && opts.y) || 24;
            var duration = (opts && opts.duration) || 0.65;
            var stagger = (opts && opts.stagger) || 0;
            var startPos = (opts && opts.start) || 'top 90%';

            ScrollTrigger.create({
                trigger: triggerEl,
                start: startPos,
                once: true,
                onEnter: function () {
                    gsap.fromTo(targets,
                        { opacity: 0, y: yOffset },
                        {
                            opacity: 1,
                            y: 0,
                            duration: duration,
                            stagger: stagger,
                            ease: 'power2.out',
                            overwrite: 'auto',
                            clearProps: 'transform,opacity'
                        }
                    );
                }
            });
        }

        // Section Headings
        document.querySelectorAll('section h2, .section-heading').forEach(function (h2) {
            if (h2.closest('#home')) return;
            attachScrollReveal(h2, h2, { y: 20, duration: 0.6, start: 'top 92%' });
        });

        // Bento Grid Cards (About Me)
        var bentoCards = document.querySelectorAll('#about .bento-card');
        attachScrollReveal(document.getElementById('about'), bentoCards, { y: 26, stagger: 0.08, duration: 0.65, start: 'top 85%' });

        // Experience Cards
        document.querySelectorAll('#experience .exp-card').forEach(function (card) {
            attachScrollReveal(card, card, { y: 24, duration: 0.65, start: 'top 88%' });
        });

        // Education Campus Cards
        var eduCards = document.querySelectorAll('#panel-campus > div');
        attachScrollReveal(document.getElementById('education'), eduCards, { y: 24, stagger: 0.08, duration: 0.65, start: 'top 85%' });

        // Technical Skills Groups
        var skillGroups = document.querySelectorAll('#skills .skill-group');
        attachScrollReveal(document.getElementById('skills'), skillGroups, { y: 24, stagger: 0.06, duration: 0.6, start: 'top 86%' });

        // Featured Projects Cards
        document.querySelectorAll('#works .project-card').forEach(function (card) {
            attachScrollReveal(card, card, { y: 26, duration: 0.65, start: 'top 90%' });
        });

        // Contact Cards
        var contactCards = document.querySelectorAll('#contact .contact-card');
        attachScrollReveal(document.getElementById('contact'), contactCards, { y: 22, stagger: 0.08, duration: 0.6, start: 'top 88%' });

        // Refresh ScrollTrigger once all assets/images settle
        window.addEventListener('load', function () {
            ScrollTrigger.refresh();
        });
        ScrollTrigger.refresh();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMotion);
    } else {
        initMotion();
    }
})();
