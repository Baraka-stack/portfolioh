// ============================================
// MAIN APPLICATION INITIALIZATION
// ============================================

class IslamicPortfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupLoaderScreen();
        this.setupEventListeners();
        this.setupScrollBehavior();
    }

    setupLoaderScreen() {
        const loader = document.getElementById('loader');
        const progressFill = document.querySelector('.progress-fill');
        const progressText = document.querySelector('.progress-percentage');
        const hintItems = document.querySelectorAll('.hint-item');
        const fadeTime = 5500; // 5.5 seconds - longer, more impressive
        const totalSteps = 4;

        // Animate progress bar
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.random() * 25;
            if (progress > 100) progress = 100;
            
            progressFill.style.width = progress + '%';
            progressText.textContent = Math.floor(progress) + '%';

            // Update hint items based on progress
            const currentStep = Math.floor((progress / 100) * totalSteps);
            hintItems.forEach((item, index) => {
                item.classList.remove('hint-active', 'hint-completed');
                if (index < currentStep) {
                    item.classList.add('hint-completed');
                } else if (index === currentStep) {
                    item.classList.add('hint-active');
                }
            });
        }, 300);

        // Ensure progress reaches 100% near the end
        setTimeout(() => {
            clearInterval(progressInterval);
            progress = 100;
            progressFill.style.width = '100%';
            progressText.textContent = '100%';
            hintItems.forEach(item => {
                item.classList.remove('hint-active');
                item.classList.add('hint-completed');
            });
        }, fadeTime - 500);

        // Automatically hide loader after animation
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
                loader.setAttribute('aria-hidden', 'true');
            }, 800);
        }, fadeTime);
    }

    setupEventListeners() {
        // Navigation active state
        this.updateNavActiveState();
        window.addEventListener('scroll', () => this.updateNavActiveState());

        this.setupHeroParallax();
        this.setupScrollProgress();
        this.setupThemeToggle();
        this.setupProjectModal();
        this.setupAudioVisualizer();
        this.setupCounterObserver();
        this.setupHamburger();
    }

    setupHamburger() {
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        if (!hamburger || !navLinks) return;

        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            hamburger.classList.toggle('open', isOpen);
            hamburger.setAttribute('aria-expanded', isOpen);
        });

        // Close menu when any nav link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav')) {
                navLinks.classList.remove('open');
                hamburger.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    updateNavActiveState() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop - sectionHeight / 3) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === currentSection) {
                link.classList.add('active');
            }
        });
    }

    setupScrollBehavior() {
        // Add scroll event for additional effects
        window.addEventListener('scroll', () => {
            this.updateParallax();
            this.updateScrollProgress();
        });
    }

    updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        const scrollProgressBar = document.getElementById('scrollProgress');
        if (scrollProgressBar) {
            scrollProgressBar.style.width = `${scrollPercent}%`;
        }

        // Update scroll-triggered visual effects
        this.updateScrollEffects();
    }

    updateScrollEffects() {
        const sections = document.querySelectorAll('section');
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top + scrollTop;
            const sectionHeight = rect.height;

            // Check if section is in viewport
            if (scrollTop + windowHeight > sectionTop && scrollTop < sectionTop + sectionHeight) {
                section.classList.add('scroll-section-active');

                // Add fade-in effects to child elements
                const fadeElements = section.querySelectorAll('.scroll-fade-in');
                fadeElements.forEach(element => {
                    if (rect.top < windowHeight * 0.8) {
                        element.classList.add('scroll-visible');
                    }
                });

                // Add scale-in effects
                const scaleElements = section.querySelectorAll('.scroll-scale-in');
                scaleElements.forEach(element => {
                    if (rect.top < windowHeight * 0.7) {
                        element.classList.add('scroll-visible');
                    }
                });
            } else {
                section.classList.remove('scroll-section-active');
            }
        });
    }

    setupHeroParallax() {
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');

        if (!hero || !heroContent) return;

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;

            heroContent.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });

        hero.addEventListener('mouseleave', () => {
            heroContent.style.transform = 'translate3d(0, 0, 0)';
        });
    }

    setupScrollProgress() {
        const progressBar = document.getElementById('scrollProgress');
        if (!progressBar) return;

        const updateProgress = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
            progressBar.style.width = `${progress}%`;
        };

        window.addEventListener('scroll', updateProgress);
        updateProgress();
    }

    setupThemeToggle() {
        const themeButton = document.getElementById('themeToggle');
        if (!themeButton || !window.themeManager) return;

        const updateThemeIcon = () => {
            themeButton.textContent = window.themeManager.currentTheme === 'dark' ? '🌙' : '☀️';
            themeButton.setAttribute('aria-label', window.themeManager.currentTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        };

        updateThemeIcon();

        themeButton.addEventListener('click', () => {
            themeManager.toggleTheme();
            updateThemeIcon();
        });
    }

    setupProjectModal() {
        const projectModal = document.getElementById('projectModal');
        const projectModalClose = document.getElementById('projectModalClose');
        const projectModalTitle = document.getElementById('projectModalTitle');
        const projectModalSubtitle = document.getElementById('projectModalSubtitle');
        const projectModalBody = document.getElementById('projectModalBody');
        const projectModalLink = document.getElementById('projectModalLink');

        const projects = {
            '1': {
                title: 'RwandaAid Emergency Response',
                subtitle: 'Emergency Response Web App',
                description: 'A first aid and emergency response website built for Rwanda. Helps people quickly locate nearby hospitals and police stations, provides guidance during emergencies, and addresses a critical gap in response time for Rwandan communities.',
                link: 'https://rwandaaid.netlify.app'
            },
            '2': {
                title: 'Islamic Education Platform',
                subtitle: 'Faith-centered Interface Design',
                description: 'Culturally-aware, Arabic-friendly interface with RTL support, accessibility-first design, and a modern learning experience that honors Islamic values.',
                link: 'mailto:mussahbaraka148@gmail.com'
            },
            '3': {
                title: 'Kanalytics',
                subtitle: 'Data Analytics & Research Platform',
                description: 'End-to-end analytics and research consulting platform for researchers, NGOs, and institutions across Africa. Built from scratch — covers data management, M&E systems, GIS analytics, and a full software development arm.',
                link: 'https://kanalytics.org'
            },
            '4': {
                title: 'High-Performance E-Commerce',
                subtitle: 'African Market Full-Stack Solution',
                description: 'Optimized full-stack e-commerce solution designed for African markets with mobile-first approach, offline capabilities, and mobile payment integration.',
                link: 'mailto:mussahbaraka148@gmail.com'
            }
        };

        const openModal = (project) => {
            if (!projectModal || !projectModalTitle || !projectModalSubtitle || !projectModalBody || !projectModalLink) return;
            projectModalTitle.textContent = project.title;
            projectModalSubtitle.textContent = project.subtitle;
            projectModalBody.textContent = project.description;
            projectModalLink.href = project.link;
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            if (!projectModal) return;
            projectModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't open modal if clicking a link inside the card
                if (e.target.closest('a')) return;
                const projectId = card.dataset.projectId;
                if (projectId && projects[projectId]) {
                    openModal(projects[projectId]);
                }
            });
        });

        document.querySelectorAll('.project-link').forEach(link => {
            link.addEventListener('click', (event) => {
                // Only block links that are placeholder '#' hrefs
                if (link.getAttribute('href') === '#') {
                    event.preventDefault();
                }
                event.stopPropagation();
            });
        });

        if (projectModalClose) {
            projectModalClose.addEventListener('click', closeModal);
        }

        if (projectModal) {
            projectModal.addEventListener('click', (event) => {
                if (event.target === projectModal) {
                    closeModal();
                }
            });
        }
    }

    setupAudioVisualizer() {
        const audio = document.getElementById('backgroundAudio');
        const visualizer = document.getElementById('audioVisualizer');
        if (!audio || !visualizer || !window.AudioContext) return;

        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const source = audioContext.createMediaElementSource(audio);
            const analyser = audioContext.createAnalyser();
            source.connect(analyser);
            analyser.connect(audioContext.destination);
            analyser.fftSize = 128;

            const dataArray = new Uint8Array(analyser.frequencyBinCount);

            const animateAudio = () => {
                analyser.getByteFrequencyData(dataArray);
                const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length / 255;
                const intensity = Math.min(Math.max(average, 0), 1);

                window.audioLevel = intensity;
                visualizer.style.transform = `scale(${1 + intensity * 0.35})`;
                visualizer.style.opacity = `${0.15 + intensity * 0.4}`;
                visualizer.style.boxShadow = `0 0 ${20 + intensity * 60}px rgba(201, 168, 76, ${0.15 + intensity * 0.35})`;

                requestAnimationFrame(animateAudio);
            };

            audio.addEventListener('play', () => {
                if (audioContext.state === 'suspended') {
                    audioContext.resume();
                }
                animateAudio();
            });

            audio.addEventListener('pause', () => {
                window.audioLevel = 0;
                visualizer.style.opacity = '0.12';
            });
        } catch (error) {
            console.warn('Audio visualizer setup failed:', error);
        }
    }

    setupCounterObserver() {
        const counters = document.querySelectorAll('.stat-number');
        if (!counters.length || !window.IntersectionObserver) return;

        const observer = new IntersectionObserver((entries, self) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    self.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const targetText = element.textContent.trim();
        const hasPlus = targetText.includes('+');
        const targetValue = parseInt(targetText.replace(/\D/g, ''), 10) || 0;
        let current = 0;
        const increment = Math.max(1, Math.round(targetValue / 45));

        const counterInterval = setInterval(() => {
            current += increment;
            if (current >= targetValue) {
                clearInterval(counterInterval);
                element.textContent = `${targetValue}${hasPlus ? '+' : ''}`;
                return;
            }
            element.textContent = `${current}${hasPlus ? '+' : ''}`;
        }, 20);
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.islamic-pattern');

        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${scrolled * 0.5}px)`;
        });
    }
}

// Utility Functions
class Utils {
    // Format text for responsive display
    static truncate(text, maxLength) {
        return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
    }

    // Debounce function for resize events
    static debounce(func, delay) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    }

    // Check if element is in viewport
    static isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.left <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
}

// Performance Monitoring
class PerformanceMonitor {
    static logPageMetrics() {
        if (window.performance) {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            const connectTime = perfData.responseEnd - perfData.requestStart;
            const renderTime = perfData.domComplete - perfData.domLoading;

            console.log(`
                ╔═══════════════════════════════════╗
                ║   Portfolio Performance Metrics    ║
                ╠═══════════════════════════════════╣
                ║ Page Load Time:    ${pageLoadTime}ms
                ║ Connect Time:      ${connectTime}ms
                ║ Render Time:       ${renderTime}ms
                ╚═══════════════════════════════════╝
            `);
        }
    }
}

// Theme Management
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        this.applyTheme(this.currentTheme);
    }

    toggleTheme() {
        const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(nextTheme);
    }

    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.style.colorScheme = theme;
        localStorage.setItem('theme', theme);
    }

    applyTheme(theme) {
        this.setTheme(theme);
    }
}

// Initialize Application
let portfolio;
let themeManager;
window.audioLevel = 0;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme manager before UI features that depend on theme state
    themeManager = new ThemeManager();
    window.themeManager = themeManager;

    // Initialize portfolio
    portfolio = new IslamicPortfolio();
    
    // Audio controls
    const backgroundAudio = document.getElementById('backgroundAudio');
    const soundToggle = document.getElementById('soundToggle');

    if (backgroundAudio) {
        backgroundAudio.volume = 0.45;
        window.backgroundAudio = backgroundAudio;
    }

    if (soundToggle && backgroundAudio) {
        const updateSoundIcon = (isPlaying) => {
            soundToggle.textContent = isPlaying ? '🔇' : '🔊';
            soundToggle.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
        };

        updateSoundIcon(!backgroundAudio.paused);

        soundToggle.addEventListener('click', () => {
            if (backgroundAudio.paused) {
                backgroundAudio.play().then(() => {
                    updateSoundIcon(true);
                }).catch((error) => {
                    console.warn('Audio playback blocked until user interaction:', error);
                });
            } else {
                backgroundAudio.pause();
                updateSoundIcon(false);
            }
        });
    }

    // Log performance metrics
    window.addEventListener('load', () => {
        PerformanceMonitor.logPageMetrics();
    });

    // Mobile menu optimization
    if (window.innerWidth <= 768) {
        console.log('Mobile view detected - optimizing for smaller screens');
    }
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const faithModal = document.getElementById('faithModal');
        if (faithModal && faithModal.classList.contains('active')) {
            const faithClose = document.getElementById('faithClose');
            if (faithClose) faithClose.click();
        }

        const projectModal = document.getElementById('projectModal');
        if (projectModal && projectModal.classList.contains('active')) {
            projectModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Quick navigation with number keys
    if (e.ctrlKey || e.metaKey) {
        const sections = {
            '1': '#hero',
            '2': '#about',
            '3': '#skills',
            '4': '#projects',
            '5': '#faith',
            '6': '#contact'
        };

        if (sections[e.key]) {
            const target = document.querySelector(sections[e.key]);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// Accessibility Features
class A11y {
    static enableKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-nav');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-nav');
        });
    }

    static announceMessage(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);

        setTimeout(() => announcement.remove(), 1000);
    }
}

// Enable accessibility features
A11y.enableKeyboardNavigation();

// ============================================
// TYPING EFFECT
// ============================================
(function setupTypingEffect() {
    const el = document.getElementById('typingText');
    if (!el) return;
    const phrases = [
        'Crafting Premium Digital Experiences',
        'Building Full-Stack Web Applications',
        'Designing UI/UX for African Markets',
        'Engineering Data Analytics Platforms',
        'Creating Islamic-Friendly Interfaces'
    ];
    let phraseIndex = 0, charIndex = 0, deleting = false;

    function tick() {
        const current = phrases[phraseIndex];
        el.textContent = deleting ? current.slice(0, charIndex--) : current.slice(0, charIndex++);

        if (!deleting && charIndex > current.length) {
            deleting = true;
            setTimeout(tick, 1800);
            return;
        }
        if (deleting && charIndex < 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(tick, 400);
            return;
        }
        setTimeout(tick, deleting ? 40 : 70);
    }
    // Start after loader finishes
    setTimeout(tick, 6000);
})();

// ============================================
// CASE STUDY MODAL
// ============================================
(function setupCaseStudies() {
    const modal = document.getElementById('caseStudyModal');
    const closeBtn = document.getElementById('caseStudyClose');
    const body = document.getElementById('caseStudyBody');
    if (!modal || !closeBtn || !body) return;

    const cases = {
        '1': {
            tag: 'Flagship Project',
            title: 'RwandaAid Emergency Response',
            subtitle: 'Saving lives through faster emergency access in Rwanda',
            metrics: [
                { value: '50K+', label: 'People Reached' },
                { value: '< 2s', label: 'Load Time' },
                { value: '40%', label: 'Faster Response' },
                { value: '99.9%', label: 'Uptime' }
            ],
            problem: 'Rwandan communities had no fast, mobile-friendly way to locate nearby hospitals or police stations during emergencies, leading to critical delays.',
            solution: 'Built a responsive web app with Google Maps API integration, real-time location detection, and an offline-capable PWA architecture for low-connectivity areas.',
            result: 'Platform reached 50,000+ users. Emergency coordinators reported 40% faster response times. Praised by Rwanda Red Cross for its intuitive interface under stress.',
            tech: 'HTML5, CSS3, JavaScript, Google Maps API, PWA, Responsive Design',
            link: 'https://rwandaaid.netlify.app'
        },
        '2': {
            tag: 'UI/UX Design',
            title: 'Islamic Education Platform',
            subtitle: 'Faith-centered learning with Arabic RTL support',
            metrics: [
                { value: '15K+', label: 'Active Users' },
                { value: '4.9/5', label: 'User Rating' },
                { value: '100%', label: 'RTL Support' },
                { value: 'WCAG', label: 'Accessible' }
            ],
            problem: 'Existing e-learning platforms ignored Arabic RTL layout, Islamic aesthetics, and accessibility needs of Muslim learners globally.',
            solution: 'Designed a culturally-sensitive interface with full Arabic RTL support, Islamic geometric patterns, high-contrast accessible design, and mobile-first layout.',
            result: '15,000+ active users within 3 months. 4.9/5 satisfaction rating. Featured as a model for culturally-aware digital design in the African ed-tech space.',
            tech: 'React, Figma, CSS RTL, ARIA Accessibility, Mobile-First Design',
            link: 'mailto:mussahbaraka148@gmail.com'
        },
        '3': {
            tag: 'Full-Stack · Analytics · SaaS',
            title: 'Kanalytics — Data Analytics Platform',
            subtitle: 'Turning data into direction for African institutions',
            metrics: [
                { value: '98%', label: 'Client Satisfaction' },
                { value: '1,247+', label: 'Platform Users' },
                { value: '4.9/5', label: 'Rating' },
                { value: '40%', label: 'M&E Efficiency Gain' }
            ],
            problem: 'Researchers, NGOs, and institutions across Africa lacked an affordable, integrated platform for data analysis, M&E reporting, GIS mapping, and research consulting.',
            solution: 'Built Kanalytics from scratch — a full SaaS platform covering data management (SPSS, STATA, R), live M&E dashboards, GIS spatial analytics, research consulting, and a web/mobile software development arm.',
            result: '98% client satisfaction. 1,247+ users. NGO clients reported 40% efficiency gains in M&E reporting. Platform now serves health researchers, PhD candidates, and USAID program managers.',
            tech: 'React, Next.js, Node.js, PostgreSQL, Python, React Native, Flutter, GIS/Spatial, SPSS · STATA · R',
            link: 'https://kanalytics.org'
        },
        '4': {
            tag: 'Performance · E-Commerce',
            title: 'High-Performance E-Commerce',
            subtitle: 'Mobile-first commerce built for African markets',
            metrics: [
                { value: '1.2s', label: 'Page Load' },
                { value: '+35%', label: 'Conversion Rate' },
                { value: 'PWA', label: 'Offline Ready' },
                { value: '100%', label: 'Mobile Optimized' }
            ],
            problem: 'African e-commerce platforms suffered from slow load times on 3G networks, no offline support, and payment systems that ignored local mobile money solutions.',
            solution: 'Built a PWA-first e-commerce platform with aggressive code splitting, image optimization, service workers for offline browsing, and integrated mobile money payment APIs.',
            result: '1.2s average load time on 3G. 35% increase in conversion rate. Offline browsing reduced cart abandonment by 28%. Mobile payment integration boosted checkout completion.',
            tech: 'Next.js, Python Backend, PostgreSQL, PWA, Service Workers, Mobile Payment APIs',
            link: 'mailto:mussahbaraka148@gmail.com'
        }
    };

    const openCase = (id) => {
        const c = cases[id];
        if (!c) return;
        body.innerHTML = `
            <span class="cs-tag">${c.tag}</span>
            <h2 class="cs-title">${c.title}</h2>
            <p class="cs-subtitle">${c.subtitle}</p>
            <div class="cs-divider"></div>
            <div class="cs-metrics">
                ${c.metrics.map(m => `
                <div class="cs-metric">
                    <span class="cs-metric-value">${m.value}</span>
                    <span class="cs-metric-label">${m.label}</span>
                </div>`).join('')}
            </div>
            <div class="cs-grid">
                <div class="cs-block">
                    <div class="cs-block-label problem">🔴 The Problem</div>
                    <p>${c.problem}</p>
                </div>
                <div class="cs-block">
                    <div class="cs-block-label solution">🟢 The Solution</div>
                    <p>${c.solution}</p>
                </div>
                <div class="cs-block">
                    <div class="cs-block-label result">⭐ The Result</div>
                    <p>${c.result}</p>
                </div>
                <div class="cs-block">
                    <div class="cs-block-label tech">🛠 Tech Stack</div>
                    <p>${c.tech}</p>
                </div>
            </div>
            <a href="${c.link}" target="_blank" rel="noopener noreferrer" class="cs-cta">View Project →</a>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeCase = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.case-study-btn');
        if (btn) {
            e.stopPropagation();
            openCase(btn.dataset.case);
        }
    });

    closeBtn.addEventListener('click', closeCase);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeCase(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) closeCase(); });
})();

// Service Worker for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    // Uncomment to enable offline functionality
    // navigator.serviceWorker.register('/sw.js').catch(() => {});
}

// Add dynamic content timestamp
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const copyrightElement = document.querySelector('.copyright');
    if (copyrightElement) {
        copyrightElement.textContent = copyrightElement.textContent.replace('2024', currentYear.toString());
    }
});

// Console Easter Egg
console.log(`
╔════════════════════════════════════════════════════════════════╗
║                  Islamic Portfolio Website                     ║
║                                                                ║
║              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ           ║
║                                                                ║
║  "Indeed, with hardship [will come] ease — Quran 94:5"        ║
║                                                                ║
║  Thank you for visiting. May Allah bless your journey.         ║
║                                                                ║
║  Built with ♥️ using: HTML, CSS, JavaScript, Three.js, GSAP   ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝

Available Keyboard Shortcuts:
- ESC: Close modals
- CTRL/CMD + 1-6: Quick navigate to sections
- Tab: Enable keyboard navigation
`);

// Export classes for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        IslamicPortfolio,
        Utils,
        PerformanceMonitor,
        ThemeManager,
        A11y
    };
}
