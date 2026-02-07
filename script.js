// MAIN INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    console.log('Montage Release — Initializing...');
    
    // Initialize all components
    initLoading();
    initCursor();
    initParticles();
    initTerminal();
    initTypingEffects();
    initCounters();
    initProjects();
    initMusicPlayer();
    initForm();
    initChatbot();
    initMobileMenu();
    initThemeToggle();
    initScrollAnimations();
    initGlitchEffects();
    initAudio();
    
    // Set loaded state
    setTimeout(() => {
        document.body.classList.add('loaded');
        console.log('Montage Release — Ready');
    }, 1000);
});

// LOADING SCREEN
function initLoading() {
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = `
        <div class="loading-content">
            <div class="loading-text">MONTAGE RELEASE</div>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(loading);
    
    // Simulate loading
    setTimeout(() => {
        loading.style.opacity = '0';
        setTimeout(() => {
            loading.remove();
        }, 500);
    }, 1500);
}

// CUSTOM CURSOR
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (!cursor || !follower) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let posX = 0;
    let posY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function updateCursor() {
        // Smooth cursor movement
        posX += (mouseX - posX) * 0.2;
        posY += (mouseY - posY) * 0.2;
        
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
        follower.style.left = `${posX - 16}px`;
        follower.style.top = `${posY - 16}px`;
        
        requestAnimationFrame(updateCursor);
    }
    
    updateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .project-card, .value-item, .contact-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            follower.style.transform = 'scale(1.5)';
            follower.style.borderColor = 'rgba(255, 255, 255, 0.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            follower.style.transform = 'scale(1)';
            follower.style.borderColor = 'rgba(255, 255, 255, 1)';
        });
    });
    
    // Click effect
    document.addEventListener('click', () => {
        cursor.style.transform = 'scale(0.8)';
        setTimeout(() => {
            cursor.style.transform = 'scale(1)';
        }, 100);
    });
}

// PARTICLE SYSTEM
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 50;
    const particles = [];
    
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 2 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}vw`;
        particle.style.top = `${y}vh`;
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        
        // Animation
        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        
        container.appendChild(particle);
        particles.push({
            element: particle,
            x,
            y,
            speedX: (Math.random() - 0.5) * 0.2,
            speedY: (Math.random() - 0.5) * 0.2
        });
    }
    
    // Floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translate(0, 0); }
            25% { transform: translate(10px, -10px); }
            50% { transform: translate(-5px, 5px); }
            75% { transform: translate(-10px, -5px); }
        }
    `;
    document.head.appendChild(style);
    
    // Interactive movement
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
    });
    
    function updateParticles() {
        particles.forEach(particle => {
            const dx = mouseX * 100 - particle.x;
            const dy = mouseY * 100 - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // Repel from cursor
            if (distance < 20) {
                particle.x += (particle.x - mouseX * 100) * 0.05;
                particle.y += (particle.y - mouseY * 100) * 0.05;
            }
            
            // Natural movement
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > 100) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > 100) particle.speedY *= -1;
            
            // Keep within bounds
            particle.x = Math.max(0, Math.min(100, particle.x));
            particle.y = Math.max(0, Math.min(100, particle.y));
            
            particle.element.style.left = `${particle.x}vw`;
            particle.element.style.top = `${particle.y}vh`;
        });
        
        requestAnimationFrame(updateParticles);
    }
    
    updateParticles();
}

// TERMINAL EFFECTS
function initTerminal() {
    const terminal = document.getElementById('terminal');
    const typedCommand = document.getElementById('typedCommand');
    
    if (!terminal || !typedCommand) return;
    
    const commands = [
        'help',
        'ls projects/',
        'cat about.txt',
        'connect telegram',
        'start project',
        'show skills',
        'view portfolio',
        'contact --now'
    ];
    
    let commandIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeCommand() {
        const currentCommand = commands[commandIndex];
        
        if (!isDeleting && charIndex <= currentCommand.length) {
            typedCommand.textContent = currentCommand.substring(0, charIndex);
            charIndex++;
            setTimeout(typeCommand, 100);
        } else if (isDeleting && charIndex >= 0) {
            typedCommand.textContent = currentCommand.substring(0, charIndex);
            charIndex--;
            setTimeout(typeCommand, 50);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                commandIndex = (commandIndex + 1) % commands.length;
            }
            setTimeout(typeCommand, 1000);
        }
    }
    
    typeCommand();
    
    // Add new terminal lines periodically
    setInterval(() => {
        const lines = [
            '$ _',
            '$ analyzing_project...',
            '$ rendering_complete',
            '$ upload_successful',
            '$ connection_established'
        ];
        
        const randomLine = lines[Math.floor(Math.random() * lines.length)];
        const lineElement = document.createElement('div');
        lineElement.className = 'terminal-line';
        lineElement.innerHTML = `<span class="prompt">$</span> <span class="command">${randomLine}</span>`;
        
        terminal.appendChild(lineElement);
        terminal.scrollTop = terminal.scrollHeight;
        
        // Remove old lines if too many
        if (terminal.children.length > 8) {
            terminal.removeChild(terminal.children[2]);
        }
    }, 5000);
}

// TYPING EFFECTS
function initTypingEffects() {
    const typingElements = document.querySelectorAll('.typing-text');
    
    typingElements.forEach(element => {
        const words = element.textContent.split(' ');
        element.innerHTML = '';
        
        words.forEach((word, index) => {
            const span = document.createElement('span');
            span.className = 'title-word';
            span.textContent = word + (index < words.length - 1 ? ' ' : '');
            span.style.animationDelay = `${index * 0.1}s`;
            element.appendChild(span);
        });
    });
}

// ANIMATED COUNTERS
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start counter when in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// PROJECTS INTERACTIVITY
function initProjects() {
    const projectCards = document.querySelectorAll('.project-card');
    const prevBtn = document.getElementById('prevProject');
    const nextBtn = document.getElementById('nextProject');
    const dots = document.querySelectorAll('.projects-dots .dot');
    
    let currentProject = 0;
    
    projectCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            activateProject(index);
        });
        
        // Hover effect
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            activateProject(index);
        });
    });
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentProject = (currentProject - 1 + projectCards.length) % projectCards.length;
            activateProject(currentProject);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentProject = (currentProject + 1) % projectCards.length;
            activateProject(currentProject);
        });
    }
    
    function activateProject(index) {
        // Update active dot
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        
        // Highlight project card
        projectCards.forEach(card => {
            card.style.opacity = '0.5';
            card.style.transform = 'scale(0.98)';
        });
        
        projectCards[index].style.opacity = '1';
        projectCards[index].style.transform = 'scale(1)';
        
        currentProject = index;
    }
    
    // Auto-rotate projects
    setInterval(() => {
        currentProject = (currentProject + 1) % projectCards.length;
        activateProject(currentProject);
    }, 8000);
}

// MUSIC PLAYER
function initMusicPlayer() {
    const playBtn = document.querySelector('.music-control.play');
    const prevBtn = document.querySelector('.music-control.prev');
    const nextBtn = document.querySelector('.music-control.next');
    const progressFill = document.querySelector('.progress-fill');
    
    if (!playBtn) return;
    
    const tracks = [
        { name: 'Cinematic Glitch', artist: 'Montage Release', duration: '3:45' },
        { name: 'Digital Dreams', artist: 'Synthwave', duration: '4:20' },
        { name: 'Neon Pulse', artist: 'Cyberpunk', duration: '3:15' }
    ];
    
    let currentTrack = 0;
    let isPlaying = false;
    let progress = 0;
    
    playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playBtn.innerHTML = isPlaying ? 
            '<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>' :
            '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
        
        if (isPlaying) {
            updateProgress();
        }
    });
    
    prevBtn.addEventListener('click', () => {
        currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
        updateTrackInfo();
    });
    
    nextBtn.addEventListener('click', () => {
        currentTrack = (currentTrack + 1) % tracks.length;
        updateTrackInfo();
    });
    
    function updateTrackInfo() {
        const trackName = document.querySelector('.track-name');
        const trackArtist = document.querySelector('.track-artist');
        const totalTime = document.querySelector('.total-time');
        
        if (trackName) trackName.textContent = tracks[currentTrack].name;
        if (trackArtist) trackArtist.textContent = tracks[currentTrack].artist;
        if (totalTime) totalTime.textContent = tracks[currentTrack].duration;
        
        progress = 0;
        if (progressFill) {
            progressFill.style.width = '0%';
        }
    }
    
    function updateProgress() {
        if (!isPlaying) return;
        
        progress += 0.1;
        const duration = 345; // 3:45 in seconds
        
        if (progress >= duration) {
            progress = 0;
            currentTrack = (currentTrack + 1) % tracks.length;
            updateTrackInfo();
        }
        
        if (progressFill) {
            const percentage = (progress / duration) * 100;
            progressFill.style.width = `${percentage}%`;
        }
        
        // Update current time
        const minutes = Math.floor(progress / 60);
        const seconds = Math.floor(progress % 60);
        const currentTime = document.querySelector('.current-time');
        if (currentTime) {
            currentTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        
        setTimeout(updateProgress, 100);
    }
}

// FORM HANDLING
function initForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.form-submit');
        const originalText = submitBtn.querySelector('.submit-text').textContent;
        const arrow = submitBtn.querySelector('.submit-arrow');
        
        // Show loading state
        submitBtn.querySelector('.submit-text').textContent = 'Отправка...';
        arrow.style.opacity = '0';
        
        // Simulate API call
        setTimeout(() => {
            // Success state
            submitBtn.querySelector('.submit-text').textContent = 'Отправлено!';
            submitBtn.style.backgroundColor = 'var(--white)';
            submitBtn.style.color = 'var(--black)';
            
            // Reset form
            form.reset();
            
            // Reset button after delay
            setTimeout(() => {
                submitBtn.querySelector('.submit-text').textContent = originalText;
                arrow.style.opacity = '1';
                submitBtn.style.backgroundColor = '';
                submitBtn.style.color = '';
            }, 3000);
        }, 2000);
    });
    
    // Form input effects
    const inputs = form.querySelectorAll('.form-input, .form-textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });
}

// CHATBOT
function initChatbot() {
    const toggle = document.getElementById('chatbotToggle');
    const window = document.getElementById('chatbotWindow');
    const closeBtn = document.getElementById('chatbotClose');
    const input = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSend');
    const body = document.getElementById('chatbotBody');
    
    if (!toggle || !window) return;
    
    toggle.addEventListener('click', () => {
        window.classList.toggle('active');
        if (window.classList.contains('active')) {
            input.focus();
        }
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.classList.remove('active');
        });
    }
    
    const responses = {
        'привет': 'Привет! Чем могу помочь?',
        'здравствуйте': 'Здравствуйте! Рад вас видеть.',
        'проект': 'Чтобы начать проект, заполните форму в разделе "Контакты" или напишите нам в Telegram.',
        'стоимость': 'Стоимость зависит от сложности проекта. Давайте обсудим детали!',
        'сроки': 'Обычно мы выполняем проекты за 5-10 рабочих дней.',
        'тикток': 'Специализируемся на монтаже для TikTok и Reels. Знаем все тренды и алгоритмы!',
        'портфолио': 'Мои работы можно посмотреть в разделе "Проекты" выше.',
        'навыки': 'Монтаж, цветокоррекция, саунд-дизайн, моушн-дизайн, работа с ритмом.',
        'контакты': 'Telegram: @montagerelease\nEmail: contact@montagerelease.com',
        'помощь': 'Могу рассказать о услугах, показать работы или помочь с началом проекта.',
        '': 'Напишите что-нибудь, и я постараюсь помочь!'
    };
    
    function sendMessage() {
        const message = input.value.trim().toLowerCase();
        
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        input.value = '';
        
        // Bot response
        setTimeout(() => {
            let response = 'Извините, я не понял вопрос. Можете перефразировать?';
            
            // Find matching response
            for (const [key, value] of Object.entries(responses)) {
                if (message.includes(key)) {
                    response = value;
                    break;
                }
            }
            
            addMessage(response, 'bot');
        }, 1000 + Math.random() * 1000);
    }
    
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}`;
        
        const time = new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        messageDiv.innerHTML = `
            <div class="message-content">${text}</div>
            <div class="message-time">${time}</div>
        `;
        
        body.appendChild(messageDiv);
        body.scrollTop = body.scrollHeight;
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Auto-open after delay
    setTimeout(() => {
        if (!window.classList.contains('active')) {
            window.classList.add('active');
            addMessage('Чем могу помочь?', 'bot');
        }
    }, 10000);
}

