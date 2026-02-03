/* ═══════════════════════════════════════════════════════════
   PARTICLES.JS — CONTINUOUS PARTICLE SYSTEMS
   Multiple canvas-based particle effects
   ═══════════════════════════════════════════════════════════ */

// Mobile detection
const isMobile = window.innerWidth <= 768;
const particleMultiplier = isMobile ? 0.5 : 1;

// ═══════════════════════════════════════════════════════════
// MAIN PARTICLES — CONTINUOUS FLOATING
// ═══════════════════════════════════════════════════════════
class ParticleSystem {
    constructor(canvasId, count, options = {}) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.count = Math.floor(count * particleMultiplier);
        this.options = {
            minSize: options.minSize || 1,
            maxSize: options.maxSize || 3,
            minSpeed: options.minSpeed || 0.1,
            maxSpeed: options.maxSpeed || 0.5,
            colors: options.colors || ['rgba(0, 240, 255, 0.6)', 'rgba(255, 0, 255, 0.4)', 'rgba(255, 255, 0, 0.3)'],
            glow: options.glow !== undefined ? options.glow : true
        };
        
        this.resize();
        this.init();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        for (let i = 0; i < this.count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * (this.options.maxSize - this.options.minSize) + this.options.minSize,
                speedX: (Math.random() - 0.5) * (this.options.maxSpeed - this.options.minSpeed) + this.options.minSpeed,
                speedY: Math.random() * (this.options.maxSpeed - this.options.minSpeed) + this.options.minSpeed,
                color: this.options.colors[Math.floor(Math.random() * this.options.colors.length)],
                opacity: Math.random() * 0.5 + 0.3
            });
        }
    }
    
    update() {
        this.particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            
            // Wrap around edges
            if (p.x > this.canvas.width) p.x = 0;
            if (p.x < 0) p.x = this.canvas.width;
            if (p.y > this.canvas.height) p.y = 0;
            if (p.y < 0) p.y = this.canvas.height;
            
            // Subtle opacity pulse
            p.opacity += Math.sin(Date.now() * 0.001 + p.x) * 0.005;
            p.opacity = Math.max(0.2, Math.min(0.8, p.opacity));
        });
    }
    
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            if (this.options.glow) {
                this.ctx.shadowBlur = 10;
                this.ctx.shadowColor = p.color;
            }
            
            this.ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${p.opacity})`);
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            if (this.options.glow) {
                this.ctx.shadowBlur = 0;
            }
        });
    }
    
    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

// ═══════════════════════════════════════════════════════════
// DEBRIS PARTICLES — EXPLOSIVE ENTRY
// ═══════════════════════════════════════════════════════════
class DebrisSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.active = false;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    explode(x, y, count = 50) {
        const actualCount = Math.floor(count * particleMultiplier);
        for (let i = 0; i < actualCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 2;
            const size = Math.random() * 4 + 1;
            
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: size,
                life: 1,
                decay: Math.random() * 0.01 + 0.005,
                color: ['#00F0FF', '#FF00FF', '#FFFF00'][Math.floor(Math.random() * 3)],
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2
            });
        }
        this.active = true;
    }
    
    update() {
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.2; // Gravity
            p.life -= p.decay;
            p.rotation += p.rotationSpeed;
            return p.life > 0;
        });
        
        if (this.particles.length === 0) {
            this.active = false;
        }
    }
    
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation);
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.restore();
        });
    }
    
    animate() {
        if (this.active || this.particles.length > 0) {
            this.update();
            this.draw();
        }
        requestAnimationFrame(() => this.animate());
    }
}

// ═══════════════════════════════════════════════════════════
// MOUSE LIGHT FOLLOWER
// ═══════════════════════════════════════════════════════════
function initMouseLight() {
    const mouseLight = document.getElementById('mouse-light');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    // Throttled mouse movement
    let lastUpdate = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastUpdate < 16) return; // ~60fps throttle
        lastUpdate = now;
        
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function updateLight() {
        const x = mouseX - 300; // Center the light
        const y = mouseY - 300;
        mouseLight.style.transform = `translate(${x}px, ${y}px)`;
        requestAnimationFrame(updateLight);
    }
    
    updateLight();
}

// ═══════════════════════════════════════════════════════════
// SKILL PARTICLE EMITTERS
// ═══════════════════════════════════════════════════════════
class SkillParticleEmitter {
    constructor(element) {
        this.element = element;
        this.particles = [];
        this.isActive = false;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                this.isActive = entry.isIntersecting;
            });
        }, { threshold: 0.1 });
        
        observer.observe(element);
        
        this.animate();
    }
    
    emit() {
        if (!this.isActive) return;
        
        const rect = this.element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 3px;
            height: 3px;
            background: rgba(0, 240, 255, 0.8);
            border-radius: 50%;
            pointer-events: none;
            z-index: 100;
            box-shadow: 0 0 10px rgba(0, 240, 255, 0.8);
        `;
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        
        document.body.appendChild(particle);
        
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 50 + 30;
        const targetX = centerX + Math.cos(angle) * distance;
        const targetY = centerY + Math.sin(angle) * distance;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${targetX - centerX}px, ${targetY - centerY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'cubic-bezier(0, 0.5, 0.5, 1)'
        }).onfinish = () => {
            particle.remove();
        };
    }
    
    animate() {
        if (this.isActive && Math.random() < 0.05) {
            this.emit();
        }
        requestAnimationFrame(() => this.animate());
    }
}

// ═══════════════════════════════════════════════════════════
// INITIALIZE ALL PARTICLE SYSTEMS
// ═══════════════════════════════════════════════════════════
function initParticles() {
    // Main continuous particles
    const mainParticles = new ParticleSystem('particles-canvas', 200, {
        minSize: 1,
        maxSize: 3,
        minSpeed: 0.1,
        maxSpeed: 0.5,
        glow: true
    });
    mainParticles.animate();
    
    // Debris system
    const debrisSystem = new DebrisSystem('debris-canvas');
    debrisSystem.animate();
    
    // Trigger explosion on page load
    setTimeout(() => {
        debrisSystem.explode(window.innerWidth / 2, window.innerHeight / 2, 100);
    }, 500);
    
    // Mouse light
    initMouseLight();
    
    // Skill particles (after DOM loads)
    setTimeout(() => {
        const skillNodes = document.querySelectorAll('.skill-node');
        skillNodes.forEach(node => {
            if (!isMobile) { // Skip on mobile for performance
                new SkillParticleEmitter(node);
            }
        });
    }, 1000);
    
    console.log('🔥 Particle systems: ACTIVE');
}

// Auto-initialize if DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParticles);
} else {
    initParticles();
}
