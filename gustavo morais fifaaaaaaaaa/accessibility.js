// Funcionalidades de acessibilidade para o Portal FIFA Mobile

document.addEventListener('DOMContentLoaded', function() {
    // Elementos do painel de acessibilidade
    const accessibilityToggle = document.getElementById('accessibility-toggle');
    const accessibilityOptions = document.getElementById('accessibility-options');
    const highContrastBtn = document.getElementById('high-contrast');
    const darkModeBtn = document.getElementById('dark-mode');
    const fontSmallerBtn = document.getElementById('font-smaller');
    const fontNormalBtn = document.getElementById('font-normal');
    const fontLargerBtn = document.getElementById('font-larger');
    const librasToggleBtn = document.getElementById('libras-toggle');
    const keyboardNavBtn = document.getElementById('keyboard-nav');
    const librasInterpreter = document.getElementById('libras-interpreter');

    // Navegação por abas
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');

    // Toggle do painel de acessibilidade
    accessibilityToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        accessibilityOptions.setAttribute('aria-hidden', isExpanded);
    });

    // Fechar painel ao clicar fora
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.accessibility-panel')) {
            accessibilityToggle.setAttribute('aria-expanded', 'false');
            accessibilityOptions.setAttribute('aria-hidden', 'true');
        }
    });

    // Alto contraste
    highContrastBtn.addEventListener('click', function() {
        const isPressed = this.getAttribute('aria-pressed') === 'true';
        this.setAttribute('aria-pressed', !isPressed);
        document.body.classList.toggle('high-contrast', !isPressed);
        
        // Salvar preferência
        localStorage.setItem('high-contrast', !isPressed);
    });

    // Modo escuro
    darkModeBtn.addEventListener('click', function() {
        const isPressed = this.getAttribute('aria-pressed') === 'true';
        this.setAttribute('aria-pressed', !isPressed);
        document.body.classList.toggle('dark-mode', !isPressed);
        
        // Salvar preferência
        localStorage.setItem('dark-mode', !isPressed);
    });

    // Controle de fonte
    fontSmallerBtn.addEventListener('click', function() {
        document.body.classList.remove('font-larger');
        document.body.classList.add('font-smaller');
        localStorage.setItem('font-size', 'smaller');
    });

    fontNormalBtn.addEventListener('click', function() {
        document.body.classList.remove('font-larger', 'font-smaller');
        localStorage.setItem('font-size', 'normal');
    });

    fontLargerBtn.addEventListener('click', function() {
        document.body.classList.remove('font-smaller');
        document.body.classList.add('font-larger');
        localStorage.setItem('font-size', 'larger');
    });

    // Toggle Libras
    librasToggleBtn.addEventListener('click', function() {
        const isPressed = this.getAttribute('aria-pressed') === 'true';
        this.setAttribute('aria-pressed', !isPressed);
        librasInterpreter.classList.toggle('active', !isPressed);
        
        localStorage.setItem('libras-active', !isPressed);
    });

    // Fechar intérprete de Libras
    const librasClose = document.querySelector('.libras-close');
    if (librasClose) {
        librasClose.addEventListener('click', function() {
            librasInterpreter.classList.remove('active');
            librasToggleBtn.setAttribute('aria-pressed', 'false');
            localStorage.setItem('libras-active', 'false');
        });
    }

    // Destacar foco do teclado
    keyboardNavBtn.addEventListener('click', function() {
        const isPressed = this.getAttribute('aria-pressed') === 'true';
        this.setAttribute('aria-pressed', !isPressed);
        document.body.classList.toggle('keyboard-focus', !isPressed);
        
        localStorage.setItem('keyboard-focus', !isPressed);
    });

    // Navegação por abas
    navLinks.forEach((link, index) => {
        link.addEventListener('click', function() {
            // Remove active de todos os links
            navLinks.forEach(l => {
                l.classList.remove('active');
                l.setAttribute('aria-selected', 'false');
                l.setAttribute('tabindex', '-1');
            });

            // Remove active de todos os conteúdos
            tabContents.forEach(content => {
                content.classList.remove('active');
            });

            // Ativa o link clicado
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');
            this.setAttribute('tabindex', '0');

            // Ativa o conteúdo correspondente
            const tabId = this.getAttribute('data-tab');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
                targetContent.focus();
            }
        });

        // Navegação por teclado nas abas
        link.addEventListener('keydown', function(e) {
            let targetIndex;
            
            switch(e.key) {
                case 'ArrowRight':
                    e.preventDefault();
                    targetIndex = (index + 1) % navLinks.length;
                    navLinks[targetIndex].click();
                    navLinks[targetIndex].focus();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    targetIndex = (index - 1 + navLinks.length) % navLinks.length;
                    navLinks[targetIndex].click();
                    navLinks[targetIndex].focus();
                    break;
                case 'Home':
                    e.preventDefault();
                    navLinks[0].click();
                    navLinks[0].focus();
                    break;
                case 'End':
                    e.preventDefault();
                    navLinks[navLinks.length - 1].click();
                    navLinks[navLinks.length - 1].focus();
                    break;
            }
        });
    });

    // Formulários
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envio do formulário
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Feedback visual
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviado!';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                this.reset();
            }, 2000);
            
            console.log('Dados do formulário:', data);
        });
    });

    // Carregar preferências salvas
    function loadPreferences() {
        // Alto contraste
        if (localStorage.getItem('high-contrast') === 'true') {
            highContrastBtn.setAttribute('aria-pressed', 'true');
            document.body.classList.add('high-contrast');
        }

        // Modo escuro
        if (localStorage.getItem('dark-mode') === 'true') {
            darkModeBtn.setAttribute('aria-pressed', 'true');
            document.body.classList.add('dark-mode');
        }

        // Tamanho da fonte
        const fontSize = localStorage.getItem('font-size');
        if (fontSize === 'smaller') {
            document.body.classList.add('font-smaller');
        } else if (fontSize === 'larger') {
            document.body.classList.add('font-larger');
        }

        // Libras
        if (localStorage.getItem('libras-active') === 'true') {
            librasToggleBtn.setAttribute('aria-pressed', 'true');
            librasInterpreter.classList.add('active');
        }

        // Foco do teclado
        if (localStorage.getItem('keyboard-focus') === 'true') {
            keyboardNavBtn.setAttribute('aria-pressed', 'true');
            document.body.classList.add('keyboard-focus');
        }
    }

    // Carregar preferências ao inicializar
    loadPreferences();

    // Melhorar acessibilidade dos elementos de áudio
    const audioElements = document.querySelectorAll('audio');
    audioElements.forEach(audio => {
        audio.addEventListener('loadstart', function() {
            console.log('Carregando áudio:', this.getAttribute('aria-label'));
        });
        
        audio.addEventListener('error', function() {
            console.error('Erro ao carregar áudio:', this.getAttribute('aria-label'));
            // Criar mensagem de erro acessível
            const errorMsg = document.createElement('div');
            errorMsg.setAttribute('role', 'alert');
            errorMsg.textContent = 'Erro ao carregar o arquivo de áudio. Verifique sua conexão.';
            errorMsg.style.color = 'red';
            errorMsg.style.marginTop = '10px';
            this.parentNode.insertBefore(errorMsg, this.nextSibling);
        });
    });

    // Anunciar mudanças de aba para leitores de tela
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.style.position = 'absolute';
    announcer.style.left = '-10000px';
    announcer.style.width = '1px';
    announcer.style.height = '1px';
    announcer.style.overflow = 'hidden';
    document.body.appendChild(announcer);

    // Anunciar quando uma nova aba é selecionada
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const tabName = this.textContent;
            announcer.textContent = `Navegando para a seção ${tabName}`;
        });
    });
});