// MOBILE MENU
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('mobileMenu');
    
    if (!toggle || !menu) return;
    
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
    });
    
    // Close menu when clicking links
    const menuLinks = menu.querySelectorAll('.mobile-nav-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            menu.classList.remove('active');
        });
    });
}

// THEME TOGGLE
function initThemeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    
    if (!toggle) return;
    
    toggle.addEventListener('click', () => {
        const thumb = toggle.querySelector('.toggle-thumb');
        const isDark = thumb.style.transform !== 'translateX(24px)';
        
        thumb.style.transform = isDark ? 'translateX(24px)' : 'translateX(0)';
        
        // Toggle between black/white and inverted
        if (isDark) {
            document.documentElement.style.setProperty('--black', '#ffffff');
            document.documentElement.style.setProperty('--white', '#000000');
            document.documentElement.style.setProperty('--gray-100', '#0a0a0a');
            document.documentElement.style.setProperty('--gray-900', '#f5f5f5');
        } else {
            document.documentElement.style.setProperty('--black', '#000000');
            document.documentElement.style.setProperty('--white', '#ffffff');
            document.documentElement.style.setProperty('--gray-100', '#f5f5f5');
            document.documentElement.style.setProperty('--gray-900', '#171717');
        }
    });
}

// SCROLL ANIMATIONS
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements
    const animatedElements = document.querySelectorAll('.project-card, .value-item, .contact-card, .stat-card');
    animatedElements.forEach(el => observer.observe(el));
    
    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            navbar.style.transform = 'translateY(0)';
            return;
        }
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

