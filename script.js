document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Menu Responsivo e Modo Escuro (Do código original) ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));

    const darkModeBtn = document.getElementById('modo-escuro-btn');
    const body = document.body;
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }
    darkModeBtn.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
        } else {
            localStorage.setItem('darkMode', 'disabled');
        }
    });

    // Função para rolar para a seção de títulos (usada no CTA Button)
    window.scrollToTitulos = function() {
        document.getElementById('titulos').scrollIntoView({ behavior: 'smooth' });
    };


    // --- 2. Carrossel de Destaques (Novo!) ---
    const carrossel = document.getElementById('destaques-carrossel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const items = document.querySelectorAll('.carrossel-item');
    let currentIndex = 0;

    function updateCarrossel() {
        // Move o carrossel na horizontal
        carrossel.style.transform = `translateX(${-currentIndex * 100}%)`;
    }

    // Botão Próximo
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarrossel();
    });

    // Botão Anterior
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarrossel();
    });

    // Rotação automática a cada 5 segundos
    setInterval(() => {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarrossel();
    }, 5000);


    // --- 3. Abas Interativas de Biografia (Novo!) ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // 1. Remove 'active' de todos os botões e conteúdos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // 2. Adiciona 'active' no botão clicado
            button.classList.add('active');

            // 3. Adiciona 'active' no conteúdo alvo
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // --- 4. Expansão da Lista de Títulos (Adaptação do código original, se mantiver) ---
    // (Pode remover esta parte, pois a Tabela de Brasileirão já está detalhada, 
    // mas mantenha se tiver uma lista de títulos secundários para expandir)
    const showAllBtn = document.getElementById('show-all-btn');
    const titulosDetalhados = document.getElementById('titulos-detalhados');

    if (showAllBtn) {
        showAllBtn.addEventListener('click', function() {
            titulosDetalhados.classList.toggle('hidden-content');
            if (titulosDetalhados.classList.contains('hidden-content')) {
                showAllBtn.textContent = 'Mostrar Todos os Títulos (Detalhado)';
            } else {
                showAllBtn.textContent = 'Esconder Detalhes';
            }
        });
    }
});