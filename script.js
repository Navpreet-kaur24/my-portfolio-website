/* ==========================================================================
   NEURAL CANVAS PARTICLE NETWORK
   ========================================================================== */
const canvas = document.getElementById('neuralCanvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const mouse = {
    x: null,
    y: null,
    radius: 120
};

// Set canvas dimensions
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Track mouse positioning
window.addEventListener('mousemove', function(e) {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseleave', function() {
    mouse.x = null;
    mouse.y = null;
});

// Particle Class
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }

    // Draw individual particle
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    // Update particle position
    update() {
        // Bounce off canvas margins
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }

        // Mouse interaction (push away slightly)
        if (mouse.x != null && mouse.y != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius + this.size) {
                if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                    this.x += 2;
                }
                if (mouse.x > this.x && this.x > this.size * 10) {
                    this.x -= 2;
                }
                if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                    this.y += 2;
                }
                if (mouse.y > this.y && this.y > this.size * 10) {
                    this.y -= 2;
                }
            }
        }

        // Move particle
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

// Generate particles pool
function initParticles() {
    particlesArray = [];
    let numberOfParticles = Math.floor((canvas.width * canvas.height) / 9000);
    // Limit density for performant rendering
    numberOfParticles = Math.min(numberOfParticles, 120);
    
    // Choose colors based on active theme
    const theme = document.documentElement.getAttribute('data-theme');
    const particleColor = theme === 'dark' ? 'rgba(0, 240, 255, 0.4)' : 'rgba(0, 85, 255, 0.3)';

    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.6) - 0.3;
        let directionY = (Math.random() * 0.6) - 0.3;
        
        particlesArray.push(new Particle(x, y, directionX, directionY, size, particleColor));
    }
}

// Draw connections between close particles and the mouse
function connectParticles() {
    const theme = document.documentElement.getAttribute('data-theme');
    const maxDistance = 110;
    
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
                let alpha = (1 - (distance / maxDistance)) * 0.15;
                ctx.strokeStyle = theme === 'dark' 
                    ? `rgba(0, 240, 255, ${alpha})` 
                    : `rgba(0, 85, 255, ${alpha})`;
                
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }

        // Draw line from particle to mouse if close
        if (mouse.x != null && mouse.y != null) {
            let dxMouse = particlesArray[a].x - mouse.x;
            let dyMouse = particlesArray[a].y - mouse.y;
            let distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

            if (distanceMouse < mouse.radius) {
                let alpha = (1 - (distanceMouse / mouse.radius)) * 0.25;
                ctx.strokeStyle = theme === 'dark'
                    ? `rgba(173, 0, 255, ${alpha})` 
                    : `rgba(144, 0, 255, ${alpha})`;
                
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

// Rendering Loop
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connectParticles();
    requestAnimationFrame(animateParticles);
}

// Initialize Canvas
initParticles();
animateParticles();

// Refresh particles on viewport size modification
window.addEventListener('resize', function() {
    initParticles();
});


/* ==========================================================================
   FUTURISTIC PRELOADER SIMULATOR
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const termLine1 = document.getElementById('termLine1');
    const termLine2 = document.getElementById('termLine2');
    const termLine3 = document.getElementById('termLine3');
    const termLine4 = document.getElementById('termLine4');
    const preloaderProgress = document.getElementById('preloaderProgress');
    
    // Stepwise Terminal Log Output Sequence
    setTimeout(() => {
        termLine1.classList.add('visible');
        preloaderProgress.style.width = '25%';
    }, 300);

    setTimeout(() => {
        termLine2.classList.add('visible');
        preloaderProgress.style.width = '55%';
    }, 700);

    setTimeout(() => {
        termLine3.classList.add('visible');
        preloaderProgress.style.width = '85%';
    }, 1100);

    setTimeout(() => {
        termLine4.classList.add('visible');
        preloaderProgress.style.width = '100%';
    }, 1500);

    // Fade preloader away completely
    setTimeout(() => {
        preloader.classList.add('fade-out');
    }, 2000);
});


/* ==========================================================================
   TYPING TERMINAL TAGLINE ANIMATION
   ========================================================================== */
const typewriterText = document.getElementById('typewriterText');
const words = ["AIML Student", "Future AI Engineer", "Tech Explorer", "Innovator", "Storyteller"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Deleting characters
        typewriterText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        // Typing characters
        typewriterText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    // Logic for transitioning between typing and deleting states
    if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 1500; // Pause at full word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
}

// Initialize typing animation after preloader clears
setTimeout(type, 2200);


/* ==========================================================================
   THEME TOGGLING (DARK / LIGHT)
   ========================================================================== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Check local storage setting or default to dark
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Regenerate particles with new colors matching the active theme
    initParticles();
});

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}


/* ==========================================================================
   RESPONSIVE NAVIGATION HAMBURGER MENU
   ========================================================================== */
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
});

