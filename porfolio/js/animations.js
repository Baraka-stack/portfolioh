// ============================================
// GSAP ANIMATIONS & SCROLL TRIGGERS
// ============================================

gsap.registerPlugin(ScrollTrigger);

// Prevent animations from running during loader
function setupScrollAnimations() {
    // Wait for loader to finish, then run animations immediately
    setTimeout(() => {
        animateAboutSection();
        animateSkillsSection();
        animateTimelineSection();
        animateProjectsSection();
        animateFaithSection();
        animateContactSection();
        setupParallaxEffects();
    }, 3300);
}

// About Section Animations
function animateAboutSection() {
    const aboutSection = document.querySelector('.about');
    
    // Scroll-triggered section entrance with dramatic effect
    ScrollTrigger.create({
        trigger: '.about',
        start: 'top 50%',
        onEnter: () => {
            // Dramatic header reveal
            gsap.to('.about .section-header', {
                opacity: 1,
                duration: 0.6,
                x: 0,
                rotationY: 0,
                ease: 'back.out'
            });
            
            // Hero pattern color shift to gold/morph theme
            const heroPattern = document.querySelector('.hero-pattern');
            if (heroPattern) {
                gsap.to(heroPattern, {
                    filter: 'hue-rotate(-30deg) brightness(1.2)',
                    duration: 1.2,
                    ease: 'power2.inOut'
                });
            }
        },
        once: true
    });

    // Animate section header with 3D perspective
    gsap.from('.about .section-header', {
        opacity: 0,
        y: 50,
        rotationX: 45,
        transformOrigin: '50% 50% 0',
        duration: 0.8,
        ease: 'back.out'
    });

    // Animate text reveals with stagger
    const revealTexts = document.querySelectorAll('.reveal-text');
    revealTexts.forEach((text, index) => {
        gsap.to(text, {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.6,
            delay: index * 0.12,
            ease: 'power2.out'
        });
    });

    // Animate stat cards with flip effect
    gsap.to('.stat-card', {
        opacity: 1,
        y: 0,
        rotationY: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'back.out',
        transformOrigin: '50% 50%'
    });

    // Stat card hover effect with 3D lift
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                boxShadow: '0 20px 60px rgba(201, 168, 76, 0.5)',
                y: -8,
                duration: 0.3,
                overwrite: 'auto'
            });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                boxShadow: '0 0 0 rgba(201, 168, 76, 0)',
                y: 0,
                duration: 0.3,
                overwrite: 'auto'
            });
        });
    });
}

// Skills Section Animations
function animateSkillsSection() {
    const skillsSection = document.querySelector('.skills');

    // Scroll-triggered section entrance
    ScrollTrigger.create({
        trigger: '.skills',
        start: 'top 50%',
        onEnter: () => {
            // Header slides in with rotation
            gsap.to('.skills .section-header', {
                opacity: 1,
                duration: 0.7,
                x: 0,
                rotationZ: 0,
                ease: 'elastic.out(1, 0.5)'
            });
            
            // Hero pattern rotates and brightens
            const heroPattern = document.querySelector('.hero-pattern');
            if (heroPattern) {
                gsap.to(heroPattern, {
                    filter: 'hue-rotate(120deg) brightness(1.15) saturate(1.3)',
                    rotation: 45,
                    duration: 1.5,
                    ease: 'power2.inOut'
                });
            }
        },
        once: true
    });

    // Section header with X-axis rotation entry
    gsap.from('.skills .section-header', {
        opacity: 0,
        y: 50,
        rotationX: -45,
        duration: 0.8,
        ease: 'back.out'
    });

    // Skill cards with scale and stagger
    gsap.to('.skill-card', {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out'
    });

    // Skill card glow on hover with scale
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                boxShadow: '0 0 40px rgba(29, 185, 84, 0.6)',
                scale: 1.05,
                duration: 0.3,
                overwrite: 'auto'
            });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                boxShadow: '0 0 0 rgba(29, 185, 84, 0)',
                scale: 1,
                duration: 0.3,
                overwrite: 'auto'
            });
        });
    });
}

// Timeline Section Animations
function animateTimelineSection() {
    const timelineSection = document.querySelector('.timeline');
    if (!timelineSection) return;

    // Scroll-triggered section entrance
    ScrollTrigger.create({
        trigger: '.timeline',
        start: 'top 50%',
        onEnter: () => {
            // Hero pattern creates a spiral effect
            const heroPattern = document.querySelector('.hero-pattern');
            if (heroPattern) {
                gsap.to(heroPattern, {
                    filter: 'hue-rotate(240deg) brightness(1.1)',
                    rotation: 180,
                    duration: 1.5,
                    ease: 'power2.inOut'
                });
            }
        },
        once: true
    });

    // Timeline cards slide in from alternating sides
    gsap.to('.timeline-card', {
        opacity: 1,
        y: 0,
        x: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out'
    });
}

