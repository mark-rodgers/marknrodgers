/* ==========================================================================
   PORTFOLIO INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initSkillsFilter();
    initProjectsFilter();
    initContactForm();
    initScrollReveal();
});

/* ==========================================================================
   THEME TOGGLE SYSTEM (Day DBA / Night Dev)
   ========================================================================== */
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Determine initial theme
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        // Smart theme defaulting: DBA by day, Dev by night!
        // 6:00 PM (18) to 6:00 AM (6) defaults to Night (Dev) Mode.
        const hour = new Date().getHours();
        const isNightTime = hour < 6 || hour >= 18;
        const defaultTheme = isNightTime ? 'night-mode' : 'day-mode';
        
        console.log(`Smart Theme Selector: Current hour is ${hour}. Defaulting to ${isNightTime ? 'Night Dev' : 'Day DBA'} mode.`);
        setTheme(defaultTheme);
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('day-mode')) {
            setTheme('night-mode');
        } else {
            setTheme('day-mode');
        }
    });

    function setTheme(themeName) {
        if (themeName === 'night-mode') {
            body.classList.remove('day-mode');
            body.classList.add('night-mode');
            localStorage.setItem('theme', 'night-mode');
        } else {
            body.classList.remove('night-mode');
            body.classList.add('day-mode');
            localStorage.setItem('theme', 'day-mode');
        }
    }
}

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu
    mobileNavToggle.addEventListener('click', () => {
        mobileNavToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileNavToggle.contains(e.target) && navMenu.classList.contains('active')) {
            mobileNavToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/* ==========================================================================
   SKILLS FILTER
   ========================================================================== */
function initSkillsFilter() {
    const tabButtons = document.querySelectorAll('.skills-tabs .tab-btn');
    const skillCards = document.querySelectorAll('.skills-grid .skill-card');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button state
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');

            const filterValue = button.id; // tab-all, tab-dba, tab-dev

            skillCards.forEach(card => {
                // Remove any current filtering transition states
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                
                setTimeout(() => {
                    if (filterValue === 'tab-all') {
                        card.style.display = 'flex';
                    } else if (filterValue === 'tab-dba' && card.classList.contains('dba')) {
                        card.style.display = 'flex';
                    } else if (filterValue === 'tab-dev' && card.classList.contains('dev')) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                    
                    // Trigger fade in animation
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                }, 300);
            });
        });
    });
}

/* ==========================================================================
   PROJECTS FILTER
   ========================================================================== */
function initProjectsFilter() {
    const filterButtons = document.querySelectorAll('.projects-filter-bar .filter-btn');
    const projectCards = document.querySelectorAll('.projects-grid .project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active filter button state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all') {
                        card.style.display = 'flex';
                    } else if (card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }

                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                }, 300);
            });
        });
    });
}

/* ==========================================================================
   CONTACT FORM VALIDATION & INTERACTION
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const statusMsg = document.getElementById('form-status');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Reset status state
        statusMsg.style.display = 'none';
        statusMsg.className = 'form-status-msg';

        let isValid = true;
        
        // Validate each form group
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            const input = group.querySelector('input, textarea');
            if (!input) return;

            // Simple validation check
            let inputValid = true;
            if (input.required && !input.value.trim()) {
                inputValid = false;
            } else if (input.type === 'email' && input.value.trim()) {
                // Email format check
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(input.value.trim())) {
                    inputValid = false;
                }
            }

            if (!inputValid) {
                group.classList.add('invalid');
                isValid = false;
            } else {
                group.classList.remove('invalid');
            }
        });

        // Add input listeners to clear errors on change
        form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('invalid');
            });
        });

        if (!isValid) return;

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        try {
            // Simulate transmission latency (1.5 seconds)
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Set success output
            statusMsg.classList.add('success');
            statusMsg.textContent = 'Message successfully transmitted to Mark. Thank you!';
            
            // Reset fields
            form.reset();
            
        } catch (error) {
            statusMsg.classList.add('error');
            statusMsg.textContent = 'Transmission failed. Please attempt again later or contact me directly.';
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

/* ==========================================================================
   SCROLL REVEAL EFFECTS
   ========================================================================== */
function initScrollReveal() {
    // Add scroll reveal observer to sections and cards for subtle fade-in-up animations
    const revealElements = [
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.about-grid > *'),
        ...document.querySelectorAll('.skill-card'),
        ...document.querySelectorAll('.project-card'),
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.contact-grid > *')
    ];

    // Apply base reveal styles in JS to avoid flash if JS is disabled
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });
}