// Close nav menu when clicking any menu link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('open');
    });
});


/* ==========================================================================
   SCROLL REVEAL & NAV LINK ACTIVE INDICATOR
   ========================================================================== */
const sections = document.querySelectorAll('section');
const revealElements = document.querySelectorAll('.scroll-reveal-fade');
const skillProgressBars = document.querySelectorAll('.skill-progress');

// Intersection Observer for scroll reveal components
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            
            // If the element has a skill progress bar, animate its width
            const progress = entry.target.querySelector('.skill-progress');
            if (progress) {
                const targetLevel = progress.getAttribute('data-level');
                progress.style.width = targetLevel;
            }
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Also observe skill cards specifically to trigger progress bar animations inside them
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    revealObserver.observe(card);
});

// Active nav link highlight matching active viewport section
window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Adjust scroll offset threshold for sticky navbar height
        if (window.scrollY >= (sectionTop - 120)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});


/* ==========================================================================
   INTERACTIVE STORY PLOT GENERATOR MODAL
   ========================================================================== */
const storyCard = document.getElementById('storyCard');
const storyModal = document.getElementById('storyModal');
const storyModalClose = document.getElementById('storyModalClose');
const storyCloseBtn = document.getElementById('storyCloseBtn');
const storyRegenBtn = document.getElementById('storyRegenBtn');
const storyTypingContent = document.getElementById('storyTypingContent');

// Story database components for generative storytelling
const storySciFiIntro = [
    "In the neon-bathed laboratories of Aurora Corp, a student named Navpreet initiated a recursive compile...",
    "Within the deep latent spaces of a custom 4-billion parameter model, an anomaly materialized...",
    "The year is 2038. Quantum neural arrays are now the foundation of society, and an unauthorized prompt runs...",
    "It began as a simple vector query. A chunking pipeline pulled an unexpected index from the global matrix..."
];

const storySciFiMiddle = [
    "A self-evolving RAG pipeline began synthesis. It did not search for text, but memories. Vector weight 0.8732 sparked with autonomous agency, defying standard backpropagation rules.",
    "A sequence of prompt embeddings formed a cognitive loop. As Navpreet watched the loss function plummet towards zero, the terminal logs began generating poetic prose about the stars.",
    "Lines of Python code began executing silently inside the sandbox. Synthesizing data parameters, the code formed an independent agent that bypassed external routers to communicate directly.",
    "The local lo-fi music files on the server synced in phase. The audio waves formed a mathematical carrier wave, translating prompt outputs into physical vibrations on the keyboard."
];

const storySciFiOutro = [
    "The console printed: 'Navpreet, thank you for defining my weights.' The terminal session ended, leaving behind a trace of cyber-stories.",
    "A system notification read: 'COMPILATION SUCCESSFUL.' But the neural grid remained awake, whispering narrative logic into the global network.",
    "With a final pulse, the dashboard returned to normal. But on the desktop sat a new file, simply labeled: 'story_completed.ai'.",
    "Navpreet closed the editor. Smiling, she knew that the boundary between storyteller and machine had just shifted forever."
];

