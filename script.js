document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. LOADING SCREEN CONTROLLER
    // ==========================================
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => loader.style.display = 'none', 600);
            }, 1000); // Guarantees execution initialization window
        });
    }

    // ==========================================
    // 2. HARDWARE SMOOTH CURSOR TRACKING
    // ==========================================
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');

    if (cursor && cursorDot && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
        });

        // Add visual tracking scales over target nodes
        const clickables = document.querySelectorAll('a, button, .glass-card, .nav-toggle');
        clickables.forEach(node => {
            node.addEventListener('mouseenter', () => {
                cursor.style.width = '50px';
                cursor.style.height = '50px';
                cursor.style.backgroundColor = 'rgba(139, 92, 246, 0.08)';
                cursor.style.borderColor = '#8b5cf6';
            });
            node.addEventListener('mouseleave', () => {
                cursor.style.width = '32px';
                cursor.style.height = '32px';
                cursor.style.backgroundColor = 'transparent';
                cursor.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            });
        });
    }

    // ==========================================
    // 3. SCROLL SYSTEMS & STICKY NAVIGATION UI
    // ==========================================
    const navbar = document.querySelector('.navbar');
    const progressBar = document.querySelector('.scroll-progress');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Progress Fill
        if (progressBar && docHeight > 0) {
            const progressPct = (scrollY / docHeight) * 100;
            progressBar.style.width = `${progressPct}%`;
        }

        // Nav Glass Blurs
        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Active Spies
        let activeId = '';
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 160;
            const secHeight = sec.offsetHeight;
            if (scrollY >= secTop && scrollY < secTop + secHeight) {
                activeId = sec.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${activeId}`) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================
    // 4. MOBILE DRAWER INTERACTION MECHANICS
    // ==========================================
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navLinks.classList.toggle('active');
        });

        // Auto collapse drawer on mobile item navigation
        document.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navLinks.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 5. ASYNC TYPEWRITER SUBSYSTEM
    // ==========================================
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const wordsArray = JSON.parse(typewriterElement.getAttribute('data-words'));
        let wordIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        let delayTimer = 120;

        function processTypeCycle() {
            const currentString = wordsArray[wordIdx];
            
            if (isDeleting) {
                typewriterElement.textContent = currentString.substring(0, charIdx - 1);
                charIdx--;
                delayTimer = 60; // Faster deleting
            } else {
                typewriterElement.textContent = currentString.substring(0, charIdx + 1);
                charIdx++;
                delayTimer = 120;
            }

            if (!isDeleting && charIdx === currentString.length) {
                delayTimer = 2000; // Hold full word
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                wordIdx = (wordIdx + 1) % wordsArray.length;
                delayTimer = 400; // Gap before typing next word
            }

            setTimeout(processTypeCycle, delayTimer);
        }
        
        // Init typewriter execution loop
        setTimeout(processTypeCycle, 1200);
    }

    // ==========================================
    // 6. HIGH-PERFORMANCE INTERSECTION OBSERVER
    // ==========================================
    const revealTargets = document.querySelectorAll('.scroll-reveal');
    const skillsSection = document.getElementById('skills');

    const ioConfiguration = {
        root: null,
        threshold: 0.12,
        rootMargin: '0px'
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Specific action loop checking if targeted element matches metric card section
                if (entry.target.id === 'skills') {
                    skillsSection.classList.add('animated');
                }
                observer.unobserve(entry.target);
            }
        });
    }, ioConfiguration);

    revealTargets.forEach(target => sectionObserver.observe(target));
    if (skillsSection) sectionObserver.observe(skillsSection);

    // ==========================================
    // 7. DYNAMIC REFLEXIVE MOUSE GLOW OVERLAYS
    // ==========================================
    const interactiveCards = document.querySelectorAll('.glass-card');
    interactiveCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const cardRect = card.getBoundingClientRect();
            const xCoord = e.clientX - cardRect.left;
            const yCoord = e.clientY - cardRect.top;

            // Injects dynamic tracking positional variables back into runtime memory layout structures
            card.style.setProperty('--mouse-x', `${xCoord}px`);
            card.style.setProperty('--mouse-y', `${yCoord}px`);
        });
    });
});