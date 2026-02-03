/* ═══════════════════════════════════════════════════════════
   ANIMATIONS.JS — GSAP SCROLL & INTERACTIVE ANIMATIONS
   Maximum motion density with performance protection
   ═══════════════════════════════════════════════════════════ */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, Observer);

// Mobile detection
const isMobile = window.innerWidth <= 768;

// ═══════════════════════════════════════════════════════════
// HERO SECTION — EXPLOSIVE ENTRY
// ═══════════════════════════════════════════════════════════
function animateHero() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    // Characters already have CSS animation, enhance with GSAP
    gsap.to('.name-char', {
        y: '+=5',
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: {
            each: 0.1,
            from: 'start',
            repeat: -1,
            yoyo: true
        }
    });
    
    // Parallax on scroll
    gsap.to('.geometric-shapes', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 200,
        opacity: 0
    });
    
    gsap.to('.hero-content', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -150,
        scale: 0.8,
        opacity: 0
    });
}

// ═══════════════════════════════════════════════════════════
// DESCENT SECTION — CONSTANT MOTION
// ═══════════════════════════════════════════════════════════
function animateDescent() {
    // Parallax walls at different speeds
    gsap.to('.wall-left', {
        scrollTrigger: {
            trigger: '#descent',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -200,
        ease: 'none'
    });
    
    gsap.to('.wall-center', {
        scrollTrigger: {
            trigger: '#descent',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -100,
        ease: 'none'
    });
    
    gsap.to('.wall-right', {
        scrollTrigger: {
            trigger: '#descent',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -150,
        ease: 'none'
    });
    
    // Content reveal
    gsap.from('.identity-line', {
        scrollTrigger: {
            trigger: '.identity-animated',
            start: 'top 80%',
            end: 'center center',
            scrub: 1
        },
        opacity: 0,
        y: 50,
        stagger: 0.2,
        ease: 'power2.out'
    });
    
    gsap.from('.identity-statement', {
        scrollTrigger: {
            trigger: '.identity-statement',
            start: 'top 80%',
            end: 'center 60%',
            scrub: 1
        },
        opacity: 0,
        scale: 0.9,
        ease: 'power2.out'
    });
    
    // Velocity-based effects
    let scrollVelocity = 0;
    ScrollTrigger.create({
        onUpdate: (self) => {
            scrollVelocity = self.getVelocity();
            gsap.to('.velocity-reactive', {
                skewY: scrollVelocity * 0.0005,
                duration: 0.5,
                ease: 'power2.out'
            });
        }
    });
}

// ═══════════════════════════════════════════════════════════
// SKILLS SECTION — MACHINE ACTIVATION
// ═══════════════════════════════════════════════════════════
function animateSkills() {
    // Stagger reveal
    gsap.from('.skill-node', {
        scrollTrigger: {
            trigger: '.skill-grid',
            start: 'top 70%',
            end: 'center 50%',
            scrub: 1
        },
        scale: 0,
        rotation: 180,
        opacity: 0,
        stagger: {
            amount: 0.8,
            from: 'random'
        },
        ease: 'back.out(2)'
    });
    
    // Mouse proximity reactivity
    if (!isMobile) {
        const skillNodes = document.querySelectorAll('.skill-node');
        document.addEventListener('mousemove', (e) => {
            skillNodes.forEach(node => {
                const rect = node.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const distX = e.clientX - centerX;
                const distY = e.clientY - centerY;
                const distance = Math.sqrt(distX * distX + distY * distY);
                
                if (distance < 200) {
                    const strength = (200 - distance) / 200;
                    gsap.to(node, {
                        x: distX * strength * 0.3,
                        y: distY * strength * 0.3,
                        scale: 1 + strength * 0.2,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                    
                    // Glow intensity
                    const glow = node.querySelector('.skill-glow');
                    if (glow) {
                        gsap.to(glow, {
                            opacity: strength * 0.8,
                            duration: 0.3
                        });
                    }
                } else {
                    gsap.to(node, {
                        x: 0,
                        y: 0,
                        scale: 1,
                        duration: 0.5,
                        ease: 'power2.out'
                    });
                }
            });
        });
    }
    
    // Aggressive scroll snapping
    gsap.to('.skill-node', {
        scrollTrigger: {
            trigger: '.skill-grid',
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 0.5,
            onEnter: () => {
                gsap.to('.skill-node', {
                    rotation: '+=10',
                    duration: 0.3,
                    stagger: 0.02,
                    yoyo: true,
                    repeat: 1
                });
            }
        }
    });
}

// ═══════════════════════════════════════════════════════════
// PROJECTS SECTION — FULL ENVIRONMENT TRANSFORM
// ═══════════════════════════════════════════════════════════
function animateProjects() {
    const projectCard = document.querySelector('.explosive-card');
    const overlay = document.getElementById('project-overlay');
    const envMorph = document.getElementById('env-morph');
    const btnExpand = document.querySelector('.btn-expand');
    const btnClose = document.querySelector('.btn-close');
    
    // Card entrance
    gsap.from('.explosive-card', {
        scrollTrigger: {
            trigger: '.explosive-card',
            start: 'top 70%',
            end: 'center 50%',
            scrub: 1
        },
        scale: 0.5,
        rotation: -15,
        opacity: 0,
        ease: 'power3.out'
    });
    
    // Open project detail
    btnExpand.addEventListener('click', () => {
        // Environment morph
        gsap.to(envMorph, {
            opacity: 1,
            scale: 2,
            rotation: 360,
            duration: 1.5,
            ease: 'power2.inOut'
        });
        
        // Show overlay
        overlay.setAttribute('data-active', 'true');
        
        // Animate content
        gsap.from('.detail-content > *', {
            opacity: 0,
            y: 50,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.4
        });
        
        // Change particle colors (if system exists)
        document.body.style.setProperty('--accent-cyan', '#FF00FF');
        document.body.style.setProperty('--accent-magenta', '#00F0FF');
    });
    
    // Close project detail
    btnClose.addEventListener('click', () => {
        gsap.to(envMorph, {
            opacity: 0,
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: 'power2.inOut'
        });
        
        gsap.to('.detail-content', {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                overlay.setAttribute('data-active', 'false');
            }
        });
        
        // Restore colors
        setTimeout(() => {
            document.body.style.setProperty('--accent-cyan', '#00F0FF');
            document.body.style.setProperty('--accent-magenta', '#FF00FF');
        }, 300);
    });
}

// ═══════════════════════════════════════════════════════════
// EXPERIENCE SECTION — DATA STORM
// ═══════════════════════════════════════════════════════════
function animateExperience() {
    // Nodes entrance
    gsap.from('.experience-node', {
        scrollTrigger: {
            trigger: '.timeline-storm',
            start: 'top 70%',
            end: 'center 50%',
            scrub: 1
        },
        x: -200,
        opacity: 0,
        rotation: -5,
        stagger: 0.3,
        ease: 'power2.out'
    });
    
    // Continuous floating (already in CSS, enhance with GSAP)
    gsap.to('.node-content', {
        y: '+=10',
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: {
            each: 1.5,
            repeat: -1,
            yoyo: true
        }
    });
    
    // Data storm intensity increases on scroll
    ScrollTrigger.create({
        trigger: '#experience',
        start: 'top center',
        end: 'bottom center',
        onUpdate: (self) => {
            const progress = self.progress;
            gsap.to('.data-storm-bg', {
                opacity: 0.3 + progress * 0.4,
                duration: 0.3
            });
        }
    });
}

// ═══════════════════════════════════════════════════════════
// FINAL CORE SECTION — MAXIMUM FLEX
// ═══════════════════════════════════════════════════════════
function animateFinalCore() {
    // Achievement nodes explosion entrance
    gsap.from('.achievement-node', {
        scrollTrigger: {
            trigger: '.achievements-storm',
            start: 'top 70%',
            end: 'center 50%',
            scrub: 1
        },
        scale: 0,
        rotation: 720,
        opacity: 0,
        stagger: {
            amount: 1,
            from: 'random'
        },
        ease: 'back.out(3)'
    });
    
    // CTA mega entrance
    gsap.from('.btn-mega', {
        scrollTrigger: {
            trigger: '.contact-cta-mega',
            start: 'top 80%',
            end: 'center 60%',
            scrub: 1
        },
        scale: 0,
        rotation: 360,
        ease: 'elastic.out(1, 0.5)'
    });
    
    gsap.from('.contact-link-mega', {
        scrollTrigger: {
            trigger: '.contact-links-explosive',
            start: 'top 80%',
            end: 'center 60%',
            scrub: 1
        },
        x: (index) => index % 2 === 0 ? -200 : 200,
        opacity: 0,
        rotation: (index) => index % 2 === 0 ? -45 : 45,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    // Mouse + Scroll reactivity
    const coreContent = document.querySelector('.mouse-scroll-reactive');
    if (!isMobile && coreContent) {
        document.addEventListener('mousemove', (e) => {
            const rect = coreContent.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            gsap.to('.mega-light', {
                x: x * 100,
                y: y * 100,
                duration: 0.8,
                ease: 'power2.out',
                stagger: 0.1
            });
            
            gsap.to('.achievement-node', {
                rotationY: x * 15,
                rotationX: -y * 15,
                duration: 0.5,
                ease: 'power2.out',
                stagger: 0.02
            });
        });
    }
    
    // Scroll intensity
    ScrollTrigger.create({
        trigger: '#final-core',
        start: 'top center',
        end: 'bottom center',
        onUpdate: (self) => {
            const progress = self.progress;
            gsap.to('.maximum-lighting', {
                opacity: 0.5 + progress * 0.5,
                duration: 0.3
            });
        }
    });
}

// ═══════════════════════════════════════════════════════════
// GLOBAL CONTINUOUS ANIMATIONS
// ═══════════════════════════════════════════════════════════
function initGlobalAnimations() {
    // Background gradient shift
    let hue = 0;
    function shiftHue() {
        hue = (hue + 0.1) % 360;
        // Subtle hue rotation on accent colors
        requestAnimationFrame(shiftHue);
    }
    if (!isMobile) shiftHue();
    
    // Section transitions with color shifts
    const sections = gsap.utils.toArray('.section');
    sections.forEach((section, index) => {
        ScrollTrigger.create({
            trigger: section,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => {
                gsap.to('body', {
                    backgroundColor: index % 2 === 0 ? '#000000' : '#0A0A0A',
                    duration: 1,
                    ease: 'power2.inOut'
                });
            },
            onEnterBack: () => {
                gsap.to('body', {
                    backgroundColor: index % 2 === 0 ? '#000000' : '#0A0A0A',
                    duration: 1,
                    ease: 'power2.inOut'
                });
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════
// PERFORMANCE MONITORING
// ═══════════════════════════════════════════════════════════
function monitorPerformance() {
    let frames = 0;
    let lastTime = performance.now();
    
    function checkFPS() {
        frames++;
        const currentTime = performance.now();
        
        if (currentTime >= lastTime + 1000) {
            const fps = Math.round((frames * 1000) / (currentTime - lastTime));
            
            if (fps < 30) {
                console.warn(`⚠️ Low FPS detected: ${fps}. Reducing effects...`);
                // Reduce particle count
                document.querySelectorAll('canvas').forEach(canvas => {
                    canvas.style.opacity = '0.5';
                });
            }
            
            frames = 0;
            lastTime = currentTime;
        }
        
        requestAnimationFrame(checkFPS);
    }
    
    checkFPS();
}

// ═══════════════════════════════════════════════════════════
// INITIALIZE ALL ANIMATIONS
// ═══════════════════════════════════════════════════════════
function initAnimations() {
    gsap.config({
        force3D: true,
        nullTargetWarn: false
    });
    
    // Initialize all sections
    animateHero();
    animateDescent();
    animateSkills();
    animateProjects();
    animateExperience();
    animateFinalCore();
    initGlobalAnimations();
    
    // Performance monitoring (dev only)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        monitorPerformance();
    }
    
    console.log('🎬 GSAP animations: ACTIVE');
    console.log('🔥 Motion density: MAXIMUM');
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
} else {
    initAnimations();
}