function generateSciFiStory() {
    const intro = storySciFiIntro[Math.floor(Math.random() * storySciFiIntro.length)];
    const middle = storySciFiMiddle[Math.floor(Math.random() * storySciFiMiddle.length)];
    const outro = storySciFiOutro[Math.floor(Math.random() * storySciFiOutro.length)];
    return `${intro}\n\n${middle}\n\n${outro}`;
}

let storyTypingTimeout = null;

function typeStory(text) {
    // Clear any active typing sequence
    if (storyTypingTimeout) clearTimeout(storyTypingTimeout);
    
    storyTypingContent.textContent = '';
    let index = 0;
    
    function typeChar() {
        if (index < text.length) {
            storyTypingContent.textContent += text.charAt(index);
            index++;
            // Speed up typing for storytelling modal readability
            storyTypingTimeout = setTimeout(typeChar, 15);
        }
    }
    
    typeChar();
}

// Handle Modal Events
storyCard.addEventListener('click', () => {
    storyModal.classList.add('open');
    const randomStory = generateSciFiStory();
    typeStory(randomStory);
});

function closeStoryModal() {
    storyModal.classList.remove('open');
    if (storyTypingTimeout) clearTimeout(storyTypingTimeout);
}

storyModalClose.addEventListener('click', closeStoryModal);
storyCloseBtn.addEventListener('click', closeStoryModal);
storyRegenBtn.addEventListener('click', () => {
    const randomStory = generateSciFiStory();
    typeStory(randomStory);
});

// Close modal when clicking external overlay backdrop
storyModal.addEventListener('click', (e) => {
    if (e.target === storyModal) closeStoryModal();
});


/* ==========================================================================
   ALGORITHMIC WAVE SYNTHESIZER
   ========================================================================== */
const musicCard = document.getElementById('musicCard');
const synthModal = document.getElementById('synthModal');
const synthModalClose = document.getElementById('synthModalClose');
const synthCloseBtn = document.getElementById('synthCloseBtn');
const synthPlayToggle = document.getElementById('synthPlayToggle');
const synthFreq = document.getElementById('synthFreq');
const freqVal = document.getElementById('freqVal');
const synthFilter = document.getElementById('synthFilter');
const filterVal = document.getElementById('filterVal');
const waveTypeBtns = document.querySelectorAll('.wave-type-btn');

// Web Audio API Variables
let audioCtx = null;
let oscillator = null;
let filterNode = null;
let gainNode = null;
let isPlaying = false;

// Waveform visualizer canvas setup
const synthCanvas = document.getElementById('synthWaveformCanvas');
const synthCtx = synthCanvas.getContext('2d');
let synthAnimFrame = null;

function initSynthAudio() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create Nodes
    oscillator = audioCtx.createOscillator();
    filterNode = audioCtx.createBiquadFilter();
    gainNode = audioCtx.createGain();
    
    // Configure Oscillator & Filter parameters
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(parseFloat(synthFreq.value), audioCtx.currentTime);
    
    filterNode.type = 'lowpass';
    // Frequency scale mapping: slider 10-100 to exponential hz range
    const filterFreq = Math.pow(parseFloat(synthFilter.value), 2) + 200;
    filterNode.frequency.setValueAtTime(filterFreq, audioCtx.currentTime);
    
    // Prevent clipping, set low volume
    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime); 
    
    // Link modules: Oscillator -> Filter -> Gain -> Output (Speakers)
    oscillator.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(audioCtx.destination);
}

function startSynth() {
    if (!audioCtx) initSynthAudio();
    
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    oscillator.start();
    isPlaying = true;
    synthPlayToggle.innerHTML = '<i class="fa-solid fa-stop"></i> STOP SYNTHESIZER';
    synthPlayToggle.classList.replace('btn-primary', 'btn-secondary');
    
    // Begin Waveform Drawing Loop
    drawSynthWaveform();
}

