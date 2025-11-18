/* ============================================
   JAVASCRIPT PURO - Sistema Respiratório
   Interatividade e Lógica do Quiz
   ============================================ */

// INICIALIZAÇÃO DO DOCUMENTO
document.addEventListener('DOMContentLoaded', function () {
    console.log('Sistema Respiratório - Página carregada');

    // Inicializar funcionalidades
    initNavigation();
    initQuiz();
    initGridItems();
});

// ============================================
// NAVEGAÇÃO
// ============================================

function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');

    navBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const sectionId = this.getAttribute('data-section');
            handleNavigation(sectionId, this);
        });
    });
}

function handleNavigation(sectionId, buttonElement) {
    console.log('Navegando para:', sectionId);

    // Remover classe ativa de todos os botões
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Adicionar classe ativa ao botão clicado
    buttonElement.classList.add('active');

    // Scroll suave para a seção correspondente
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        // Calcular offset para compensar o header fixo
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight - 20;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================
// GRID ITEMS (Como Funciona, Doenças)
// ============================================

function initGridItems() {
    const gridItems = document.querySelectorAll('.grid-item');

    gridItems.forEach(item => {
        item.addEventListener('click', function () {
            handleGridItemClick(this);
        });

        // Adicionar efeito de foco para acessibilidade
        item.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleGridItemClick(this);
            }
        });
    });
}

function handleGridItemClick(element) {
    const title = element.textContent;
    console.log('Grid item clicado:', title);

    // Adicionar efeito visual
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
        element.style.transform = '';
    }, 150);

    // Aqui você pode adicionar mais lógica, como abrir um modal ou navegar para uma página de detalhes
}

// ============================================
// QUIZ
// ============================================

function initQuiz() {
    const quizItems = document.querySelectorAll('.quiz-item');

    quizItems.forEach((item, index) => {
        const radioButtons = item.querySelectorAll('input[type="radio"]');

        radioButtons.forEach(radio => {
            radio.addEventListener('change', function () {
                handleQuizAnswer(this, index + 1);
            });
        });
    });

    // Adicionar evento ao botao de enviar
    const submitBtn = document.getElementById('submitQuizBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitQuiz);
    }

    // Adicionar evento ao botao de resetar
    const resetBtn = document.getElementById('resetQuizBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetQuizForm);
    }
}

function handleQuizAnswer(radioElement, questionNumber) {
    const selectedValue = radioElement.value;
    const questionName = radioElement.name;

    console.log(`Pergunta ${questionNumber}: Resposta selecionada - ${selectedValue}`);

    // Adicionar feedback visual
    const quizOption = radioElement.closest('.quiz-option');
    if (quizOption) {
        quizOption.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
    }

    // Aqui você pode adicionar validação de respostas corretas
    validateAnswer(questionNumber, selectedValue);
}

function validateAnswer(questionNumber, answer) {
    // Respostas corretas (você pode ajustar conforme necessário)
    const correctAnswers = {
        1: 'b', // Trocar gases com o ambiente
        2: 'b', // Narinas
        3: 'b', // 12 a 20 vezes
        4: 'c', // Dióxido de carbono
        5: 'a'  // Costelas
    };

    const isCorrect = correctAnswers[questionNumber] === answer;

    console.log(`Pergunta ${questionNumber}: ${isCorrect ? 'Correto!' : 'Incorreto!'}`);

    // Você pode adicionar um sistema de pontuação aqui
    // ou exibir feedback ao usuário
}

// Funcao para enviar o quiz
function submitQuiz() {
    const result = calculateQuizScore();

    // Validar se todas as perguntas foram respondidas
    if (result.total === 0 || Object.keys(getQuizAnswers()).length === 0) {
        alert('Por favor, responda todas as perguntas antes de enviar!');
        return;
    }

    // Exibir resultado
    displayQuizResult(result);
}

