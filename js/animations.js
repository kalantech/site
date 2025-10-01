// ===== KALANTECH - ADVANCED ANIMATIONS =====

// Advanced Animation Controller
class AnimationController {
    constructor() {
        this.observers = new Map();
        this.animations = new Map();
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupPageTransitions();
    }
    
    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target);
                }
            });
        }, options);
        
        // Observe all elements with animation classes
        const animatedElements = document.querySelectorAll(`
            .animate-on-scroll,
            .animate-fade-up,
            .animate-fade-left,
            .animate-fade-right,
            .animate-scale,
            .animate-rotate,
            .observe,
            .observe-left,
            .observe-right,
            .observe-scale
        `);
        
        animatedElements.forEach(el => {
            this.observer.observe(el);
        });
    }
    
    triggerAnimation(element) {
        const animationType = this.getAnimationType(element);
        const delay = element.dataset.delay || 0;
        
        setTimeout(() => {
            element.classList.add('animated', 'visible');
            this.runCustomAnimation(element, animationType);
        }, delay);
    }
    
    getAnimationType(element) {
        const classes = element.className;
        if (classes.includes('animate-fade-up')) return 'fadeUp';
        if (classes.includes('animate-fade-left')) return 'fadeLeft';
        if (classes.includes('animate-fade-right')) return 'fadeRight';
        if (classes.includes('animate-scale')) return 'scale';
        if (classes.includes('animate-rotate')) return 'rotate';
        return 'fadeUp';
    }
    
    runCustomAnimation(element, type) {
        switch (type) {
            case 'fadeUp':
                this.fadeUpAnimation(element);
                break;
            case 'fadeLeft':
                this.fadeLeftAnimation(element);
                break;
            case 'fadeRight':
                this.fadeRightAnimation(element);
                break;
            case 'scale':
                this.scaleAnimation(element);
                break;
            case 'rotate':
                this.rotateAnimation(element);
                break;
        }
    }
    
    fadeUpAnimation(element) {
        element.style.transform = 'translateY(0)';
        element.style.opacity = '1';
    }
    
    fadeLeftAnimation(element) {
        element.style.transform = 'translateX(0)';
        element.style.opacity = '1';
    }
    
    fadeRightAnimation(element) {
        element.style.transform = 'translateX(0)';
        element.style.opacity = '1';
    }
    
    scaleAnimation(element) {
        element.style.transform = 'scale(1)';
        element.style.opacity = '1';
    }
    
    rotateAnimation(element) {
        element.style.transform = 'rotate(0deg) scale(1)';
        element.style.opacity = '1';
    }
    
    setupScrollAnimations() {
        let ticking = false;
        
        const updateScrollAnimations = () => {
            const scrollY = window.pageYOffset;
            const windowHeight = window.innerHeight;
            
            // Parallax elements
            const parallaxElements = document.querySelectorAll('.parallax');
            parallaxElements.forEach(element => {
                const rate = scrollY * -0.5;
                element.style.transform = `translateY(${rate}px)`;
            });
            
            // Progress bars
            const progressBars = document.querySelectorAll('.progress-bar');
            progressBars.forEach(bar => {
                const rect = bar.getBoundingClientRect();
                if (rect.top < windowHeight && rect.bottom > 0) {
                    const progress = bar.dataset.progress || 100;
                    bar.style.width = `${progress}%`;
                }
            });
            
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollAnimations);
                ticking = true;
            }
        });
    }
    
    setupHoverAnimations() {
        // Hover lift effect
        const hoverLiftElements = document.querySelectorAll('.hover-lift');
        hoverLiftElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.transform = 'translateY(-10px)';
                element.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'translateY(0)';
                element.style.boxShadow = '';
            });
        });
        
        // Hover scale effect
        const hoverScaleElements = document.querySelectorAll('.hover-scale');
        hoverScaleElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.transform = 'scale(1.05)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'scale(1)';
            });
        });
        
        // Hover glow effect
        const hoverGlowElements = document.querySelectorAll('.hover-glow');
        hoverGlowElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.boxShadow = '0 0 30px rgba(24, 66, 182, 0.5)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.boxShadow = '';
            });
        });
    }
    
    setupPageTransitions() {
        // Smooth page transitions
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    this.smoothScrollTo(targetElement);
                }
            });
        });
    }
    
    smoothScrollTo(element) {
        const targetPosition = element.offsetTop - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;
        
        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = this.easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };
        
        requestAnimationFrame(animation);
    }
    
    easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
}

// Counter Animation Class
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.counter');
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        this.counters.forEach(counter => {
            observer.observe(counter);
        });
    }
    
    animateCounter(counter) {
        const target = parseInt(counter.dataset.count || counter.textContent);
        const duration = 2000;
        const start = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(progress * target);
            
            counter.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
}

// Typing Animation Class
class TypingAnimation {
    constructor() {
        this.elements = document.querySelectorAll('.typewriter');
        this.init();
    }
    
    init() {
        this.elements.forEach(element => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.startTyping(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(element);
        });
    }
    
    startTyping(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid #1842b6';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        typeWriter();
    }
}