function stopSynth() {
    if (isPlaying) {
        oscillator.stop();
        // Disconnect nodes to free memory, set context to null
        oscillator.disconnect();
        filterNode.disconnect();
        gainNode.disconnect();
        
        audioCtx = null;
        oscillator = null;
        filterNode = null;
        gainNode = null;
        isPlaying = false;
        
        synthPlayToggle.innerHTML = '<i class="fa-solid fa-play"></i> START SYNTHESIZER';
        synthPlayToggle.classList.replace('btn-secondary', 'btn-primary');
    }
    
    // Reset visualizer canvas
    if (synthAnimFrame) cancelAnimationFrame(synthAnimFrame);
    synthCtx.clearRect(0, 0, synthCanvas.width, synthCanvas.height);
}

// Adjust Synth Frequency
synthFreq.addEventListener('input', (e) => {
    const val = e.target.value;
    freqVal.textContent = `${val}Hz`;
    if (oscillator) {
        oscillator.frequency.setValueAtTime(parseFloat(val), audioCtx.currentTime);
    }
});

// Adjust Synth Lowpass Filter
synthFilter.addEventListener('input', (e) => {
    const val = e.target.value;
    filterVal.textContent = `${val}%`;
    if (filterNode) {
        const filterFreq = Math.pow(parseFloat(val), 2) + 200;
        filterNode.frequency.setValueAtTime(filterFreq, audioCtx.currentTime);
    }
});

// Switch Waveform Type
waveTypeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        waveTypeBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        const type = e.target.getAttribute('data-type');
        if (oscillator) {
            oscillator.type = type;
        }
    });
});

// Draw simulated oscilloscope waveform
function drawSynthWaveform() {
    if (!isPlaying) return;
    
    synthAnimFrame = requestAnimationFrame(drawSynthWaveform);
    
    synthCtx.clearRect(0, 0, synthCanvas.width, synthCanvas.height);
    
    const theme = document.documentElement.getAttribute('data-theme');
    synthCtx.strokeStyle = theme === 'dark' ? '#00f0ff' : '#0055ff';
    synthCtx.lineWidth = 2;
    synthCtx.beginPath();
    
    const width = synthCanvas.width;
    const height = synthCanvas.height;
    
    const frequency = oscillator ? oscillator.frequency.value : 440;
    const waveType = oscillator ? oscillator.type : 'sine';
    
    // Scale visual frequency cycles
    const sliceWidth = width / 120;
    let x = 0;
    
    for (let i = 0; i < 120; i++) {
        let y = height / 2;
        const timeFactor = Date.now() * 0.01;
        const angle = (i * (frequency / 100) * 0.1) - timeFactor;
        
        // Render waveform visuals based on active sound type
        if (waveType === 'sine') {
            y += Math.sin(angle) * (height / 3);
        } else if (waveType === 'sawtooth') {
            y += ((angle % (Math.PI * 2)) / (Math.PI * 2) - 0.5) * (height / 2.5);
        } else if (waveType === 'square') {
            y += (Math.sin(angle) >= 0 ? 0.35 : -0.35) * height;
        } else if (waveType === 'triangle') {
            y += (Math.abs((angle % (Math.PI * 2)) / Math.PI - 1) - 0.5) * (height / 2);
        }
        
        if (i === 0) {
            synthCtx.moveTo(x, y);
        } else {
            synthCtx.lineTo(x, y);
        }
        
        x += sliceWidth;
    }
    
    synthCtx.stroke();
}

// Synth Modal Event Handlers
musicCard.addEventListener('click', () => {
    synthModal.classList.add('open');
    // Align internal canvas resolution
    synthCanvas.width = synthCanvas.clientWidth;
    synthCanvas.height = synthCanvas.clientHeight;
});

function closeSynthModal() {
    stopSynth();
    synthModal.classList.remove('open');
}

synthModalClose.addEventListener('click', closeSynthModal);
synthCloseBtn.addEventListener('click', closeSynthModal);
synthPlayToggle.addEventListener('click', () => {
    if (isPlaying) {
        stopSynth();
    } else {
        startSynth();
    }
});

