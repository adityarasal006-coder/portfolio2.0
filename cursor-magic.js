// =====================================================
// CURSOR MAGIC - Advanced Cursor Effects
// Cyber-Shinobi Noir Portfolio 2.0
// ===================================================== */

class CursorMagic {
    constructor() {
        this.cursor = document.querySelector('.custom-cursor');
        this.trail = document.querySelector('.cursor-trail');
        this.mouseX = 0;
        this.mouseY = 0;
        this.particles = [];
        this.konamiCode = [];
        this.matrixActive = false;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        document.addEventListener('click', (e) => this.onClick(e));
        document.addEventListener('mouseenter', () => this.showCursor());
        document.addEventListener('mouseleave', () => this.hideCursor());
        document.addEventListener('keydown', (e) => this.handleKonamiCode(e));
        this.setupInteractiveElements();
        this.animate();
    }

    onMouseMove(e) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;

        // Update cursor position
        this.cursor.style.left = this.mouseX + 'px';
        this.cursor.style.top = this.mouseY + 'px';

        // Create particles
        if (Math.random() > 0.5) {
            this.createParticle(this.mouseX, this.mouseY);
        }

        // Check for interactive elements
        this.checkInteractiveElements(e.target);
    }

    createParticle(x, y) {
        const particle = {
            x: x + (Math.random() - 0.5) * 30,
            y: y + (Math.random() - 0.5) * 30,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 1,
            color: Math.random() > 0.5 ? '#1E90FF' : '#CC1414'
        };
        this.particles.push(particle);
    }

    animate() {
        // Update particles
        this.particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.02;

            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        });

        // Draw particles on trail element
        this.drawParticles();
        requestAnimationFrame(() => this.animate());
    }

    drawParticles() {
        this.trail.innerHTML = '';

        this.particles.forEach(p => {
            const dot = document.createElement('div');
            dot.style.position = 'fixed';
            dot.style.left = p.x + 'px';
            dot.style.top = p.y + 'px';
            dot.style.width = '4px';
            dot.style.height = '4px';
            dot.style.borderRadius = '50%';
            dot.style.background = p.color;
            dot.style.opacity = p.life;
            dot.style.boxShadow = `0 0 ${p.life * 10}px ${p.color}`;
            dot.style.pointerEvents = 'none';
            dot.style.zIndex = '9999';
            this.trail.appendChild(dot);
        });
    }

    onClick(e) {
        this.createRipple(e.clientX, e.clientY);
    }

    createRipple(x, y) {
        const ripples = [1, 2, 3];

        ripples.forEach((scale) => {
            const ripple = document.createElement('div');
            ripple.style.position = 'fixed';
            ripple.style.left = (x - 20 * scale) + 'px';
            ripple.style.top = (y - 20 * scale) + 'px';
            ripple.style.width = (40 * scale) + 'px';
            ripple.style.height = (40 * scale) + 'px';
            ripple.style.border = `2px solid #1E90FF`;
            ripple.style.borderRadius = '50%';
            ripple.style.pointerEvents = 'none';
            ripple.style.zIndex = '9998';
            ripple.style.opacity = '0.8';
            ripple.style.animation = `rippleOut ${0.6 + scale * 0.1}s ease-out forwards`;
            document.body.appendChild(ripple);

            setTimeout(() => ripple.remove(), 700);
        });
    }

    showCursor() {
        this.cursor.style.opacity = '1';
    }

    hideCursor() {
        this.cursor.style.opacity = '0';
    }

    checkInteractiveElements(element) {
        const interactive = element.closest('.btn, a, input, textarea, .interactive');
        if (interactive) {
            this.cursor.style.transform = 'scale(1.5)';
            this.cursor.style.background = '#1E90FF';
            this.cursor.style.boxShadow = '0 0 20px #1E90FF';
        } else {
            this.cursor.style.transform = 'scale(1)';
            this.cursor.style.background = 'rgba(204, 20, 20, 0.8)';
            this.cursor.style.boxShadow = '0 0 10px rgba(204, 20, 20, 0.8)';
        }
    }

    handleKonamiCode(e) {
        const keyMap = {
            'ArrowUp': 'ArrowUp',
            'ArrowDown': 'ArrowDown',
            'ArrowLeft': 'ArrowLeft',
            'ArrowRight': 'ArrowRight',
            'b': 'b',
            'a': 'a'
        };

        this.konamiCode.push(keyMap[e.key]);
        this.konamiCode = this.konamiCode.slice(-10);

        const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

        if (this.konamiCode.join(',') === konami.join(',')) {
            this.triggerMatrixRain();
            this.konamiCode = [];
        }
    }

    triggerMatrixRain() {
        if (this.matrixActive) return;
        this.matrixActive = true;

        const container = document.createElement('div');
        container.id = 'matrix-rain';
        container.style.position = 'fixed';
        container.style.top = '0';
        container.style.left = '0';
        container.style.width = '100%';
        container.style.height = '100%';
        container.style.zIndex = '10000';
        container.style.pointerEvents = 'none';
        container.style.overflow = 'hidden';
        document.body.appendChild(container);

        const characters = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01';
        const columns = Math.floor(window.innerWidth / 20);
        const falls = [];

        for (let i = 0; i < columns; i++) {
            falls[i] = Math.random() * window.innerHeight;
        }

        const draw = () => {
            container.innerHTML = '';
            for (let i = 0; i < columns; i++) {
                const text = characters[Math.floor(Math.random() * characters.length)];
                const span = document.createElement('span');
                span.textContent = text;
                span.style.position = 'absolute';
                span.style.left = (i * 20) + 'px';
                span.style.top = falls[i] + 'px';
                span.style.color = Math.random() > 0.5 ? '#1E90FF' : '#CC1414';
                span.style.fontSize = '16px';
                span.style.fontFamily = 'JetBrains Mono';
                span.style.opacity = Math.random();
                container.appendChild(span);

                falls[i] += 20;
                if (falls[i] > window.innerHeight) {
                    falls[i] = 0;
                }
            }
        };

        const matrixInterval = setInterval(draw, 50);
        draw();

        setTimeout(() => {
            clearInterval(matrixInterval);
            container.remove();
            this.matrixActive = false;
        }, 5000);
    }

    setupInteractiveElements() {
        const interactives = document.querySelectorAll('.btn, a, input, textarea');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                el.style.cursor = 'none';
            });
            el.addEventListener('mouseleave', () => {
                el.style.cursor = 'auto';
            });
        });
    }
}

// Initialize Cursor Magic
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new CursorMagic());
} else {
    new CursorMagic();
}

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    .custom-cursor {
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #CC1414;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        background: rgba(204, 20, 20, 0.8);
        box-shadow: 0 0 10px rgba(204, 20, 20, 0.8);
        transform: translate(-10px, -10px);
        transition: all 0.1s ease-out;
    }
    
    .cursor-trail {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9998;
    }
    
    @keyframes rippleOut {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);