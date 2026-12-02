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

    /* ---------- Smooth Anchor Links (Synced with Lenis when active) ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            var targetEl = document.querySelector(href);
            if (!targetEl) return;

            if (window.__lenis) {
                e.preventDefault();
                window.__lenis.scrollTo(targetEl, { offset: -84, duration: 1.05 });
            }
        });
    });

    /* ---------- Floating Glass Navbar, Progress Bar Fallback, Back-to-Top ---------- */
    var navbar = document.getElementById('navbar');
    var progress = document.getElementById('scroll-progress');
    var backToTop = document.getElementById('back-to-top');
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('.nav-link');

    function updateScrollspy() {
        var scrollPos = window.scrollY + 140;
        var activeId = '';
        sections.forEach(function (sec) {
            var top = sec.offsetTop;
            var height = sec.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                activeId = sec.getAttribute('id');
            }
        });
        // Activate Contact when near very bottom of page
        if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 40)) {
            activeId = 'contact';
        }
        navLinks.forEach(function (link) {
            var isMatch = activeId && activeId !== 'home' && link.getAttribute('href') === '#' + activeId;
            link.classList.toggle('active', Boolean(isMatch));
        });
    }

    function onScroll() {
        var y = window.scrollY;
        if (navbar) {
            navbar.classList.toggle('navbar-floating', y > 24);
        }

        // Only drive progress bar here if GSAP ScrollTrigger is unavailable
        if (progress && typeof ScrollTrigger === 'undefined') {
            var docHeight = document.documentElement.scrollHeight - window.innerHeight;
            var ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
            progress.style.transform = 'scaleX(' + ratio + ')';
        }

        if (backToTop) {
            var showTop = y > 400;
            backToTop.classList.toggle('opacity-0', !showTop);
            backToTop.classList.toggle('pointer-events-none', !showTop);
            backToTop.classList.toggle('translate-y-4', !showTop);
            backToTop.classList.toggle('opacity-100', showTop);
            backToTop.classList.toggle('translate-y-0', showTop);
        }

        updateScrollspy();
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            if (window.__lenis) {
                window.__lenis.scrollTo(0, { duration: 1.0 });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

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

    /* ---------- Animated Count-Up Statistics (once: true) ---------- */
    function formatCounterValue(val, decimals, decimalSep, thousandsSep, suffix) {
        var fixed = val.toFixed(decimals);
        var parts = fixed.split('.');
        if (thousandsSep) {
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSep);
        }
        var formatted = parts.length > 1 ? parts[0] + decimalSep + parts[1] : parts[0];
        return formatted + suffix;
    }

    var counterObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var target = parseFloat(el.getAttribute('data-target'));
            if (isNaN(target)) {
                obs.unobserve(el);
                return;
            }
            var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            var decimalSep = el.getAttribute('data-decimal-sep') || '.';
            var thousandsSep = el.getAttribute('data-thousands-sep') || '';
            var suffix = el.getAttribute('data-suffix') || '';

            var duration = target >= 1000 ? 1800 : 1400;
            var start = null;
            function step(ts) {
                if (!start) start = ts;
                var p = Math.min((ts - start) / duration, 1);
                var eased = 1 - Math.pow(1 - p, 3);
                var currentVal = target * eased;
                el.textContent = formatCounterValue(currentVal, decimals, decimalSep, thousandsSep, suffix);
                if (p < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = formatCounterValue(target, decimals, decimalSep, thousandsSep, suffix);
                }
            }
            requestAnimationFrame(step);
            obs.unobserve(el);
        });
    }, { threshold: 0.35 });
    document.querySelectorAll('.counter').forEach(function (el) { counterObserver.observe(el); });

    /* ---------- Typing effect (Hero Role Auto-Switch) ---------- */
    var typingEl = document.getElementById('typing');
    var roles = [
        'Full Stack Web Developer',
        'Backend Laravel Developer',
        'Web Application Engineer'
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
                setTimeout(typeLoop, 320);
                return;
            }
            setTimeout(typeLoop, 38);
        } else {
            current = roles[roleIndex];
            charIndex++;
            typingEl.textContent = current.substring(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(typeLoop, 2200);
                return;
            }
            setTimeout(typeLoop, 68);
        }
    }
    setTimeout(typeLoop, 2200);

    /* ---------- Education / Certifications / Awards tabs ---------- */
    var eduTabs = document.querySelectorAll('.edu-tab');
    eduTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            var target = tab.getAttribute('data-tab');
            eduTabs.forEach(function (t) {
                var active = t === tab;
                t.setAttribute('aria-selected', String(active));
                t.classList.toggle('bg-[#2563EB]', active);
                t.classList.toggle('text-white', active);
                t.classList.toggle('shadow-md', active);
                t.classList.toggle('text-slate-400', !active);
                t.classList.remove('bg-white', 'text-black', 'font-bold', 'bg-indigo-600');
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
                if (typeof gsap !== 'undefined') {
                    var children = activePanel.children;
                    gsap.killTweensOf(children);
                    gsap.fromTo(children,
                        { opacity: 0, scale: 0.97, y: 12 },
                        { opacity: 1, scale: 1, y: 0, duration: 0.38, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
                    );
                }
                if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
            }
        });
    });

    /* ---------- Smooth Fade-Scale Helper for Category Filters ---------- */
    function animateVisibleCardsFadeScale(cards) {
        if (!cards.length) return;
        if (typeof gsap !== 'undefined') {
            gsap.killTweensOf(cards);
            gsap.fromTo(cards,
                { opacity: 0, scale: 0.94, y: 14 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.35,
                    stagger: 0.04,
                    ease: 'power2.out',
                    overwrite: 'auto',
                    clearProps: 'transform,opacity'
                }
            );
        } else {
            cards.forEach(function (c) {
                c.style.opacity = '1';
                c.style.visibility = 'visible';
            });
        }
    }

    /* ---------- Skills Filter (Core Stack Default + Smooth Fade-Scale) ---------- */
    var skillFilters = document.querySelectorAll('.skill-filter');
    var skillGroups = document.querySelectorAll('.skill-group');
    skillFilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var filter = btn.getAttribute('data-filter');
            skillFilters.forEach(function (b) {
                var active = b === btn;
                b.classList.toggle('bg-[#2563EB]', active);
                b.classList.toggle('border-sky-400/50', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('font-semibold', active);
                b.classList.toggle('border-slate-700', !active);
                b.classList.toggle('border-slate-800', false);
                b.classList.toggle('text-slate-400', !active);
                b.classList.remove('bg-white', 'border-white', 'text-black', 'font-bold', 'bg-indigo-600', 'border-indigo-600');
            });

            var visibleGroups = [];
            skillGroups.forEach(function (group) {
                var cat = group.getAttribute('data-category');
                var show = false;
                if (filter === 'core') {
                    show = (cat === 'core');
                } else if (filter === 'all') {
                    show = (cat !== 'core');
                } else {
                    show = (cat === filter);
                }
                group.classList.toggle('hidden-group', !show);
                if (show) visibleGroups.push(group);
            });

            animateVisibleCardsFadeScale(visibleGroups);

            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        });
    });

    /* ---------- Project Category Filter (Smooth Fade-Scale) ---------- */
    var projectFilters = document.querySelectorAll('.project-filter');
    var allProjectCards = document.querySelectorAll('.project-card');
    projectFilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var filter = btn.getAttribute('data-filter');
            projectFilters.forEach(function (b) {
                var active = b === btn;
                b.classList.toggle('bg-[#2563EB]', active);
                b.classList.toggle('border-sky-400/50', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('border-slate-700', !active);
                b.classList.toggle('text-slate-400', !active);
                b.classList.remove('bg-indigo-600', 'border-indigo-600');
            });

            var visibleCards = [];
            allProjectCards.forEach(function (card) {
                var show = filter === 'all' || card.getAttribute('data-category') === filter;
                card.style.display = show ? '' : 'none';
                if (show) {
                    card.style.visibility = 'visible';
                    visibleCards.push(card);
                }
            });

            animateVisibleCardsFadeScale(visibleCards);

            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        });
    });

    /* ---------- Project Detail Modal (Full Description, Features & Tech Stack) ---------- */
    var PROJECT_DETAILS = {
        'pakcoy-shield': {
            title: 'Chatbot Pakcoy Shield',
            category: 'Web Application / Expert System',
            role: 'Backend Developer • Expert System Engineer',
            img: 'assets/images/projects/Chatbot_Project.png',
            caption: 'Chatbot Pakcoy Shield — Web Application / Expert System',
            desc: 'Aplikasi web berbasis sistem pakar yang dikembangkan untuk membantu petani dan pembudidaya tanaman pakcoy mengidentifikasi hama berdasarkan gejala yang disampaikan melalui chatbot, serta memperoleh rekomendasi penanganan yang sesuai.',
            features: [
                'Interactive Chatbot',
                'Natural Language Processing (NLP)',
                'Forward Chaining (Rule-Based IF–THEN)',
                'Knowledge Base Management',
                'Pest Identification & Diagnosis',
                'Pest Control Recommendations',
                'Consultation History'
            ],
            techStack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS'],
            liveUrl: '',
            githubUrl: 'https://github.com/suryaSinaga0606'
        },
        'codedaily': {
            title: 'CodeDaily — Interactive Programming Learning & Practice Platform',
            category: 'Web Application / EdTech Platform',
            role: 'Frontend Developer • Interactive Learning Platform',
            img: 'assets/images/projects/project_codedaily.png',
            caption: 'CodeDaily — Interactive Programming Learning & Practice Platform',
            desc: 'CodeDaily merupakan platform pembelajaran dan latihan pemrograman interaktif yang dirancang untuk membantu pengguna mempelajari berbagai teknologi web dan bahasa pemrograman melalui materi terstruktur, kuis, tantangan coding, serta playground berbasis browser. Platform ini mencakup 8 learning tracks dengan 86 materi pembelajaran, 250 soal kuis, dan 40 coding challenges dalam tiga tingkat kesulitan. Dikembangkan menggunakan Vanilla JavaScript dengan pendekatan Frontend-First & Local-First Architecture, CodeDaily menghadirkan browser-based code execution menggunakan Web Workers, Pyodide WebAssembly, dan SQLite WASM, dilengkapi sistem gamifikasi, learning analytics, serta penyimpanan progres secara lokal tanpa backend eksternal.',
            features: [
                'Interactive Learning Dashboard & Progress Overview',
                '8 Structured Learning Tracks (HTML, CSS, JS, Python, PHP, SQL, Java, C++)',
                '24 Learning Modules with 86 Lessons',
                'Interactive Lesson Reader & Code Highlighting',
                '25 Quiz Decks with 250 Questions',
                'Timed Quiz, Randomization & XP Streak',
                'Detailed Quiz Review (Why, How & Pitfall)',
                '40 Coding Challenges with Automated Test Runner',
                'Code Playground & Snippet Manager',
                'HTML & CSS Live Preview via Iframe Sandbox',
                'JavaScript Web Worker Sandbox Execution',
                'Python Runtime via Pyodide WebAssembly',
                'SQL Query Execution using SQLite WASM',
                'Learning Analytics & Mastery Matrix',
                'Gamification with XP, Streak & 9 Badges',
                'Bookmarks & Learning Activity History',
                'IndexedDB v2 & LocalStorage Persistence',
                'Responsive UI with Dark & Light Mode'
            ],
            techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript (ES6+)', 'CSS Grid & Flexbox', 'Web Workers API', 'WebAssembly (WASM)', 'Pyodide', 'SQLite WASM', 'IndexedDB', 'LocalStorage', 'Chart.js', 'Lucide Icons'],
            liveUrl: 'https://code-daily.netlify.app/',
            githubUrl: 'https://github.com/suryaSinaga0606'
        },
        'cv-studio': {
            title: 'CV Studio — Professional Resume Builder & ATS Document Engine',
            category: 'Web Application / SaaS Development',
            role: 'Frontend Architect & UI/UX Developer • Web Application',
            img: 'assets/images/projects/project_cv_studio.png',
            caption: 'CV Studio — Professional Resume Builder & ATS Document Engine',
            desc: 'CV Studio merupakan aplikasi web SaaS Resume Builder modern yang dirancang untuk menghasilkan dokumen curriculum vitae berstandar industri dan ramah sistem Applicant Tracking System (ATS). Dibangun menggunakan arsitektur Vanilla Web Standards tanpa ketergantungan framework berat, platform ini menghadirkan rendering dokumen A4 presisi tinggi, live preview reaktif dengan state management Pub/Sub mandiri, kompresi foto berbasis browser, serta manajemen multi-profil lokal yang menjaga privasi data pengguna sepenuhnya di sisi klien.',
            features: [
                '16 Industry-Standard Resume Templates (ATS, Corporate, Modern)',
                'Dual PDF Export (Vector Native Print PDF & High-DPI 2x Raster)',
                'Real-Time Reactive Live Preview & Customizer',
                'Bilingual Resume Engine (EN / ID Instant Translation)',
                'Client Canvas Compression (Auto 300x300 down to ~25KB)',
                'XSS-Resilient Rich Text Formatting Engine',
                'Multi-Profile Workspace & LocalStorage Autosave',
                'JSON Import / Export Data Portability',
                'Precise A4 Layout with Smart Page-Break Protection',
                '100% Client-Side Privacy (Zero Server Storage)'
            ],
            techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript (ES6+ Modules)', 'CSS Print Media', 'HTML5 Canvas API', 'html2pdf.js', 'jsPDF', 'LocalStorage API', 'Lucide Icons'],
            liveUrl: 'https://cv-studio-builder-resume.netlify.app/',
            githubUrl: 'https://github.com/suryaSinaga0606'
        },
        'interviewpro': {
            title: 'InterviewPro — Smart Interview Preparation Platform',
            category: 'Web Application / Career Development Platform',
            role: 'Frontend Developer • Interactive Learning Platform',
            img: 'assets/images/projects/project_interviewpro.png',
            caption: 'InterviewPro — Smart Interview Preparation Platform',
            desc: 'InterviewPro merupakan platform persiapan wawancara interaktif yang dirancang untuk membantu pengguna menghadapi proses seleksi magang, pekerjaan profesional, organisasi, serta pendidikan dan beasiswa. Platform ini menyediakan 1.247 pertanyaan unik dalam 4 kategori utama dan 305 kombinasi program, posisi, divisi, serta tahapan wawancara. Dikembangkan menggunakan React 19 dengan arsitektur Single Page Application (SPA), InterviewPro dilengkapi fitur latihan mandiri, simulasi wawancara berwaktu, simulasi rekrutmen bertahap, serta sistem evaluasi jawaban otomatis berbasis rubrik untuk membantu pengguna mengukur dan meningkatkan kesiapan wawancara.',
            features: [
                'Interactive Interview Preparation Dashboard',
                '1,247 Structured Interview Questions',
                '4 Main Categories (Internship, Career, Org & Edu)',
                'Dynamic Question Search & Multi-Level Filters',
                'Guided Practice & Timed Mock Interview',
                'Full Recruitment Process Simulation',
                'Written Answer & Voice Recording',
                'Automated Answer Evaluation (100-Point Rubric)',
                'STAR Pattern & Keyword Matching Analyzer',
                'Competency Analysis & Performance Analytics',
                'Personalized Learning Path & Readiness',
                'Interactive Elevator Pitch Builder',
                'Interview Session History & Result Review'
            ],
            techStack: ['React 19', 'React Router DOM v7', 'Vite 8', 'Tailwind CSS v4', 'JavaScript (ES6+)', 'React Context API', 'Framer Motion', 'Modular JSON Dataset', 'Lucide React', 'Browser Media Recording API'],
            liveUrl: 'https://interviewpro-netlify.netlify.app/',
            githubUrl: 'https://github.com/suryaSinaga0606'
        },
        'daily-english': {
            title: 'Daily English — Interactive English Learning Platform',
            category: 'Web Application / Language Learning Platform',
            role: 'Frontend Developer • Full-Stack Frontend Engineer & UI/UX Designer',
            img: 'assets/images/projects/project_daily_english.png',
            caption: 'Daily English — Interactive English Learning Platform',
            desc: 'Daily English merupakan platform pembelajaran bahasa Inggris interaktif yang dirancang untuk membantu pengguna meningkatkan kemampuan grammar, vocabulary, listening, dan percakapan melalui materi bertahap serta latihan interaktif. Platform ini menyediakan 25 tahap guided learning, 59 materi grammar, 16 English tenses, 306 vocabulary, dan 20 situational dialogues. Dikembangkan menggunakan React 18 dengan pendekatan Single Page Application (SPA) dan Local-First Architecture, Daily English dilengkapi sistem kuis interaktif, flashcard, pengucapan berbasis Web Speech API, serta sistem pencatatan progres dan gamifikasi menggunakan penyimpanan lokal browser.',
            features: [
                'Interactive Learning Dashboard & Progress Tracking',
                '25-Step Guided Learning across 3 Learning Phases',
                '59 Structured Grammar & Basic English Lessons',
                '16 English Tenses with Interactive Materials',
                '80 Tenses Practice Questions',
                '306 CEFR-Based Vocabulary across 18 Categories',
                'Interactive Vocabulary Flashcard Arena',
                'IPA Pronunciation & Web Speech API Integration',
                '20 Situational English Dialogues',
                'Interactive Quiz Arena with Timed & Untimed Modes',
                'Instant Answer Feedback & Explanations',
                'Spaced Repetition System (SRS)',
                'Learning Level Progression (L1–L10)',
                'Daily Learning Streak & XP System',
                '10 Achievement Badges',
                'Interactive Learning Statistics & Mastery Tracking',
                'Local Data Backup, Restore & Reset Management',
                'Responsive SPA with Animated User Interface'
            ],
            techStack: ['React 18', 'Vite 6', 'Tailwind CSS v4', 'JavaScript (ES6+)', 'Framer Motion', 'Lenis', 'Web Speech API', 'SpeechSynthesis', 'LocalStorage', 'Node.js Native Test Runner'],
            liveUrl: 'https://daily-english-app.netlify.app/',
            githubUrl: 'https://github.com/suryaSinaga0606'
        },
        'sakative': {
            title: 'SAKATIVE Creative Agency — Interactive Company Profile Website',
            category: 'Web Development',
            role: 'Full Stack Developer Intern • Web Development',
            img: 'assets/images/projects/Project_Sakative.png',
            caption: 'SAKATIVE Creative Agency — Interactive Company Profile Website',
            desc: 'Website company profile interaktif yang dikembangkan untuk SAKATIVE Creative Agency dengan menghadirkan pengalaman visual modern melalui elemen 3D, animasi dinamis, dan navigasi yang responsif untuk meningkatkan pengalaman pengguna.',
            features: [
                'Interactive 3D Visuals',
                'Scroll-Driven Animations',
                'Smooth Scrolling Navigation',
                'Dynamic Portfolio Slider',
                'Interactive Image Modal',
                'Full-Screen Navigation Menu',
                'Responsive Web Design'
            ],
            techStack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Three.js', 'GSAP', 'ScrollTrigger', 'Lenis', 'Swiper.js'],
            liveUrl: '',
            githubUrl: 'https://github.com/suryaSinaga0606'
        },
        'portfolio-sindi': {
            title: 'Professional Portfolio Website — Sindi Veronika Safitri Sinaga, A.Md.A.B.',
            category: 'Personal Portfolio Website / Frontend Development',
            role: 'Frontend Developer • Personal Branding Website',
            img: 'assets/images/projects/Project_Fortopolio.png',
            caption: 'Professional Portfolio Website — Sindi Veronika Safitri Sinaga, A.Md.A.B.',
            desc: 'Website portofolio profesional yang dikembangkan untuk Sindi Veronika Safitri Sinaga, A.Md.A.B., dengan konsep Elegant Executive untuk menampilkan profil profesional, perjalanan karier, pengalaman di industri perbankan, pendidikan, penghargaan, sertifikasi, dan kompetensi dalam satu platform digital.',
            features: [
                'Professional Personal Branding',
                'Responsive Navigation Bar',
                'Sticky Header & Scrollspy',
                'Interactive Career Timeline',
                'Education & Achievement Showcase',
                'Certificate Gallery with Category Filters',
                'Interactive Certificate Lightbox',
                'Direct Email & WhatsApp Integration'
            ],
            techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript (ES6+)', 'CSS Grid & Flexbox', 'Intersection Observer API', 'Google Fonts'],
            liveUrl: 'https://bejewelled-druid-5c5596.netlify.app/',
            githubUrl: 'https://github.com/suryaSinaga0606'
        },
        'portfolio-gopi': {
            title: 'Professional Portfolio Website — Gopi Setiawan Sihombing',
            category: 'Professional Portfolio Website / Corporate Personal Branding',
            role: 'Web Developer • Professional Portfolio Development',
            img: 'assets/images/projects/Project_Website_Gopi.png',
            caption: 'Professional Portfolio Website — Gopi Setiawan Sihombing',
            desc: 'Website portofolio profesional yang dikembangkan untuk Gopi Setiawan Sihombing, dengan konsep Corporate Growth Profile untuk menampilkan identitas profesional, perjalanan karier di industri perbankan, pencapaian kinerja, kompetensi, penghargaan, pendidikan, dan pengalaman profesional dalam satu platform digital.',
            features: [
                'Corporate Personal Branding',
                'Professional Hero Section',
                'Interactive Highlights & KPI Showcase',
                'Professional Career Timeline',
                'Core Competencies Showcase',
                'Awards & Recognition Section',
                'Direct Email & WhatsApp Integration'
            ],
            techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript (ES6+)', 'CSS Grid & Flexbox', 'Lucide Icons', 'Google Fonts'],
            liveUrl: 'https://gopi-setiawan-portfolio.netlify.app/',
            githubUrl: 'https://github.com/suryaSinaga0606'
        }
    };

    var projectModal = document.getElementById('project-modal');
    var pmImg = document.getElementById('pm-img');
    var pmCategory = document.getElementById('pm-category');
    var pmRole = document.getElementById('pm-role');
    var pmTitle = document.getElementById('pm-title');
    var pmDesc = document.getElementById('pm-desc');
    var pmFeatCount = document.getElementById('pm-feat-count');
    var pmFeatures = document.getElementById('pm-features');
    var pmTech = document.getElementById('pm-tech');
    var pmLive = document.getElementById('pm-live');
    var pmGithub = document.getElementById('pm-github');
    var pmZoom = document.getElementById('pm-zoom');
    var pmClose = document.getElementById('pm-close');
    var pmCloseBottom = document.getElementById('pm-close-bottom');
    var pmLastTrigger = null;
    var pmCurrentData = null;

    function openProjectModal(projectId, triggerEl) {
        var data = PROJECT_DETAILS[projectId];
        if (!projectModal || !data) return;

        pmCurrentData = data;
        pmLastTrigger = triggerEl || null;

        if (pmImg) {
            pmImg.src = data.img;
            pmImg.alt = data.caption;
        }
        if (pmCategory) pmCategory.textContent = data.category;
        if (pmRole) pmRole.textContent = data.role;
        if (pmTitle) pmTitle.textContent = data.title;
        if (pmDesc) pmDesc.textContent = data.desc;
        if (pmFeatCount) pmFeatCount.textContent = data.features.length + ' Fitur';

        if (pmFeatures) {
            pmFeatures.innerHTML = '';
            data.features.forEach(function (feat) {
                var li = document.createElement('li');
                li.className = 'flex items-start gap-2';
                var dot = document.createElement('span');
                dot.className = 'w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0 mt-2';
                var text = document.createElement('span');
                text.textContent = feat;
                li.appendChild(dot);
                li.appendChild(text);
                pmFeatures.appendChild(li);
            });
        }

        if (pmTech) {
            pmTech.innerHTML = '';
            data.techStack.forEach(function (tech) {
                var badge = document.createElement('span');
                badge.className = 'px-2.5 py-1 rounded-md bg-sky-400/10 border border-sky-400/25 text-sky-200 text-xs font-mono font-medium';
                badge.textContent = tech;
                pmTech.appendChild(badge);
            });
        }

        if (pmLive) {
            if (data.liveUrl) {
                pmLive.href = data.liveUrl;
                pmLive.classList.remove('hidden');
            } else {
                pmLive.href = '#';
                pmLive.classList.add('hidden');
            }
        }
        if (pmGithub && data.githubUrl) {
            pmGithub.href = data.githubUrl;
        }

        var panel = projectModal.querySelector('.project-modal-panel');
        if (panel) panel.scrollTop = 0;

        projectModal.classList.remove('hidden');
        projectModal.classList.add('flex');
        requestAnimationFrame(function () {
            projectModal.classList.add('modal-open');
        });
        document.documentElement.classList.add('modal-scroll-lock');
        document.body.classList.add('modal-scroll-lock');
        if (window.__lenis) window.__lenis.stop();
        if (panel) {
            panel.focus({ preventScroll: true });
        } else if (pmClose) {
            pmClose.focus();
        }
    }

    function closeProjectModal() {
        if (!projectModal || projectModal.classList.contains('hidden')) return;
        projectModal.classList.remove('modal-open');
        setTimeout(function () {
            projectModal.classList.add('hidden');
            projectModal.classList.remove('flex');
            if (!lightbox || lightbox.classList.contains('hidden')) {
                document.documentElement.classList.remove('modal-scroll-lock');
                document.body.classList.remove('modal-scroll-lock');
                if (window.__lenis) window.__lenis.start();
            }
            if (pmLastTrigger) pmLastTrigger.focus();
        }, 220);
    }

    /* Isolate wheel & touchmove inside #project-modal from Lenis & window scroll */
    if (projectModal) {
        var pmPanel = projectModal.querySelector('.project-modal-panel');
        if (pmPanel) {
            pmPanel.addEventListener('wheel', function (e) {
                e.stopPropagation();
            }, { passive: true });
            pmPanel.addEventListener('touchmove', function (e) {
                e.stopPropagation();
            }, { passive: true });
        }
        // Forward backdrop wheel events to the scrollable modal panel seamlessly
        projectModal.addEventListener('wheel', function (e) {
            if (!pmPanel) return;
            if (e.target === projectModal) {
                e.preventDefault();
                pmPanel.scrollTop += e.deltaY;
            }
            e.stopPropagation();
        }, { passive: false });
    }

    document.querySelectorAll('.project-detail-trigger').forEach(function (btn) {
        btn.addEventListener('click', function () {
            openProjectModal(btn.getAttribute('data-project-id'), btn);
        });
    });
    if (pmClose) pmClose.addEventListener('click', closeProjectModal);
    if (pmCloseBottom) pmCloseBottom.addEventListener('click', closeProjectModal);
    if (projectModal) {
        projectModal.addEventListener('click', function (e) {
            if (e.target === projectModal) closeProjectModal();
        });
    }
    if (pmZoom) {
        pmZoom.addEventListener('click', function () {
            if (!pmCurrentData) return;
            var imgSrc = pmCurrentData.img;
            var cap = pmCurrentData.caption;
            closeProjectModal();
            setTimeout(function () {
                openLightboxDirect(imgSrc, cap);
            }, 240);
        });
    }

    /* ---------- One-Click Copy Email & Toast Notification ---------- */
    var copyEmailBtn = document.getElementById('copy-email-btn');
    var copyToast = document.getElementById('copy-toast');
    var copyToastText = document.getElementById('copy-toast-text');
    var toastTimer = null;
    var btnTimer = null;

    function showCopyToast(message) {
        if (!copyToast) return;
        if (copyToastText) copyToastText.textContent = message;
        copyToast.classList.add('toast-visible');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            copyToast.classList.remove('toast-visible');
        }, 2600);
    }

    function copyTextToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).catch(function () {
                return fallbackCopy(text);
            });
        }
        return Promise.resolve(fallbackCopy(text));
    }

    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', function () {
            var email = copyEmailBtn.getAttribute('data-email') || 'rajasuryaxinaga060604@gmail.com';
            if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
                navigator.clipboard.writeText(email).catch(function () {
                    fallbackCopy(email);
                });
            } else {
                fallbackCopy(email);
            }

            var copyIcon = copyEmailBtn.querySelector('.copy-icon');
            var checkIcon = copyEmailBtn.querySelector('.check-icon');
            var copyLabel = copyEmailBtn.querySelector('.copy-label');

            if (copyIcon) copyIcon.classList.add('hidden');
            if (checkIcon) checkIcon.classList.remove('hidden');
            if (copyLabel) copyLabel.textContent = 'Email tersalin!';
            copyEmailBtn.classList.add('border-emerald-500/40', 'bg-emerald-500/15', 'text-emerald-300');

            showCopyToast('Email tersalin! (' + email + ')');

            if (btnTimer) clearTimeout(btnTimer);
            btnTimer = setTimeout(function () {
                if (copyIcon) copyIcon.classList.remove('hidden');
                if (checkIcon) checkIcon.classList.add('hidden');
                if (copyLabel) copyLabel.textContent = 'Copy Email';
                copyEmailBtn.classList.remove('border-emerald-500/40', 'bg-emerald-500/15', 'text-emerald-300');
            }, 2400);
        });
    }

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

    function openLightboxDirect(src, caption) {
        if (!lightbox || !src) return;
        lbImages = [src];
        if (lbCaption) lbCaption.textContent = caption || '';
        lbIndex = 0;
        lbRender();
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
        if (window.__lenis) window.__lenis.stop();
        var closeBtn = document.getElementById('lb-close');
        if (closeBtn) closeBtn.focus();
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
        if (window.__lenis) window.__lenis.stop();
        var closeBtn = document.getElementById('lb-close');
        if (closeBtn) closeBtn.focus();
    }
    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
        if (window.__lenis) window.__lenis.start();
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
        if (e.key === 'Escape') {
            if (projectModal && !projectModal.classList.contains('hidden')) {
                closeProjectModal();
                return;
            }
            if (lightbox && !lightbox.classList.contains('hidden')) {
                closeLightbox();
            }
            return;
        }
        if (!lightbox || lightbox.classList.contains('hidden')) return;
        if (e.key === 'ArrowLeft' && lbImages.length > 1) lbStep(-1);
        if (e.key === 'ArrowRight' && lbImages.length > 1) lbStep(1);
    });
});