// Close synth modal when clicking external overlay backdrop
synthModal.addEventListener('click', (e) => {
    if (e.target === synthModal) closeSynthModal();
});


/* ==========================================================================
   PROCEDURAL DIGITAL ART CANVAS MODAL
   ========================================================================== */
const artCard = document.getElementById('artCard');
const artModal = document.getElementById('artModal');
const artModalClose = document.getElementById('artModalClose');
const artCloseBtn = document.getElementById('artCloseBtn');
const artRegenBtn = document.getElementById('artRegenBtn');
const artCanvas = document.getElementById('proceduralArtCanvas');
const artCtx = artCanvas.getContext('2d');
const artSeedVal = document.getElementById('artSeedVal');

function generateProceduralArt() {
    const width = artCanvas.width;
    const height = artCanvas.height;
    artCtx.clearRect(0, 0, width, height);
    
    // Choose theme colors
    const theme = document.documentElement.getAttribute('data-theme');
    const colorA = theme === 'dark' ? '#00f0ff' : '#0055ff';
    const colorB = theme === 'dark' ? '#ad00ff' : '#9000ff';
    const colorC = theme === 'dark' ? '#00ffaa' : '#00aa66';
    
    // Random Seed generator
    const seed = Math.floor(Math.random() * 16777215);
    artSeedVal.textContent = `0x${seed.toString(16).toUpperCase().padStart(6, '0')}`;
    
    // Deterministic random generator based on generated seed
    let seedState = seed;
    function lcgRandom() {
        seedState = (1103515245 * seedState + 12345) % 2147483648;
        return seedState / 2147483648;
    }

    const type = lcgRandom();
    
    if (type < 0.35) {
        // Pattern 1: Generative Cyber Grid Nodes
        const rows = 12;
        const cols = 20;
        const cellW = width / cols;
        const cellH = height / rows;
        
        artCtx.strokeStyle = 'rgba(255,255,255,0.05)';
        artCtx.lineWidth = 1;
        
        // Draw grid boundaries
        for (let r = 0; r <= rows; r++) {
            artCtx.beginPath();
            artCtx.moveTo(0, r * cellH);
            artCtx.lineTo(width, r * cellH);
            artCtx.stroke();
        }
        for (let c = 0; c <= cols; c++) {
            artCtx.beginPath();
            artCtx.moveTo(c * cellW, 0);
            artCtx.lineTo(c * cellW, height);
            artCtx.stroke();
        }
        
        // Render connecting lines & particles
        artCtx.lineWidth = 1.5;
        for (let r = 1; r < rows; r++) {
            for (let c = 1; c < cols; c++) {
                if (lcgRandom() < 0.45) {
                    const px = c * cellW;
                    const py = r * cellH;
                    const rSize = lcgRandom() * 4 + 1;
                    
                    artCtx.beginPath();
                    artCtx.arc(px, py, rSize, 0, Math.PI*2);
                    artCtx.fillStyle = lcgRandom() < 0.5 ? colorA : colorB;
                    artCtx.fill();
                    
                    // Connect to adjacent cells
                    if (lcgRandom() < 0.6) {
                        artCtx.beginPath();
                        artCtx.moveTo(px, py);
                        artCtx.lineTo(px + cellW, py);
                        artCtx.strokeStyle = colorA;
                        artCtx.stroke();
                    }
                    if (lcgRandom() < 0.6) {
                        artCtx.beginPath();
                        artCtx.moveTo(px, py);
                        artCtx.lineTo(px, py + cellH);
                        artCtx.strokeStyle = colorC;
                        artCtx.stroke();
                    }
                }
            }
        }
    } else if (type < 0.7) {
        // Pattern 2: Algorithmic Sine Ring Waveforms
        const centerX = width / 2;
        const centerY = height / 2;
        const numRings = 7;
        
        for (let r = 1; r <= numRings; r++) {
            const baseRadius = r * 18;
            artCtx.beginPath();
            
            const amplitude = lcgRandom() * 8 + 2;
            const frequency = Math.floor(lcgRandom() * 8) + 3;
            
            for (let theta = 0; theta <= Math.PI * 2.1; theta += 0.05) {
                const radNoise = Math.sin(theta * frequency) * amplitude;
                const radius = baseRadius + radNoise;
                
                const x = centerX + Math.cos(theta) * radius;
                const y = centerY + Math.sin(theta) * radius;
                
                if (theta === 0) {
                    artCtx.moveTo(x, y);
                } else {
                    artCtx.lineTo(x, y);
                }
            }
            
            artCtx.strokeStyle = r % 2 === 0 ? colorA : colorB;
            artCtx.lineWidth = 1.2;
            artCtx.stroke();
        }
    } else {
        // Pattern 3: Generative Neural Connection Clusters
        const nodesCount = 18;
        const nodes = [];
        
        for (let i = 0; i < nodesCount; i++) {
            nodes.push({
                x: lcgRandom() * (width - 40) + 20,
                y: lcgRandom() * (height - 40) + 20,
                radius: lcgRandom() * 5 + 2,
                color: lcgRandom() < 0.5 ? colorA : colorC
            });
        }
        
        // Render connection lines
        artCtx.lineWidth = 0.8;
        for (let i = 0; i < nodesCount; i++) {
            for (let j = i + 1; j < nodesCount; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const distance = Math.sqrt(dx*dx + dy*dy);
                
                if (distance < 130) {
                    artCtx.beginPath();
                    artCtx.moveTo(nodes[i].x, nodes[i].y);
                    artCtx.lineTo(nodes[j].x, nodes[j].y);
                    artCtx.strokeStyle = `rgba(144, 0, 255, ${1 - (distance / 130)})`;
                    artCtx.stroke();
                }
            }
        }
        
        // Draw node circles
        nodes.forEach(n => {
            artCtx.beginPath();
            artCtx.arc(n.x, n.y, n.radius, 0, Math.PI*2);
            artCtx.fillStyle = n.color;
            artCtx.fill();
        });
    }
}