// Projects Section Animations
function animateProjectsSection() {
    const projectsSection = document.querySelector('.projects');

    // Scroll-triggered section entrance with explosive reveal
    ScrollTrigger.create({
        trigger: '.projects',
        start: 'top 50%',
        onEnter: () => {
            // Header explodes into view with scale
            gsap.to('.projects .section-header', {
                opacity: 1,
                duration: 0.6,
                scale: 1,
                y: 0,
                ease: 'back.out'
            });
            
            // Hero pattern becomes intense with blue shift
            const heroPattern = document.querySelector('.hero-pattern');
            if (heroPattern) {
                gsap.to(heroPattern, {
                    filter: 'hue-rotate(280deg) brightness(1.25) saturate(1.5)',
                    rotation: -90,
                    duration: 1.3,
                    ease: 'power2.inOut'
                });
            }
        },
        once: true
    });

    // Section header with dramatic scale entrance
    gsap.from('.projects .section-header', {
        opacity: 0,
        y: 50,
        scale: 0.8,
        duration: 0.8,
        ease: 'back.out'
    });

    // Project cards with perspective depth
    gsap.to('.project-card', {
        opacity: 1,
        y: 0,
        rotationY: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'back.out',
        transformStyle: 'preserve-3d'
    });

    // Project card hover effects with dramatic 3D lift
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                boxShadow: '0 30px 80px rgba(201, 168, 76, 0.4)',
                y: -12,
                scale: 1.02,
                duration: 0.4,
                overwrite: 'auto',
                ease: 'power2.out'
            });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                boxShadow: 'none',
                y: 0,
                scale: 1,
                duration: 0.4,
                overwrite: 'auto',
                ease: 'power2.out'
            });
        });
    });
}

// Faith Section Animations
function animateFaithSection() {
    gsap.from('.faith .section-header', {
        opacity: 0,
        y: 50,
        duration: 0.8
    });
    gsap.from('.faith-trigger', {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        ease: 'back.out'
    });
}

// Contact Section Animations
function animateContactSection() {
    const contactSection = document.querySelector('.contact');

    // Scroll-triggered section entrance with dramatic finale
    ScrollTrigger.create({
        trigger: '.contact',
        start: 'top 50%',
        onEnter: () => {
            // Header reveals with golden glow
            gsap.to('.contact .section-header', {
                opacity: 1,
                duration: 0.8,
                textShadow: '0 0 30px rgba(201, 168, 76, 0.6)',
                scale: 1,
                ease: 'back.out'
            });
            
            // Hero pattern pulses with rainbow glow
            const heroPattern = document.querySelector('.hero-pattern');
            if (heroPattern) {
                gsap.to(heroPattern, {
                    filter: 'hue-rotate(360deg) brightness(1.3) saturate(2)',
                    rotation: 360,
                    duration: 2,
                    ease: 'back.out'
                });
            }
        },
        once: true
    });

    // Section header with glow entrance
    gsap.from('.contact .section-header', {
        opacity: 0,
        y: 50,
        scale: 0.9,
        duration: 0.8,
        ease: 'back.out'
    });

    // Contact intro with reveal
    gsap.from('.contact-intro', {
        opacity: 0,
        y: 30,
        x: -20,
        duration: 0.8,
        delay: 0.2,
        ease: 'power2.out'
    });

    // Contact links with stagger and scale
    gsap.to('.contact-link', {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.08,
        duration: 0.6,
        ease: 'back.out'
    });

    // Contact link hover effects with pulse and glow
    document.querySelectorAll('.contact-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                boxShadow: '0 15px 50px rgba(201, 168, 76, 0.5)',
                scale: 1.08,
                color: '#C9A84C',
                duration: 0.3,
                overwrite: 'auto',
                ease: 'power2.out'
            });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                boxShadow: 'none',
                scale: 1,
                color: 'inherit',
                duration: 0.3,
                overwrite: 'auto',
                ease: 'power2.out'
            });
        });
    });
}

// Parallax Effects
function setupParallaxEffects() {
    // Parallax on sections
    gsap.utils.toArray('.section-container').forEach((container) => {
        gsap.to(container, {
            scrollTrigger: {
                trigger: container,
                start: 'top center',
                end: 'bottom center',
                scrub: 1,
            },
            y: -30,
            ease: 'none'
        });
    });

    // Floating animation for hero pattern
    const heroPattern = document.querySelector('.hero-pattern');
    if (heroPattern) {
        gsap.to(heroPattern, {
            y: 100,
            rotation: 45,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
            }
        });
    }

    // Scroll-triggered 3D scene effects
    setupScrollTriggered3DEffects();
}

