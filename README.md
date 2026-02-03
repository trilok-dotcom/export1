# 🔥 TRILOK N — FORGED UNDER PRESSURE 🔥

**Aggressive. Cinematic. Unforgettable.**

A maximum-motion portfolio website that doesn't stop moving.

---

## 🎯 Concept

**Architectural Excavation — But The Architecture Is ALIVE.**

Scroll down to excavate a massive underground structure where:
- Walls move at different speeds
- Beams slide and rotate continuously  
- Lights pulse rhythmically
- Particles flow in multiple layers
- Depth shifts constantly
- **Nothing is ever still**

This is **controlled chaos**. Over-animation is preferred over under-animation.

---

## 🔥 Animation Philosophy

### **Non-Negotiable Rules:**
1. **Multiple animations must run at ALL TIMES**
2. **Background must NEVER be static**
3. **Scroll + mouse + time-based animations coexist**
4. **Every section adds MORE animations than the previous**
5. **If the screen feels "still", it's broken**

### **Motion Stacking:**
- **Layer 1:** Continuous CSS keyframes (geometric shapes, light pulses)
- **Layer 2:** GSAP ScrollTrigger (parallax, reveals, scrubbing)
- **Layer 3:** Canvas particles (200 continuous, 100 debris on load)
- **Layer 4:** Mouse reactivity (proximity effects, light following)
- **Layer 5:** Time-based loops (grain shift, gradient rotation)

---

## 🎬 Section Breakdown

### 1️⃣ **HERO — EXPLOSIVE ENTRY**
On page load:
- Debris particle explosion (100 particles)
- Camera shake effect
- Name slams in character-by-character (scale + blur + snap)
- Light sweeps continuously across screen (3 colors)
- Geometric shapes rotate and float forever
- Grain overlay animates continuously
- Mouse-reactive light follows cursor

**Animation count: 7+ parallel**

### 2️⃣ **DESCENT — CONSTANT MOTION**
- Parallax walls (3 layers, different speeds)
- Floating geometry rotates endlessly
- Pulsing lights (3 sources, staggered)
- Glitch text effects
- Scan line sweeps
- Velocity-based skew (faster scroll = more skew)
- Background gradients shift continuously

**Animation count: 9+ parallel**

### 3️⃣ **SKILLS — MACHINE ACTIVATION**
- Each skill node pulses individually
- Glowing halos animate infinitely
- Mouse proximity causes attraction (desktop only)
- Particle emission from each node
- Aggressive scroll snap with rotation burst
- "Learning" badge blinks
- Grid connections (visual enhancement)

**Animation count: 6+ per skill node × 12 nodes = 72+ parallel**

### 4️⃣ **PROJECTS — FULL ENVIRONMENT TRANSFORM**
Clicking "ENTER SYSTEM":
- Entire background morphs (radial expansion)
- Environment color shift
- Particle system reroutes
- Overlay fades in with staggered content
- Scan lines on text
- Pulsing stack items

Closing reverses all animations.

**Animation count: 8+ during transition**

### 5️⃣ **EXPERIENCE — DATA STORM**
- Animated background grid (infinite)
- Moving grid lines
- SVG paths travel continuously
- Experience nodes float
- Glow pulses on each node
- Glitch text effects
- Storm intensity increases on scroll

**Animation count: 10+ parallel**

### 6️⃣ **FINAL CORE — MAXIMUM FLEX**
- 3 mega lights pulsing and moving
- Achievement nodes floating + rotating icons
- CTA button mega pulse (constant)
- Mouse movement affects lighting direction
- Mouse movement affects node rotation (3D)
- Scroll intensity increases lighting
- Heavy glitch on closing statement
- Links pulse aggressively

**Animation count: 15+ parallel (highest density)**

---

## ⚙️ Technology Stack

### **Core:**
- HTML5 (semantic structure)
- CSS3 (keyframe animations, transforms)
- JavaScript ES6+ (modern syntax)

### **Libraries:**
- **GSAP 3.12.5** — Animation orchestration
- **ScrollTrigger** — Scroll-based effects
- **Observer** — Advanced scroll detection
- **Canvas API** — Particle systems (2 layers)

