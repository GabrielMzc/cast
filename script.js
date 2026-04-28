// ===================================
// MENU HAMBÚRGUER - MOBILE
// ===================================

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Fechar menu ao clicar fora dele
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===================================
// HEADER SCROLL EFFECT
// ===================================

const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Adicionar sombra ao rolar
    if (currentScroll > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// NAVEGAÇÃO ATIVA POR SEÇÃO
// ===================================

const sections = document.querySelectorAll('section[id]');

function activateNavOnScroll() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', activateNavOnScroll);

// ===================================
// BOTÕES DE PLAY DOS EPISÓDIOS
// ===================================

const playButtons = document.querySelectorAll('.play-button');

playButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Encontrar o card do episódio
        const episodeCard = button.closest('.episode-card');
        const episodeTitle = episodeCard.querySelector('.episode-title').textContent;
        
        // Animação de feedback
        button.style.transform = 'translate(-50%, -50%) scale(0.9)';
        setTimeout(() => {
            button.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 200);
        
        // Simulação de reprodução (pode ser integrado com player real)
        console.log(`Reproduzindo: ${episodeTitle}`);
        
        // Alterar SVG do botão para pause temporariamente
        const svg = button.querySelector('svg');
        const originalPath = svg.innerHTML;
        svg.innerHTML = '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>';
        
        setTimeout(() => {
            svg.innerHTML = originalPath;
        }, 2000);
    });
});

// ===================================
// FORMULÁRIO DE NEWSLETTER
// ===================================

const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterInput.value.trim();
    
    if (email && validateEmail(email)) {
        // Animação de sucesso
        const submitButton = newsletterForm.querySelector('.btn-primary');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = '✓ Inscrito!';
        submitButton.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
        
        // Limpar input
        newsletterInput.value = '';
        
        // Resetar botão após 3 segundos
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
        }, 3000);
        
        console.log(`Newsletter inscrito: ${email}`);
    } else {
        // Feedback de erro
        newsletterInput.style.borderColor = 'var(--accent-color)';
        newsletterInput.placeholder = 'Por favor, insira um e-mail válido';
        
        setTimeout(() => {
            newsletterInput.style.borderColor = '';
            newsletterInput.placeholder = 'Seu melhor e-mail';
        }, 3000);
    }
});

// Função de validação de e-mail
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===================================
// INTERSECTION OBSERVER - ANIMAÇÕES
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar cards de episódios
const episodeCards = document.querySelectorAll('.episode-card');
episodeCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observar outras seções
const observableSections = document.querySelectorAll('.about, .newsletter');
observableSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s ease';
    observer.observe(section);
});

// ===================================
// BOTÃO "OUVIR AGORA" - HERO
// ===================================

const heroButton = document.querySelector('.hero-actions .btn-primary');

if (heroButton) {
    heroButton.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Scroll suave para seção de episódios
        const episodesSection = document.getElementById('episodes');
        if (episodesSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = episodesSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}

// ===================================
// EASTER EGG - KONAMI CODE
// ===================================

let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiPattern.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Adicionar confete ou efeito especial
    console.log('🎉 Easter Egg Ativado! Você é um verdadeiro geek!');
    
    // Alterar temporariamente o tema
    document.body.style.filter = 'hue-rotate(180deg)';
    
    setTimeout(() => {
        document.body.style.filter = '';
    }, 3000);
}

// ===================================
// PRELOAD DE IMAGENS (PERFORMANCE)
// ===================================

function preloadImages() {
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
}

// Executar quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    preloadImages();
    console.log('🎙️ TechCast - Landing Page carregada com sucesso!');
});

// ===================================
// ANALYTICS DE EVENTOS (SIMULADO)
// ===================================

function trackEvent(eventName, eventData) {
    console.log(`📊 Evento rastreado: ${eventName}`, eventData);
    // Aqui você pode integrar com Google Analytics, Mixpanel, etc.
}

// Rastrear cliques em botões importantes
document.querySelectorAll('.btn-primary, .btn-subscribe').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('button_click', {
            button_text: btn.textContent,
            button_class: btn.className
        });
    });
});

// Rastrear reprodução de episódios
playButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        trackEvent('episode_play', {
            episode_number: index + 1
        });
    });
});

// ===================================
// DARK MODE TOGGLE
// ===================================

// Criar botão de dark mode
const darkModeToggle = document.createElement('button');
darkModeToggle.className = 'dark-mode-toggle';
darkModeToggle.setAttribute('aria-label', 'Alternar modo escuro');
darkModeToggle.innerHTML = '<span class="toggle-icon">🌙</span>';

document.body.appendChild(darkModeToggle);

// Verificar preferência salva ou preferência do sistema
function initDarkMode() {
    const savedMode = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedMode === 'enabled' || (savedMode === null && prefersDark)) {
        enableDarkMode();
    }
}

// Ativar dark mode
function enableDarkMode() {
    document.body.classList.add('dark-mode');
    darkModeToggle.querySelector('.toggle-icon').textContent = '☀️';
    localStorage.setItem('darkMode', 'enabled');
    trackEvent('dark_mode', { action: 'enabled' });
}

// Desativar dark mode
function disableDarkMode() {
    document.body.classList.remove('dark-mode');
    darkModeToggle.querySelector('.toggle-icon').textContent = '🌙';
    localStorage.setItem('darkMode', 'disabled');
    trackEvent('dark_mode', { action: 'disabled' });
}

// Toggle dark mode ao clicar
darkModeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.contains('dark-mode');
    
    if (isDarkMode) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
    
    // Animação de feedback
    darkModeToggle.style.transform = 'scale(0.9) rotate(180deg)';
    setTimeout(() => {
        darkModeToggle.style.transform = '';
    }, 300);
});

// Detectar mudanças na preferência do sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    const savedMode = localStorage.getItem('darkMode');
    
    // Só aplicar se o usuário não definiu uma preferência manualmente
    if (savedMode === null) {
        if (e.matches) {
            enableDarkMode();
        } else {
            disableDarkMode();
        }
    }
});

// Atalho de teclado para dark mode (Ctrl/Cmd + D)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        darkModeToggle.click();
    }
});

// Inicializar dark mode ao carregar a página
initDarkMode();