function setupScrollTriggered3DEffects() {
    // About section - trigger geometry morphing
    ScrollTrigger.create({
        trigger: '.about',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'about', effect: 'morph' }
            }));
        },
        onEnterBack: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'about', effect: 'morph' }
            }));
        },
        onLeave: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'about' }
            }));
        },
        onLeaveBack: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'about' }
            }));
        }
    });

    // Skills section - trigger particle intensity
    ScrollTrigger.create({
        trigger: '.skills',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'skills', effect: 'particles' }
            }));
        },
        onEnterBack: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'skills', effect: 'particles' }
            }));
        },
        onLeave: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'skills' }
            }));
        },
        onLeaveBack: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'skills' }
            }));
        }
    });

    // Projects section - trigger camera movement
    ScrollTrigger.create({
        trigger: '.projects',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'projects', effect: 'camera' }
            }));
        },
        onEnterBack: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'projects', effect: 'camera' }
            }));
        },
        onLeave: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'projects' }
            }));
        },
        onLeaveBack: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'projects' }
            }));
        }
    });

    // Contact section - trigger lighting effects
    ScrollTrigger.create({
        trigger: '.contact',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'contact', effect: 'lighting' }
            }));
        },
        onEnterBack: () => {
            window.dispatchEvent(new CustomEvent('sectionEnter', {
                detail: { section: 'contact', effect: 'lighting' }
            }));
        },
        onLeave: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'contact' }
            }));
        },
        onLeaveBack: () => {
            window.dispatchEvent(new CustomEvent('sectionLeave', {
                detail: { section: 'contact' }
            }));
        }
    });
}

// Faith Modal Animations
function setupFaithModal() {
    const faithTrigger = document.getElementById('faithTrigger');
    const faithModal = document.getElementById('faithModal');
    const faithClose = document.getElementById('faithClose');

    if (!faithTrigger || !faithModal || !faithClose) return;

    const openFaithModal = () => {
        gsap.set(faithModal, { opacity: 1 });
        faithModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        gsap.to('.faith-card', {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.6,
            delay: 0.1
        });
    };

    const closeFaithModal = () => {
        gsap.to(faithModal, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                faithModal.classList.remove('active');
                gsap.set(faithModal, { opacity: 1 });
                document.body.style.overflow = '';
            }
        });
    };

    faithTrigger.addEventListener('click', openFaithModal);
    faithClose.addEventListener('click', closeFaithModal);

    faithModal.addEventListener('click', (e) => {
        if (e.target === faithModal) closeFaithModal();
    });
}

// Smooth Scroll Navigation
function setupNavigation() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = document.querySelector('.nav')?.offsetHeight || 70;
                const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({ top, behavior: 'smooth' });
            }
            // Close hamburger if open
            const navLinks = document.getElementById('navLinks');
            const hamburger = document.getElementById('hamburger');
            if (navLinks) navLinks.classList.remove('open');
            if (hamburger) { hamburger.classList.remove('open'); hamburger.setAttribute('aria-expanded','false'); }
        });
    });
}

// Custom Cursor Tracking
function setupCustomCursor() {
    const customCursor = document.getElementById('customCursor');
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        gsap.to(customCursor, {
            x: mouseX - 10,
            y: mouseY - 10,
            duration: 0.1,
            overwrite: 'auto'
        });
    });

    document.addEventListener('mouseenter', () => {
        gsap.to(customCursor, {
            opacity: 0.6,
            duration: 0.3
        });
    });

    document.addEventListener('mouseleave', () => {
        gsap.to(customCursor, {
            opacity: 0,
            duration: 0.3
        });
    });

    // Cursor size change on hover
    document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(customCursor, {
                width: 30,
                height: 30,
                duration: 0.3
            });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(customCursor, {
                width: 20,
                height: 20,
                duration: 0.3
            });
        });
    });
}

// Sound Toggle
function setupSoundToggle() {
    // Audio toggle is handled by js/main.js to keep playback control centralized.
}

// Initialize all animations when page loads
document.addEventListener('DOMContentLoaded', () => {
    setupScrollAnimations();
    setupFaithModal();
    setupNavigation();
    setupCustomCursor();
    setupSoundToggle();
    setupScrollProgressTracking();
});

// Handle scroll updates for ScrollTrigger
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// Scroll progress tracking for 3D animations
function setupScrollProgressTracking() {
    let scrollProgress = 0;

    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        // Calculate overall scroll progress (0 to 1)
        const newProgress = Math.min(scrollTop / (docHeight - windowHeight), 1);

        if (Math.abs(newProgress - scrollProgress) > 0.001) {
            scrollProgress = newProgress;

            // Dispatch custom event for 3D scene
            window.dispatchEvent(new CustomEvent('scrollProgressUpdate', {
                detail: { progress: scrollProgress }
            }));
        }
    }

    // Update on scroll
    window.addEventListener('scroll', updateScrollProgress);

    // Update on resize
    window.addEventListener('resize', updateScrollProgress);

    // Initial update
    updateScrollProgress();
}
