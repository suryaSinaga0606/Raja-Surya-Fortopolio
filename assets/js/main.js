/* ==========================================================================
   Raja Surya Sinaga — Personal Portfolio
   Main Interactive Scripts (assets/js/main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ---------- Profile image fallback ---------- */
    var profileImg = document.getElementById('profile-img');
    var profileFallback = document.getElementById('profile-fallback');
    function showFallback() {
        if (profileImg && profileFallback) {
            profileImg.classList.add('hidden');
            profileFallback.classList.remove('hidden');
            profileFallback.classList.add('flex');
        }
    }
    if (profileImg) {
        profileImg.addEventListener('error', showFallback);
        if (profileImg.complete && profileImg.naturalWidth === 0) {
            showFallback();
        }
    }

    /* ---------- Mobile menu toggle ---------- */
    var menuBtn = document.getElementById('menu-btn');
    var mobileMenu = document.getElementById('mobile-menu');
    var iconOpen = document.getElementById('icon-open');
    var iconClose = document.getElementById('icon-close');
    var menuOpen = false;

    function setMenu(open) {
        menuOpen = open;
        if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
        if (iconOpen) iconOpen.classList.toggle('hidden', open);
        if (iconClose) iconClose.classList.toggle('hidden', !open);
        if (mobileMenu) {
            if (open) {
                mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
                mobileMenu.classList.add('border-slate-800');
            } else {
                mobileMenu.style.maxHeight = '0px';
                mobileMenu.classList.remove('border-slate-800');
            }
        }
    }
    if (menuBtn) {
        menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
    }
    document.querySelectorAll('#mobile-menu a').forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });
    window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024 && menuOpen) setMenu(false);
    });

    /* ---------- Navbar style, progress bar, back-to-top ---------- */
    var navbar = document.getElementById('navbar');
    var progress = document.getElementById('scroll-progress');
    var backToTop = document.getElementById('back-to-top');

    function onScroll() {
        var y = window.scrollY;
        if (navbar) {
            if (y > 20) {
                navbar.classList.add('bg-[#080D1A]/90', 'backdrop-blur-xl', 'border-b', 'border-slate-800/80', 'shadow-lg', 'shadow-black/30');
            } else {
                navbar.classList.remove('bg-[#080D1A]/90', 'backdrop-blur-xl', 'border-b', 'border-slate-800/80', 'shadow-lg', 'shadow-black/30');
            }
        }

        if (progress) {
            var docHeight = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = (docHeight > 0 ? (y / docHeight) * 100 : 0) + '%';
        }

        if (backToTop) {
            var showTop = y > 500;
            backToTop.classList.toggle('opacity-0', !showTop);
            backToTop.classList.toggle('pointer-events-none', !showTop);
            backToTop.classList.toggle('translate-y-4', !showTop);
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- Active nav link on scroll (Scrollspy) ---------- */
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('.nav-link');
    var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.getAttribute('id');
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { sectionObserver.observe(s); });

    /* ---------- Fallback reveal on scroll (for browsers without GSAP) ---------- */
    if (typeof gsap === 'undefined') {
        var revealObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });
    }

    /* ---------- Animated counters ---------- */
    var counterObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var target = parseFloat(el.getAttribute('data-target'));
            var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            var duration = 1600;
            var start = null;
            function step(ts) {
                if (!start) start = ts;
                var p = Math.min((ts - start) / duration, 1);
                var eased = 1 - Math.pow(1 - p, 3);
                el.textContent = (target * eased).toFixed(decimals);
                if (p < 1) requestAnimationFrame(step);
                else el.textContent = target.toFixed(decimals);
            }
            requestAnimationFrame(step);
            obs.unobserve(el);
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.counter').forEach(function (el) { counterObserver.observe(el); });

    /* ---------- Typing effect (hero title) ---------- */
    var typingEl = document.getElementById('typing');
    var roles = [
        'Full Stack Web Developer',
        'Web Application Developer',
        'Laravel & React Developer'
    ];
    var roleIndex = 0;
    var charIndex = roles[0].length;
    var deleting = true;
    function typeLoop() {
        if (!typingEl) return;
        var current = roles[roleIndex];
        if (deleting) {
            charIndex--;
            typingEl.textContent = current.substring(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeLoop, 400);
                return;
            }
            setTimeout(typeLoop, 45);
        } else {
            current = roles[roleIndex];
            charIndex++;
            typingEl.textContent = current.substring(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(typeLoop, 2200);
                return;
            }
            setTimeout(typeLoop, 85);
        }
    }
    setTimeout(typeLoop, 2500);

    /* ---------- Education / Certifications / Awards tabs ---------- */
    var eduTabs = document.querySelectorAll('.edu-tab');
    eduTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            var target = tab.getAttribute('data-tab');
            eduTabs.forEach(function (t) {
                var active = t === tab;
                t.setAttribute('aria-selected', String(active));
                t.classList.toggle('bg-indigo-600', active);
                t.classList.toggle('text-white', active);
                t.classList.toggle('shadow-md', active);
                t.classList.toggle('text-slate-400', !active);
                t.classList.remove('bg-white', 'text-black', 'font-bold');
            });
            document.querySelectorAll('.edu-panel').forEach(function (panel) {
                panel.classList.toggle('hidden', panel.id !== 'panel-' + target);
            });
            var activePanel = document.getElementById('panel-' + target);
            if (activePanel) {
                activePanel.querySelectorAll('.reveal, .lightbox-trigger, div').forEach(function (el) { 
                    el.classList.add('visible');
                    el.style.opacity = '1';
                    el.style.visibility = 'visible';
                });
                if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
            }
        });
    });

    /* ---------- Skills filter with GSAP Flip support ---------- */
    var skillFilters = document.querySelectorAll('.skill-filter');
    var skillGroups = document.querySelectorAll('.skill-group');
    skillFilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var filter = btn.getAttribute('data-filter');
            skillFilters.forEach(function (b) {
                var active = b === btn;
                b.classList.toggle('bg-indigo-600', active);
                b.classList.toggle('border-indigo-600', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('border-slate-800', !active);
                b.classList.toggle('text-slate-400', !active);
                b.classList.remove('bg-white', 'border-white', 'text-black', 'font-bold');
            });

            if (typeof Flip !== 'undefined' && typeof gsap !== 'undefined') {
                var state = Flip.getState('.skill-group');
                skillGroups.forEach(function (group) {
                    var show = filter === 'all' || group.getAttribute('data-category') === filter;
                    group.classList.toggle('hidden-group', !show);
                });
                Flip.from(state, {
                    duration: 0.45,
                    ease: 'power2.inOut',
                    scale: true,
                    fade: true
                });
            } else {
                skillGroups.forEach(function (group) {
                    var show = filter === 'all' || group.getAttribute('data-category') === filter;
                    group.classList.toggle('hidden-group', !show);
                });
            }
        });
    });

    
    /* ---------- Project Category Filter controls ---------- */
    var projectFilters = document.querySelectorAll('.project-filter');
    var allProjectCards = document.querySelectorAll('.project-card');
    projectFilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var filter = btn.getAttribute('data-filter');
            projectFilters.forEach(function (b) {
                var active = b === btn;
                b.classList.toggle('bg-indigo-600', active);
                b.classList.toggle('border-indigo-600', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('border-slate-700', !active);
                b.classList.toggle('text-slate-400', !active);
            });

            allProjectCards.forEach(function (card) {
                var show = filter === 'all' || card.getAttribute('data-category') === filter;
                card.style.display = show ? '' : 'none';
                if (show) {
                    card.style.opacity = '1';
                    card.style.visibility = 'visible';
                }
            });

            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        });
    });

    /* ---------- Lightbox (sertifikat & project) ---------- */
    var lightbox = document.getElementById('lightbox');
    var lbImg = document.getElementById('lb-img');
    var lbMissing = document.getElementById('lb-missing');
    var lbCaption = document.getElementById('lb-caption');
    var lbCounter = document.getElementById('lb-counter');
    var lbPrev = document.getElementById('lb-prev');
    var lbNext = document.getElementById('lb-next');
    var lbImages = [];
    var lbIndex = 0;
    var lbLastFocus = null;

    function lbRender() {
        if (!lbImg || !lbMissing) return;
        lbMissing.classList.add('hidden');
        lbImg.classList.remove('hidden');
        lbImg.src = lbImages[lbIndex];
        lbImg.alt = lbCaption ? lbCaption.textContent : '';
        var multi = lbImages.length > 1;
        if (lbPrev) lbPrev.classList.toggle('hidden', !multi);
        if (lbNext) lbNext.classList.toggle('hidden', !multi);
        if (lbCounter) lbCounter.textContent = multi ? (lbIndex + 1) + ' / ' + lbImages.length : '';
    }
    if (lbImg) {
        lbImg.addEventListener('error', function () {
            lbImg.classList.add('hidden');
            if (lbMissing) lbMissing.classList.remove('hidden');
        });
    }

    function openLightbox(trigger) {
        if (!lightbox) return;
        if (trigger.classList.contains('img-missing') || trigger.querySelector('.img-missing')) return;
        lbImages = (trigger.getAttribute('data-src') || '').split('|').map(function (s) { return s.trim(); }).filter(Boolean);
        if (!lbImages.length) return;
        var tmp = document.createElement('div');
        tmp.innerHTML = trigger.getAttribute('data-caption') || '';
        if (lbCaption) lbCaption.textContent = tmp.textContent;
        lbIndex = 0;
        lbLastFocus = trigger;
        lbRender();
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
        var closeBtn = document.getElementById('lb-close');
        if (closeBtn) closeBtn.focus();
    }
    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
        if (lbImg) lbImg.src = '';
        if (lbLastFocus) lbLastFocus.focus();
    }
    function lbStep(dir) {
        lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
        lbRender();
    }

    document.querySelectorAll('.lightbox-trigger').forEach(function (trigger) {
        trigger.addEventListener('click', function () { openLightbox(trigger); });
        trigger.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(trigger);
            }
        });
    });
    var lbCloseBtn = document.getElementById('lb-close');
    if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function (e) { e.stopPropagation(); lbStep(-1); });
    if (lbNext) lbNext.addEventListener('click', function (e) { e.stopPropagation(); lbStep(1); });
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }
    document.addEventListener('keydown', function (e) {
        if (!lightbox || lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && lbImages.length > 1) lbStep(-1);
        if (e.key === 'ArrowRight' && lbImages.length > 1) lbStep(1);
    });
});