### **Performance:**
- GPU-accelerated transforms (`translate3d`, `scale`, `rotate`)
- `will-change` hints for browser optimization
- Intersection Observer for off-screen pausing
- Throttled mouse handlers (16ms / 60fps)
- Mobile detection (50% particle reduction)

---

## 🚀 Running Locally

### **Option 1: Python HTTP Server**
```bash
cd trilok-consciousness
python -m http.server 8000
```
Open: `http://localhost:8000`

### **Option 2: Node.js http-server**
```bash
npm install -g http-server
http-server -p 8000
```

### **Option 3: VS Code Live Server**
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

---

## 🌐 Deployment

### **Option 1: Netlify (Recommended — Instant Deploy)**

#### **Method A: Drag & Drop**
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag the entire `trilok-consciousness` folder
3. Get instant deployment with custom domain support
4. **Done!** Your site is live at `https://random-name-123.netlify.app`

#### **Method B: Git Integration (Auto-Deploy)**
1. Push to GitHub (if not done already):
   ```bash
   git init
   git add .
   git commit -m "Forged under pressure"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. Deploy to Netlify:
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub → Select your repository
   - **Build settings:**
     - Build command: *(leave empty)*
     - Publish directory: `.` *(root)*
   - Click "Deploy site"

3. **Auto-deploy enabled!** Every git push automatically updates your site.

#### **Custom Domain (Optional):**
- Netlify Dashboard → Domain settings → Add custom domain
- Follow DNS instructions

**Benefits:**
✅ Instant global CDN  
✅ Free SSL certificate  
✅ Auto-deploy on git push  
✅ Custom domain support  
✅ Optimized caching (configured in `netlify.toml`)  
✅ Security headers enabled  

---

### **Option 2: GitHub Pages**

```bash
git init
git add .
git commit -m "Forged under pressure"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

**Enable GitHub Pages:**
- Repo Settings → Pages
- Source: Deploy from branch `main` → `root`
- Save

**Your site:** `https://YOUR_USERNAME.github.io/YOUR_REPO/`

---

### **Option 3: Vercel**

```bash
npm i -g vercel
vercel
```

Follow prompts → Instant deployment

---

## 📝 Customization

### **Personal Info** — [`index.html`](index.html)

**Name (Line ~20):**
```html
<span class="name-char" data-char="Y">Y</span>
<span class="name-char" data-char="O">O</span>
<span class="name-char" data-char="U">U</span>
<span class="name-char" data-char="R">R</span>
```

**Tagline (Line ~29):**
```html
<p class="tagline-explosive">Your Tagline Here</p>
```

**Education (Line ~52):**
```html
<p class="identity-line glitch-text">Your Degree</p>
<p class="identity-line glitch-text">Your Institution</p>
```

### **Skills** — [`index.html` (Lines ~70-130)](index.html)
Add/remove skill nodes:
```html
<div class="skill-node mouse-reactive" data-skill="YourSkill">
    <div class="skill-glow"></div>
    <div class="skill-particles"></div>
    <span class="skill-label pulse-constant">YourSkill</span>
</div>
```

### **Projects** — [`index.html` (Lines ~140-170)](index.html)
Edit project content:
```html
<h3 class="project-title glitch-text">Your Project</h3>
<p class="project-subtitle">Project Subtitle</p>
<button class="btn-expand pulse-aggressive">ENTER SYSTEM</button>
```

### **Experience** — [`index.html` (Lines ~185-210)](index.html)
Add experience nodes:
```html
<div class="experience-node" data-order="3">
    <div class="node-glow pulse-fast"></div>
    <div class="node-content floating">
        <h4 class="exp-title glitch-text">Your Role</h4>
        <p class="exp-org">Organization</p>
        <p class="exp-description">Description</p>
    </div>
</div>
```

### **Achievements** — [`index.html` (Lines ~230-255)](index.html)
Edit or add achievements:
```html
<div class="achievement-node explosive-node">
    <span class="achievement-icon rotate-constant">◆</span>
    <h5 class="glitch-text">Your Achievement</h5>
</div>
```

### **Colors** — [`styles.css` (Lines 12-28)](styles.css)
```css
:root {
    --black-pure: #000000;
    --accent-cyan: #00F0FF;      /* Primary accent */
    --accent-magenta: #FF00FF;   /* Secondary accent */
    --accent-yellow: #FFFF00;    /* Tertiary accent */
}
```