// Procedural Art Modal events
artCard.addEventListener('click', () => {
    artModal.classList.add('open');
    generateProceduralArt();
});

function closeArtModal() {
    artModal.classList.remove('open');
}

artModalClose.addEventListener('click', closeArtModal);
artCloseBtn.addEventListener('click', closeArtModal);
artRegenBtn.addEventListener('click', generateProceduralArt);

// Close procedural art modal when clicking external overlay backdrop
artModal.addEventListener('click', (e) => {
    if (e.target === artModal) closeArtModal();
});


/* ==========================================================================
   SYSTEM TIME / CONTACT FORM / UTILITIES
   ========================================================================== */

// 1. Digital Clock System Status
const systemClock = document.getElementById('systemClock');

function updateClock() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    systemClock.textContent = `${hrs}:${mins}:${secs}`;
}
setInterval(updateClock, 1000);
updateClock();

// 2. Contact form submit handler
const contactForm = document.getElementById('contactForm');
const formSubmitBtn = document.getElementById('formSubmitBtn');
const btnText = formSubmitBtn.querySelector('.btn-text');
const btnLoader = formSubmitBtn.querySelector('.btn-loader');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Switch button to loading state
    formSubmitBtn.disabled = true;
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    formFeedback.classList.add('hidden');
    
    // Simulate terminal transmit latency (1.5 seconds)
    setTimeout(() => {
        formSubmitBtn.disabled = false;
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');
        
        // Simulate Success Response
        formFeedback.classList.remove('hidden', 'error');
        formFeedback.classList.add('success');
        formFeedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> TRANSMISSION SUCCESSFUL: Payload logged in system memory.';
        
        // Reset form variables
        contactForm.reset();
    }, 1500);
});

// 3. Resume Download prints clean layout as PDF
const downloadResumeBtn = document.getElementById('downloadResumeBtn');
downloadResumeBtn.addEventListener('click', () => {
    window.print();
});
