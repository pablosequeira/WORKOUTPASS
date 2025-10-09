// Detectar dispositivo móvel
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Otimizações para mobile
if (isMobile()) {
    // Desabilitar zoom duplo
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Ajustar altura da viewport para mobile
    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    window.addEventListener('orientationchange', setViewportHeight);
}

// Botão de call-to-action principal
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        // Simular processo de garantia de convite
        const originalText = this.textContent;
        
        this.textContent = 'Processando...';
        this.disabled = true;
        this.style.background = '#666';
        
        setTimeout(() => {
            this.textContent = 'Convite Garantido!';
            this.style.background = '#28a745';
            
            // Mostrar modal de sucesso (simulado)
            alert('🎉 Parabéns! Seu convite foi garantido com sucesso!\n\nVocê receberá em breve um email com:\n• Instruções de ativação\n• Link para download do app\n• Código de acesso corporativo\n\nObrigado por escolher o WORKOUT PASS!');
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
                this.style.background = '#00ff88';
            }, 3000);
        }, 2000);
    });
}

// Efeito de hover nos avatares
document.querySelectorAll('.avatar').forEach(avatar => {
    avatar.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.2)';
        this.style.zIndex = '10';
    });
    
    avatar.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.zIndex = '1';
    });
});

// Animação das estrelas
document.querySelectorAll('.stars i').forEach((star, index) => {
    star.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.3)';
        this.style.color = '#ffd700';
    });
    
    star.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.color = '#ffa500';
    });
});

// Efeito parallax suave no fundo
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        const rate = scrolled * -0.3;
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
});

// Animação de entrada dos elementos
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

// Observar elementos para animação
document.querySelectorAll('.content-left > *, .cta-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Efeito de digitação no título principal
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Aplicar efeito de digitação ao título após carregar
window.addEventListener('load', () => {
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        // Não aplicar efeito de digitação para evitar problemas com HTML
        // Manter o HTML original
        console.log('Título carregado corretamente');
    }
});

// Contador animado para o banner de prova social
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = `+${Math.floor(start)} clientes já garantiram o acesso!`;
        
        if (start >= target) {
            element.textContent = `+${target} clientes já garantiram o acesso!`;
            clearInterval(timer);
        }
    }, 16);
}

// Iniciar contador quando a página carregar
window.addEventListener('load', () => {
    const socialBanner = document.querySelector('.social-proof-banner span');
    if (socialBanner) {
        setTimeout(() => {
            animateCounter(socialBanner, 2500, 2000);
        }, 1500);
    }
});

// Efeito de brilho no botão CTA
function addGlowEffect() {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.5)';
            setTimeout(() => {
                ctaButton.style.boxShadow = 'none';
            }, 1000);
        }, 3000);
    }
}

// Iniciar efeito de brilho
setTimeout(addGlowEffect, 2000);

// Efeito de hover no banner de prova social
const socialBanner = document.querySelector('.social-proof-banner');
if (socialBanner) {
    socialBanner.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 5px 15px rgba(0, 255, 136, 0.3)';
    });
    
    socialBanner.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
}

// Adicionar efeito de pulsação no logo
const logoIcon = document.querySelector('.logo-icon');
if (logoIcon) {
    setInterval(() => {
        logoIcon.style.transform = 'scale(1.1)';
        setTimeout(() => {
            logoIcon.style.transform = 'scale(1)';
        }, 200);
    }, 2000);
}

// Efeito de hover nas garantias
document.querySelectorAll('.guarantee-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px)';
        this.style.color = '#00ff88';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
        this.style.color = 'white';
    });
});

// Adicionar som de clique (simulado)
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
        // Simular feedback tátil
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
});

// Efeito de partículas no fundo (simulado com CSS)
function createParticles() {
    const hero = document.querySelector('.hero');
    if (hero) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '2px';
            particle.style.height = '2px';
            particle.style.background = '#00ff88';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.opacity = '0.3';
            particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
            particle.style.zIndex = '1';
            hero.appendChild(particle);
        }
    }
}

// Adicionar animação de flutuação para partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
    }
`;
document.head.appendChild(style);

// Criar partículas após carregar
window.addEventListener('load', () => {
    setTimeout(createParticles, 1000);
});

// FAQ Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });

    // Floating CTA Button functionality
    const floatingCtaButton = document.querySelector('.floating-cta-button');
    if (floatingCtaButton) {
        floatingCtaButton.addEventListener('click', function() {
            // Scroll to the main CTA section
            const mainCtaBox = document.querySelector('.cta-box');
            if (mainCtaBox) {
                mainCtaBox.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'center'
                });
                
                // Trigger click on main CTA button after scroll
                setTimeout(() => {
                    const mainCtaButton = document.querySelector('.cta-button');
                    if (mainCtaButton) {
                        mainCtaButton.click();
                    }
                }, 800);
            }
        });
    }
});