// Particle System
class ParticleSystem {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            count: options.count || 50,
            speed: options.speed || 1,
            size: options.size || 2,
            color: options.color || 'rgba(255, 255, 255, 0.5)',
            ...options
        };
        this.particles = [];
        this.init();
    }
    
    init() {
        this.createParticles();
        this.animate();
    }
    
    createParticles() {
        for (let i = 0; i < this.options.count; i++) {
            this.createParticle();
        }
    }
    
    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${this.options.size}px;
            height: ${this.options.size}px;
            background: ${this.options.color};
            border-radius: 50%;
            pointer-events: none;
        `;
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random velocity
        const velocity = {
            x: (Math.random() - 0.5) * this.options.speed,
            y: (Math.random() - 0.5) * this.options.speed
        };
        
        this.particles.push({
            element: particle,
            velocity: velocity,
            x: Math.random() * this.container.offsetWidth,
            y: Math.random() * this.container.offsetHeight
        });
        
        this.container.appendChild(particle);
    }
    
    animate() {
        this.particles.forEach(particle => {
            particle.x += particle.velocity.x;
            particle.y += particle.velocity.y;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.container.offsetWidth;
            if (particle.x > this.container.offsetWidth) particle.x = 0;
            if (particle.y < 0) particle.y = this.container.offsetHeight;
            if (particle.y > this.container.offsetHeight) particle.y = 0;
            
            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Morphing Shapes
class MorphingShapes {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            shapes: options.shapes || ['circle', 'square', 'triangle'],
            duration: options.duration || 3000,
            ...options
        };
        this.currentShape = 0;
        this.init();
    }
    
    init() {
        this.createShape();
        this.startMorphing();
    }
    
    createShape() {
        const shape = document.createElement('div');
        shape.className = 'morphing-shape';
        shape.style.cssText = `
            width: 100px;
            height: 100px;
            background: linear-gradient(45deg, #1842b6, #0d4a8c);
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            transition: all 0.5s ease;
        `;
        
        this.container.appendChild(shape);
        this.shape = shape;
    }
    
    startMorphing() {
        setInterval(() => {
            this.morphToNextShape();
        }, this.options.duration);
    }
    
    morphToNextShape() {
        const shapes = this.options.shapes;
        this.currentShape = (this.currentShape + 1) % shapes.length;
        const shapeType = shapes[this.currentShape];
        
        switch (shapeType) {
            case 'circle':
                this.shape.style.borderRadius = '50%';
                break;
            case 'square':
                this.shape.style.borderRadius = '0';
                break;
            case 'triangle':
                this.shape.style.borderRadius = '0';
                this.shape.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
                break;
        }
    }
}

// Loading Animation
class LoadingAnimation {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            type: options.type || 'spinner',
            size: options.size || 50,
            color: options.color || '#1842b6',
            ...options
        };
        this.init();
    }
    
    init() {
        this.createLoader();
    }
    
    createLoader() {
        const loader = document.createElement('div');
        loader.className = 'loading-animation';
        
        switch (this.options.type) {
            case 'spinner':
                this.createSpinner(loader);
                break;
            case 'dots':
                this.createDots(loader);
                break;
            case 'pulse':
                this.createPulse(loader);
                break;
        }
        
        this.container.appendChild(loader);
    }
    
    createSpinner(container) {
        const spinner = document.createElement('div');
        spinner.style.cssText = `
            width: ${this.options.size}px;
            height: ${this.options.size}px;
            border: 3px solid rgba(24, 66, 182, 0.1);
            border-top: 3px solid ${this.options.color};
            border-radius: 50%;
            animation: spin 1s linear infinite;
        `;
        container.appendChild(spinner);
    }
    
    createDots(container) {
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.style.cssText = `
                width: ${this.options.size / 3}px;
                height: ${this.options.size / 3}px;
                background: ${this.options.color};
                border-radius: 50%;
                display: inline-block;
                margin: 0 2px;
                animation: bounce 1.4s ease-in-out infinite both;
                animation-delay: ${i * 0.16}s;
            `;
            container.appendChild(dot);
        }
    }
    
    createPulse(container) {
        const pulse = document.createElement('div');
        pulse.style.cssText = `
            width: ${this.options.size}px;
            height: ${this.options.size}px;
            background: ${this.options.color};
            border-radius: 50%;
            animation: pulse 2s ease-in-out infinite;
        `;
        container.appendChild(pulse);
    }
}

// Initialize all animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animation controller
    window.animationController = new AnimationController();
    
    // Initialize counter animations
    window.counterAnimation = new CounterAnimation();
    
    // Initialize typing animations
    window.typingAnimation = new TypingAnimation();
    
    // Initialize particle system for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.particleSystem = new ParticleSystem(heroSection, {
            count: 30,
            speed: 0.5,
            size: 2,
            color: 'rgba(255, 255, 255, 0.3)'
        });
    }
    
    // Initialize morphing shapes
    const shapesContainer = document.querySelector('.shapes-container');
    if (shapesContainer) {
        window.morphingShapes = new MorphingShapes(shapesContainer, {
            shapes: ['circle', 'square', 'triangle'],
            duration: 2000
        });
    }
});

// Export classes for external use
window.AnimationController = AnimationController;
window.CounterAnimation = CounterAnimation;
window.TypingAnimation = TypingAnimation;
window.ParticleSystem = ParticleSystem;
window.MorphingShapes = MorphingShapes;
window.LoadingAnimation = LoadingAnimation;