### **Animation Speed**
Adjust in [`styles.css`](styles.css):
```css
/* Slower */
animation: rotate-slow 30s linear infinite; /* was 20s */

/* Faster */
animation: pulse-glow 1.5s ease-in-out infinite; /* was 3s */
```

---

## 📂 File Structure

```
trilok-consciousness/
├── index.html              # Main structure
├── styles.css              # All visual styles + keyframes
├── main.js                 # System orchestrator
├── particles.js            # Canvas particle systems
├── animations.js           # GSAP scroll & interactive animations
├── netlify.toml            # Netlify configuration (CDN, headers, redirects)
├── _redirects              # Netlify redirect rules
├── assets/
│   └── resume.pdf          # Downloadable resume
└── README.md               # This file
```

**Netlify Features Configured:**
- ✅ Security headers (XSS protection, frame options, CSP)
- ✅ Aggressive caching for static assets (1 year)
- ✅ Resume shortlink: `/resume` → `/assets/resume.pdf`
- ✅ 404 handling

---

## 🎮 Developer Tools

### **Keyboard Shortcuts:**
- `Ctrl/Cmd + Shift + D` — Toggle debug mode (shows ScrollTrigger markers + FPS counter)
- `Ctrl/Cmd + Shift + P` — Pause/Resume all animations

### **Console Commands:**
```javascript
// Check system status
console.log(SYSTEM);

// Output example:
// {
//   initialized: true,
//   particlesActive: true,
//   animationsActive: true,
//   performance: 'MAXIMUM'
// }
```

### **Performance Monitoring:**
Open DevTools → Console. FPS warnings appear if < 30fps detected.

---

## 🎯 Performance Targets

- **Desktop (High-end):** 60 FPS sustained
- **Desktop (Low-end):** 30-45 FPS (reduced particles)
- **Mobile:** 30 FPS (50% particle count, simplified effects)
- **Bundle Size:** ~15KB (excluding GSAP CDN)
- **First Paint:** < 1.5s on 3G

### **Optimizations:**
✅ GPU acceleration on all transforms  
✅ Intersection Observer pauses off-screen animations  
✅ Throttled mouse handlers (60fps)  
✅ Mobile detection reduces particle count  
✅ Visibility API pauses when tab inactive  
✅ `will-change` hints for browser  

---

## 🐛 Troubleshooting

### **Animations Not Running:**
1. Check browser console for errors
2. Verify GSAP CDN loaded: `console.log(typeof gsap)`
3. Check if hardware acceleration is disabled (enable in browser settings)

### **Low FPS / Laggy:**
1. Open console: Press `Ctrl+Shift+D` to see FPS counter
2. If < 30fps, reduce particle count in [`particles.js`](particles.js):
   ```javascript
   const particleMultiplier = 0.3; // was 0.5 or 1
   ```
3. Disable some CSS animations (comment out keyframe animations)

### **Project Modal Not Opening:**
1. Check console for JavaScript errors
2. Verify overlay element exists: `document.getElementById('project-overlay')`
3. Ensure buttons have correct event listeners

### **Mobile Issues:**
- Some effects are intentionally reduced on mobile for performance
- Test on actual devices, not just browser DevTools
- Particle count is automatically halved

---

## 🔒 Browser Support

- **Chrome/Edge** — ✅ Full support
- **Firefox** — ✅ Full support
- **Safari** — ✅ Full support (iOS 12+)
- **Mobile Browsers** — ✅ Touch-optimized, reduced effects

---

## 📄 License

Personal portfolio for **Trilok N**.

Feel free to use as inspiration, but please:
- Customize all personal content
- Add your own creative spin
- Give credit where appropriate

---

## 📞 Contact

- **GitHub:** [trilok-dotcom](https://github.com/trilok-dotcom)
- **LinkedIn:** [trilok-n](https://www.linkedin.com/in/trilok-n-70a429256/)

---

## 🚨 Warning

**This site contains extreme motion.**

If you experience:
- Dizziness
- Nausea
- Seizures (photosensitive epilepsy)

Close immediately and do not use.

---

**"FORGED UNDER PRESSURE. BUILT TO LAST."**

🔥 **What the hell did you just open?** 🔥
#   e x p o r t 1 
 
 