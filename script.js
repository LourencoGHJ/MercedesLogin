// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    
    // Elementos do DOM
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formContents = document.querySelectorAll('.form-content');
    const inputs = document.querySelectorAll('.input-group input');
    const forms = document.querySelectorAll('form');
    const socialIcons = document.querySelectorAll('.social-icon');

    // Função para alternar entre tabs
    function switchTab(tabName) {
        // Remove classe active de todos os tabs e conteúdos
        tabBtns.forEach(btn => btn.classList.remove('active'));
        formContents.forEach(content => content.classList.remove('active'));

        // Adiciona classe active ao tab clicado e seu conteúdo correspondente
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        const activeContent = document.getElementById(`${tabName}-form`);
        
        if (activeTab && activeContent) {
            activeTab.classList.add('active');
            activeContent.classList.add('active');
        }
    }

    // Event listeners para os tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // Animações para os inputs
    inputs.forEach(input => {
        // Verifica se o input já tem valor ao carregar
        if (input.value) {
            input.parentElement.classList.add('has-value');
        }

        // Event listener para focus
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        // Event listener para blur
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            if (this.value) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });

        // Event listener para input (tempo real)
        input.addEventListener('input', function() {
            if (this.value) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });
    });

    // Validação e submissão dos formulários
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const inputs = this.querySelectorAll('input[required]');
            let isValid = true;

            // Validação básica
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    showError(input, 'Este campo é obrigatório');
                } else {
                    clearError(input);
                }

                // Validação específica para email
                if (input.type === 'email' && input.value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        isValid = false;
                        showError(input, 'Email inválido');
                    }
                }

                // Validação para password
                if (input.type === 'password' && input.value) {
                    if (input.value.length < 6) {
                        isValid = false;
                        showError(input, 'A senha deve ter pelo menos 6 caracteres');
                    }
                }
            });

            // Verificação do checkbox no formulário de signup
            const checkbox = this.querySelector('input[type="checkbox"]');
            if (checkbox && !checkbox.checked) {
                isValid = false;
                showError(checkbox, 'Você deve aceitar os termos');
            }

            if (isValid) {
                // Simula envio do formulário
                showSuccessMessage(this);
            }
        });
    });

    // Função para mostrar erro
    function showError(element, message) {
        // Remove mensagem de erro anterior
        clearError(element);
        
        // Cria elemento de erro
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #ff6b6b;
            font-size: 0.8rem;
            margin-top: 5px;
            animation: slideDown 0.3s ease;
        `;
        
        element.parentElement.appendChild(errorDiv);
        element.style.borderBottomColor = '#ff6b6b';
    }

    // Função para limpar erro
    function clearError(element) {
        const existingError = element.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        element.style.borderBottomColor = '';
    }

    // Função para mostrar mensagem de sucesso
    function showSuccessMessage(form) {
        const button = form.querySelector('.register-btn');
        const originalText = button.textContent;
        
        button.textContent = 'Enviando...';
        button.style.background = '#00d4aa';
        button.style.borderColor = '#00d4aa';
        button.disabled = true;

        // Simula delay de envio
        setTimeout(() => {
            button.textContent = 'Sucesso!';
            button.style.background = '#28a745';
            button.style.borderColor = '#28a745';
            
            // Reset após 2 segundos
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = 'transparent';
                button.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                button.disabled = false;
                form.reset();
                
                // Remove classes de valor dos inputs
                form.querySelectorAll('.input-group').forEach(group => {
                    group.classList.remove('has-value');
                });
            }, 2000);
        }, 1500);
    }

    // Event listeners para ícones sociais
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            // Adiciona efeito de clique
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Simula login social
            const platform = this.querySelector('i').className.includes('facebook') ? 'Facebook' :
                           this.querySelector('i').className.includes('twitter') ? 'Twitter' : 'Google+';
            
            console.log(`Login com ${platform} clicado`);
        });
    });

    // Efeito de parallax sutil no painel
    const loginPanel = document.querySelector('.login-panel');
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        loginPanel.style.transform = `translateY(${rate}px)`;
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);

    // Animação de entrada dos elementos
    function animateOnScroll() {
        const elements = document.querySelectorAll('.input-group, .checkbox-group, .register-btn, .social-login');
        
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(20px)';
                element.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, 100);
            }, index * 100);
        });
    }

    // Executa animação após carregamento
    setTimeout(animateOnScroll, 500);

    // Adiciona CSS para animações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .input-group.focused input {
            border-bottom-color: #00d4aa !important;
        }
        
        .input-group.has-value label {
            top: -20px !important;
            font-size: 0.8rem !important;
            color: #00d4aa !important;
        }
    `;
    document.head.appendChild(style);

    // Previne comportamento padrão do formulário
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const activeForm = document.querySelector('.form-content.active form');
            if (activeForm) {
                activeForm.dispatchEvent(new Event('submit'));
            }
        }
    });

    console.log('Mercedes Login Page carregada com sucesso!');
}); 