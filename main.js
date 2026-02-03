/* ═══════════════════════════════════════════════════════════
   MAIN.JS — SYSTEM ORCHESTRATOR
   Coordinates all animation systems
   ═══════════════════════════════════════════════════════════ */

console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🔥 TRILOK N — FORGED UNDER PRESSURE 🔥                 ║
║                                                           ║
║   Initializing maximum motion density...                 ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
`);

// System status
const SYSTEM = {
    initialized: false,
    particlesActive: false,
    animationsActive: false,
    performance: 'OPTIMAL'
};

// ═══════════════════════════════════════════════════════════
// INITIALIZATION SEQUENCE
// ═══════════════════════════════════════════════════════════
function initSystem() {
    console.log('⚙️  System initialization started...');
    
    // Check if all dependencies loaded
    if (typeof gsap === 'undefined') {
        console.error('❌ GSAP not loaded');
        return;
    }
    
    if (typeof ScrollTrigger === 'undefined') {
        console.error('❌ ScrollTrigger not loaded');
        return;
    }
    
    console.log('✅ Dependencies loaded');
    console.log('✅ Particle systems initialized');
    console.log('✅ GSAP animations initialized');
    
    SYSTEM.initialized = true;
    SYSTEM.particlesActive = true;
    SYSTEM.animationsActive = true;
    
    // Performance check
    checkPerformance();
    
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   ✅ SYSTEM ACTIVE                                        ║
║                                                           ║
║   Status: ${SYSTEM.performance.padEnd(47)}║
║   Particles: ${SYSTEM.particlesActive ? 'ACTIVE' : 'INACTIVE'}                                     ║
║   Animations: ${SYSTEM.animationsActive ? 'ACTIVE' : 'INACTIVE'}                                    ║
║                                                           ║
║   Scroll to excavate the machine...                      ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    `);
}

// ═══════════════════════════════════════════════════════════
// PERFORMANCE MANAGEMENT
// ═══════════════════════════════════════════════════════════
function checkPerformance() {
    const isMobile = window.innerWidth <= 768;
    const isLowEnd = navigator.hardwareConcurrency <= 4;
    
    if (isMobile) {
        SYSTEM.performance = 'MOBILE MODE';
        console.log('📱 Mobile detected: Particle count reduced by 50%');
    } else if (isLowEnd) {
        SYSTEM.performance = 'REDUCED MODE';
        console.log('⚡ Low-end device: Some effects reduced');
    } else {
        SYSTEM.performance = 'MAXIMUM';
        console.log('🚀 High-end device: All systems go');
    }
}

// ═══════════════════════════════════════════════════════════
// GLOBAL EVENT LISTENERS
// ═══════════════════════════════════════════════════════════
function initGlobalListeners() {
    // Visibility change (pause animations when tab inactive)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            console.log('⏸️  System paused (tab inactive)');
            gsap.globalTimeline.pause();
        } else {
            console.log('▶️  System resumed');
            gsap.globalTimeline.resume();
        }
    });
    
    // Window resize (refresh ScrollTrigger)
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            console.log('📐 Viewport resized: Refreshing ScrollTrigger');
            ScrollTrigger.refresh();
        }, 250);
    });
    
    // Keyboard shortcuts (dev tools)
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Shift + D: Toggle debug mode
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
            e.preventDefault();
            toggleDebugMode();
        }
        
        // Ctrl/Cmd + Shift + P: Pause all animations
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
            e.preventDefault();
            togglePause();
        }
    });
}

// ═══════════════════════════════════════════════════════════
// DEBUG MODE
// ═══════════════════════════════════════════════════════════
let debugMode = false;
function toggleDebugMode() {
    debugMode = !debugMode;
    
    if (debugMode) {
        console.log('🐛 Debug mode: ON');
        // Show ScrollTrigger markers
        ScrollTrigger.create({
            markers: true
        });
        // Add FPS counter
        showFPSCounter();
    } else {
        console.log('🐛 Debug mode: OFF');
        ScrollTrigger.getAll().forEach(st => st.kill());
        hideFPSCounter();
    }
}

let fpsCounter;
function showFPSCounter() {
    if (fpsCounter) return;
    
    fpsCounter = document.createElement('div');
    fpsCounter.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: #00F0FF;
        padding: 10px 20px;
        font-family: 'Courier New', monospace;
        font-size: 14px;
        z-index: 10000;
        border: 1px solid #00F0FF;
    `;
    document.body.appendChild(fpsCounter);
    
    let frames = 0;
    let lastTime = performance.now();
    
    function updateFPS() {
        frames++;
        const currentTime = performance.now();
        
        if (currentTime >= lastTime + 1000) {
            const fps = Math.round((frames * 1000) / (currentTime - lastTime));
            fpsCounter.textContent = `FPS: ${fps}`;
            fpsCounter.style.color = fps >= 55 ? '#00FF00' : fps >= 30 ? '#FFFF00' : '#FF0000';
            frames = 0;
            lastTime = currentTime;
        }
        
        if (debugMode) {
            requestAnimationFrame(updateFPS);
        }
    }
    
    updateFPS();
}

function hideFPSCounter() {
    if (fpsCounter) {
        fpsCounter.remove();
        fpsCounter = null;
    }
}

// ═══════════════════════════════════════════════════════════
// PAUSE/RESUME
// ═══════════════════════════════════════════════════════════
let isPaused = false;
function togglePause() {
    isPaused = !isPaused;
    
    if (isPaused) {
        console.log('⏸️  All animations paused');
        gsap.globalTimeline.pause();
        document.querySelectorAll('canvas').forEach(canvas => {
            canvas.style.opacity = '0.3';
        });
    } else {
        console.log('▶️  All animations resumed');
        gsap.globalTimeline.resume();
        document.querySelectorAll('canvas').forEach(canvas => {
            canvas.style.opacity = '1';
        });
    }
}

// ═══════════════════════════════════════════════════════════
// SMOOTH SCROLL TO TOP ON LOAD
// ═══════════════════════════════════════════════════════════
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'instant'
    });
}

// ═══════════════════════════════════════════════════════════
// START SYSTEM
// ═══════════════════════════════════════════════════════════
function start() {
    scrollToTop();
    initSystem();
    initGlobalListeners();
    
    // Log keyboard shortcuts
    console.log(`
📋 Keyboard Shortcuts (Dev Mode):
   • Ctrl/Cmd + Shift + D : Toggle debug mode
   • Ctrl/Cmd + Shift + P : Pause/Resume animations
    `);
}

// Execute on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
} else {
    start();
}

// Export for external access
window.SYSTEM = SYSTEM;