// GLITCH EFFECTS
function initGlitchEffects() {
    const glitchElements = document.querySelectorAll('.glitch');
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            glitchElements.forEach(el => {
                el.style.animation = 'none';
                setTimeout(() => {
                    el.style.animation = '';
                }, 100);
            });
        }
    }, 3000);
}

// BACKGROUND AUDIO
function initAudio() {
    const audio = document.getElementById('backgroundMusic');
    
    if (!audio) return;
    
    // Play audio on first interaction
    function playAudio() {
        audio.volume = 0.1;
        audio.play().catch(() => {
            // Autoplay blocked
        });
        
        document.removeEventListener('click', playAudio);
        document.removeEventListener('scroll', playAudio);
        document.removeEventListener('keydown', playAudio);
    }
    
    document.addEventListener('click', playAudio);
    document.addEventListener('scroll', playAudio);
    document.addEventListener('keydown', playAudio);
    
    // Volume control on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const scrollDelta = Math.abs(currentScroll - lastScroll);
        
        // Increase volume on fast scroll
        if (scrollDelta > 10) {
            audio.volume = Math.min(0.3, audio.volume + 0.01);
        } else {
            // Gradually decrease volume
            audio.volume = Math.max(0.1, audio.volume * 0.995);
        }
        
        lastScroll = currentScroll;
    });
}

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', (e) => {
    // Toggle theme with T
    if (e.key === 't' && e.ctrlKey) {
        e.preventDefault();
        document.querySelector('.theme-toggle')?.click();
    }
    
    // Toggle chat with C
    if (e.key === 'c' && e.ctrlKey) {
        e.preventDefault();
        document.getElementById('chatbotToggle')?.click();
    }
    
    // Play/pause music with M
    if (e.key === 'm' && e.ctrlKey) {
        e.preventDefault();
        document.querySelector('.music-control.play')?.click();
    }
});

// PERFORMANCE OPTIMIZATION
window.addEventListener('load', () => {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Preload critical assets
    const preloadAssets = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400&family=Space+Grotesk:wght@300;400;500;600&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    ];
    
    preloadAssets.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = url;
        document.head.appendChild(link);
    });
});

// ERROR HANDLING
window.addEventListener('error', (e) => {
    console.error('Montage Release — Error:', e.message);
});

// EXPORT FUNCTIONS (for debugging)
window.MontageRelease = {
    reloadParticles: initParticles,
    restartTyping: initTypingEffects,
    resetCounters: initCounters,
    toggleChat: () => document.getElementById('chatbotToggle')?.click(),
    toggleTheme: () => document.querySelector('.theme-toggle')?.click()
};