// Funcao para exibir o resultado
function displayQuizResult(result) {
    const resultDiv = document.getElementById('quizResult');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    const submitBtn = document.getElementById('submitQuizBtn');

    // Determinar mensagem baseada na pontuacao
    let title = '';
    let message = '';

    if (result.percentage === 100) {
        title = 'Parabens!';
        message = `Voce acertou todas as ${result.total} perguntas! Excelente desempenho!`;
    } else if (result.percentage >= 80) {
        title = 'Muito Bom!';
        message = `Voce acertou ${result.score} de ${result.total} perguntas (${result.percentage}%). Otimo resultado!`;
    } else if (result.percentage >= 60) {
        title = 'Bom!';
        message = `Voce acertou ${result.score} de ${result.total} perguntas (${result.percentage}%). Continue estudando!`;
    } else if (result.percentage >= 40) {
        title = 'Pode Melhorar';
        message = `Voce acertou ${result.score} de ${result.total} perguntas (${result.percentage}%). Revise o conteudo e tente novamente!`;
    } else {
        title = 'Tente Novamente';
        message = `Voce acertou ${result.score} de ${result.total} perguntas (${result.percentage}%). Estude mais sobre o sistema respiratorio!`;
    }

    resultTitle.textContent = title;
    resultMessage.textContent = message;

    // Mostrar resultado e esconder botao de envio
    resultDiv.style.display = 'block';
    submitBtn.style.display = 'none';
}

// Funcao para resetar o quiz
function resetQuizForm() {
    // Limpar todas as respostas
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.checked = false;
    });

    // Esconder resultado e mostrar botao de envio
    const resultDiv = document.getElementById('quizResult');
    const submitBtn = document.getElementById('submitQuizBtn');

    resultDiv.style.display = 'none';
    submitBtn.style.display = 'block';

    // Scroll para o topo do quiz
    const quizSection = document.querySelector('.quiz-container');
    if (quizSection) {
        quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    console.log('Quiz resetado');
}

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

// Função para scroll suave
function smoothScroll(target) {
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Função para adicionar classe ativa
function setActive(element) {
    document.querySelectorAll('.active').forEach(el => {
        el.classList.remove('active');
    });
    element.classList.add('active');
}

// Função para obter todas as respostas do quiz
function getQuizAnswers() {
    const answers = {};
    const radioButtons = document.querySelectorAll('input[type="radio"]:checked');

    radioButtons.forEach(radio => {
        answers[radio.name] = radio.value;
    });

    return answers;
}

// Funcao para resetar o quiz (mantida para compatibilidade)
function resetQuiz() {
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.checked = false;
    });

    console.log('Quiz resetado');
}

// Função para calcular pontuação do quiz
function calculateQuizScore() {
    const correctAnswers = {
        q1: 'b',
        q2: 'b',
        q3: 'b',
        q4: 'c',
        q5: 'a'
    };

    const userAnswers = getQuizAnswers();
    let score = 0;
    let total = Object.keys(correctAnswers).length;

    for (let question in correctAnswers) {
        if (userAnswers[question] === correctAnswers[question]) {
            score++;
        }
    }

    return { score, total, percentage: Math.round((score / total) * 100) };
}

// ============================================
// EVENT LISTENERS GLOBAIS
// ============================================

// Adicionar suporte para tecla Escape para fechar modais (se implementados)
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        console.log('Tecla Escape pressionada');
        // Aqui você pode adicionar lógica para fechar modais
    }
});

// Adicionar suporte para detecção de mudanças de tema (se implementado)
if (window.matchMedia) {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    darkModeQuery.addEventListener('change', (e) => {
        console.log('Preferência de tema alterada:', e.matches ? 'dark' : 'light');
        // Aqui você pode adicionar lógica para alternar temas
    });
}

// ============================================
// CONSOLE PARA DEBUG
// ============================================

console.log('Sistema Respiratório - Scripts carregados com sucesso');
console.log('Versão: 1.0');
console.log('Autor: Conversão de Layout');
