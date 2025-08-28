// Smooth scroll to payment section
function scrollToPayment() {
    document.getElementById('payment').scrollIntoView({
        behavior: 'smooth'
    });
}

// Show PIX payment modal
function showPixPayment() {
    document.getElementById('pixModal').style.display = 'block';
}

// Show card payment modal
function showCardPayment() {
    document.getElementById('cardModal').style.display = 'block';
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Copy PIX key to clipboard
function copyPixKey() {
    const pixKey = document.getElementById('pixKey').textContent;
    navigator.clipboard.writeText(pixKey).then(function() {
        // Show feedback
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        copyBtn.style.background = '#27ae60';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = '#00d4aa';
        }, 2000);
    }).catch(function(err) {
        console.error('Erro ao copiar: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = pixKey;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        // Show feedback
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        copyBtn.style.background = '#27ae60';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = '#00d4aa';
        }, 2000);
    });
}

// Redirect to Kiwify (placeholder - replace with actual Kiwify link)
function redirectToKiwify() {
    // Replace this URL with the actual Kiwify product lin    window.open(\'https://pay.kiwify.com.br/4qYcehu\', \'_blank\');

// Close modal when clicking outside
window.onclick = function(event) {
    const pixModal = document.getElementById('pixModal');
    const cardModal = document.getElementById('cardModal');
    
    if (event.target === pixModal) {
        pixModal.style.display = 'none';
    }
    if (event.target === cardModal) {
        cardModal.style.display = 'none';
    }
}

// Add scroll animations
function addScrollAnimations() {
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

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.benefit-item, .problem-item, .audience-item, .transformation-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    addScrollAnimations();
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-payment');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add floating effect to hero image
function addFloatingEffect() {
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        let position = 0;
        setInterval(() => {
            position += 0.01;
            heroImage.style.transform = `translateY(${Math.sin(position) * 10}px)`;
        }, 50);
    }
}

// Initialize floating effect
document.addEventListener('DOMContentLoaded', addFloatingEffect);

// Add particle effect to hero section
function createParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }
    
    // Add CSS animation for particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
            50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
        }
    `;
    document.head.appendChild(style);
}

// Initialize particles
document.addEventListener('DOMContentLoaded', createParticles);

