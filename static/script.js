// DOM Elements
const navbar = document.querySelector('.navbar');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const typewriterSpan = document.getElementById('typewriter');
const yearSpan = document.getElementById('year');

// Set current year
yearSpan.textContent = new Date().getFullYear();

// Theme Toggle
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light') {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

themeToggle.addEventListener('click', () => {
    let theme = 'dark';
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        theme = 'light';
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    localStorage.setItem('theme', theme);
});

// Typewriter Effect
const roles = ["AI & ML Engineer", "Web3 Pioneer", "Python Specialist", "Tech Innovator"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 80;
let eraseDelay = 40;
let newTextDelay = 2000;

function type() {
    if (charIndex < roles[roleIndex].length && !isDeleting) {
        typewriterSpan.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typeDelay);
    } else if (isDeleting && charIndex > 0) {
        typewriterSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(type, eraseDelay);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            roleIndex = (roleIndex + 1) % roles.length;
        }
        setTimeout(type, isDeleting ? newTextDelay : 500);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (roles.length) setTimeout(type, newTextDelay + 250);
});

// Neon Synaptic Storm Animation
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;
let pulsesArray = []; // Store active energy pulses

// Mouse Position
let mouse = {
    x: null,
    y: null,
    radius: (canvas.height / 60) * (canvas.width / 60)
}

window.addEventListener('mousemove', function (event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Neon Color Palette
const colors = [
    '#00f3ff', // Cyan
    '#00ff9d', // Green
    '#bd00ff', // Purple
    '#ff0055'  // Pink
];

// Create Particle
class Particle {
    constructor(x, y, size, speedX, speedY, color) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.speedX = speedX;
        this.speedY = speedY;
        this.color = color;
        this.baseX = x; // Remember original position for "floating" feel if needed
        this.baseY = y;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;

        // Glow Effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;

        ctx.fill();
        ctx.shadowBlur = 0; // Reset
    }

    update() {
        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

        // Mouse Interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius + this.size) {
            if (mouse.x < this.x && this.x < canvas.width - this.size * 10) this.x += 2;
            if (mouse.x > this.x && this.x > this.size * 10) this.x -= 2;
            if (mouse.y < this.y && this.y < canvas.height - this.size * 10) this.y += 2;
            if (mouse.y > this.y && this.y > this.size * 10) this.y -= 2;
        }

        this.x += this.speedX;
        this.y += this.speedY;
        this.draw();
    }
}

// Particle init
function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 8000;

    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let speedX = (Math.random() * 1) - 0.5;
        let speedY = (Math.random() * 1) - 0.5;
        let color = colors[Math.floor(Math.random() * colors.length)];

        particlesArray.push(new Particle(x, y, size, speedX, speedY, color));
    }
}

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Trail effect using semi-transparent clear rect
    // ctx.fillStyle = 'rgba(5, 5, 5, 0.1)'; 
    // ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Note: clearRect is cleaner for this specific style, trail can get messy with text
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
    handlePulses();
}

// Draw Connections
function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));

            // Connect range
            if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                opacityValue = 1 - (distance / 20000);

                ctx.beginPath();

                // Gradient Line
                const gradient = ctx.createLinearGradient(particlesArray[a].x, particlesArray[a].y, particlesArray[b].x, particlesArray[b].y);
                gradient.addColorStop(0, particlesArray[a].color);
                gradient.addColorStop(1, particlesArray[b].color);

                ctx.strokeStyle = gradient;
                ctx.globalAlpha = opacityValue * 0.4;
                ctx.lineWidth = 1;
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
                ctx.globalAlpha = 1;

                // Randomly trigger pulse (Energy surge)
                if (Math.random() > 0.9995) { // Rare event per frame per connection
                    pulsesArray.push({
                        x: particlesArray[a].x,
                        y: particlesArray[a].y,
                        tx: particlesArray[b].x,
                        ty: particlesArray[b].y,
                        progress: 0,
                        color: particlesArray[a].color
                    });
                }
            }
        }
    }
}

// Handle Energy Pulses
function handlePulses() {
    for (let i = 0; i < pulsesArray.length; i++) {
        let pulse = pulsesArray[i];
        pulse.progress += 0.05; // Speed of pulse

        if (pulse.progress >= 1) {
            pulsesArray.splice(i, 1);
            i--;
            continue;
        }

        // Calculate current position
        let curX = pulse.x + (pulse.tx - pulse.x) * pulse.progress;
        let curY = pulse.y + (pulse.ty - pulse.y) * pulse.progress;

        ctx.beginPath();
        ctx.arc(curX, curY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fff'; // Bright center
        ctx.shadowBlur = 10;
        ctx.shadowColor = pulse.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

window.addEventListener('resize', function () {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    mouse.radius = ((canvas.height / 60) * (canvas.height / 60));
    init();
});

window.addEventListener('mouseout', function () {
    mouse.x = undefined;
    mouse.y = undefined;
});

init();
animate();

// Advanced Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Stagger children animations if applicable
            const children = entry.target.querySelectorAll('.stagger-child');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.classList.add('visible');
                }, index * 100);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    section.classList.add('reveal-text'); // Apply base animation class
    observer.observe(section);
});

// Also observe individual elements that need attention
document.querySelectorAll('.project-card, .skill-category').forEach(el => {
    el.classList.add('reveal-text');
    observer.observe(el);
});
