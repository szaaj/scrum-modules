// Quiz vragen met antwoorden
const quizQuestions = [
    {
        question: "Hoeveel pilaren heeft Scrum?",
        options: ["2 pilaren", "3 pilaren", "4 pilaren", "5 pilaren"],
        correct: 1,
        explanation: "Scrum heeft 3 pilaren: Transparency, Inspection en Adaptation!"
    },
    {
        question: "Wat is een User Story?",
        options: [
            "Een technische specificatie",
            "Een korte beschrijving vanuit gebruikersperspectief",
            "Een bug rapport",
            "Een tijdschema"
        ],
        correct: 1,
        explanation: "Een User Story beschrijft wat een gebruiker wil en waarom - geen technische details!"
    },
    {
        question: "Welk format hoort bij een User Story?",
        options: [
            "Wie, Wat, Wanneer",
            "Als een, Wil ik, Zodat",
            "Begin, Midden, Einde",
            "Input, Process, Output"
        ],
        correct: 1,
        explanation: "User Stories volgen het format: Als een [gebruiker], Wil ik [actie], Zodat [doel]"
    },
    {
        question: "Wat betekent 'Definition of Done' (DoD)?",
        options: [
            "Wanneer de Sprint voorbij is",
            "Een checklist wanneer werk echt klaar is",
            "Wanneer de klant tevreden is",
            "Het einde van het project"
        ],
        correct: 1,
        explanation: "DoD is een checklist die bepaalt wanneer iets écht af is - geen 'bijna klaar'!"
    },
    {
        question: "Wat komt VOOR de Definition of Done?",
        options: [
            "Definition of Maybe",
            "Definition of Start",
            "Definition of Ready",
            "Definition of Planning"
        ],
        correct: 2,
        explanation: "De Definition of Ready (DoR) checkt of je mag beginnen, de DoD checkt of je klaar bent!"
    },
    {
        question: "Wat betekent de 'M' in MoSCoW?",
        options: ["Maybe Have", "Must Have", "Might Have", "More Have"],
        correct: 1,
        explanation: "Must Have = topprioriteit, dit MOET in het product!"
    },
    {
        question: "Welke MoSCoW categorie is 'nice to have maar niet essentieel'?",
        options: ["Must Have", "Should Have", "Could Have", "Won't Have"],
        correct: 2,
        explanation: "Could Have = leuk om te hebben, doen we als er tijd over is!"
    },
    {
        question: "Welke pilaar betekent dat iedereen kan zien wat er gebeurt?",
        options: ["Adaptation", "Inspection", "Transparency", "Communication"],
        correct: 2,
        explanation: "Transparency (Transparantie) zorgt ervoor dat alles zichtbaar en open is voor het team!"
    },
    {
        question: "Hoe lang duurt een Daily Scrum maximaal?",
        options: ["15 minuten", "30 minuten", "1 uur", "Zolang als nodig"],
        correct: 0,
        explanation: "De Daily Scrum duurt maximaal 15 minuten - kort en krachtig!"
    },
    {
        question: "Wie bepaalt WAT er in het product komt?",
        options: ["Scrum Master", "Product Owner", "Developers", "De klant"],
        correct: 1,
        explanation: "De Product Owner bepaalt de prioriteiten en wat waarde oplevert."
    },
    {
        question: "Wanneer is een User Story 'Ready'?",
        options: [
            "Als de code geschreven is",
            "Als het voldoet aan de Definition of Ready checklist",
            "Als de klant het goedkeurt",
            "Als het in de backlog staat"
        ],
        correct: 1,
        explanation: "Een Story is Ready als het voldoet aan de DoR: duidelijk, geschat, klein genoeg, etc."
    },
    {
        question: "Wat is een Sprint?",
        options: [
            "Een super snelle manier van rennen",
            "Een vergadering",
            "Een tijdsblok van max 1 maand waarin gewerkt wordt",
            "Een type software"
        ],
        correct: 2,
        explanation: "Een Sprint is een korte periode (1-4 weken) waarin het team werkt aan een doel."
    },
    {
        question: "Wat betekent 'Won't Have' in MoSCoW?",
        options: [
            "Dit is verplicht",
            "Dit doen we later of helemaal niet",
            "Dit is nice to have",
            "Dit is belangrijk"
        ],
        correct: 1,
        explanation: "Won't Have = niet nu! Dit komt later of helemaal niet in deze versie."
    },
    {
        question: "Welke pilaar gaat over het regelmatig checken van je voortgang?",
        options: ["Transparency", "Inspection", "Adaptation", "Reflection"],
        correct: 1,
        explanation: "Inspection betekent regelmatig inspecteren of je nog op de goede weg bent!"
    },
    {
        question: "Welke rol helpt het team beter te werken en lost blokkades op?",
        options: ["Product Owner", "Scrum Master", "Developer", "CEO"],
        correct: 1,
        explanation: "De Scrum Master is de coach die het team helpt om beter te worden!"
    },
    {
        question: "Waarom zijn User Stories beter dan technische specs?",
        options: [
            "Ze zijn korter",
            "Ze focussen op de gebruiker en starten gesprekken",
            "Ze zijn makkelijker te schrijven",
            "Ze kosten minder tijd"
        ],
        correct: 1,
        explanation: "User Stories houden de focus op de gebruiker en zijn voor iedereen begrijpelijk!"
    },
    {
        question: "Wat is de Product Backlog?",
        options: [
            "Een lijst met bugs",
            "De ultieme to-do lijst van alles wat gemaakt moet worden",
            "Een tijdschema",
            "Een lijst van teamleden"
        ],
        correct: 1,
        explanation: "De Product Backlog is de master to-do lijst met alle features en ideeën."
    },
    {
        question: "Welke pilaar gaat over aanpassen als iets niet werkt?",
        options: ["Transparency", "Inspection", "Adaptation", "Innovation"],
        correct: 2,
        explanation: "Adaptation betekent dat je flexibel bent en aanpast op basis van wat je leert!"
    },
    {
        question: "Hoeveel Scrum Values zijn er?",
        options: ["3", "5", "7", "10"],
        correct: 1,
        explanation: "Er zijn 5 Scrum Values: Commitment, Courage, Focus, Openness en Respect."
    },
    {
        question: "Wat gebeurt er tijdens de Sprint Review?",
        options: [
            "Team reflecteert op het proces",
            "Team laat zien wat ze gemaakt hebben",
            "Team plant volgende Sprint",
            "Team neemt pauze"
        ],
        correct: 1,
        explanation: "In de Sprint Review laat het team hun werk zien en krijgen ze feedback!"
    }
];

// State management
let currentQuestionIndex = 0;
let score = 0;
let quizStarted = false;

// DOM Elements
const startBtn = document.getElementById('startBtn');
const mainContent = document.getElementById('mainContent');
const quizCard = document.getElementById('quizCard');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const nextBtn = document.getElementById('nextBtn');
const currentScore = document.getElementById('currentScore');
const questionNumber = document.getElementById('questionNumber');
const totalQuestions = document.getElementById('totalQuestions');
const quizResult = document.getElementById('quizResult');
const progressBar = document.getElementById('progressBar');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    totalQuestions.textContent = quizQuestions.length;
    updateProgressBar();
});

// Start button handler
startBtn.addEventListener('click', () => {
    mainContent.scrollIntoView({ behavior: 'smooth' });
});

// Update progress bar on scroll
window.addEventListener('scroll', updateProgressBar);

function updateProgressBar() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    progressBar.style.width = Math.min(progress, 100) + '%';
}

// Quiz functionality
function startQuiz() {
    if (quizStarted) return;
    quizStarted = true;
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        showResults();
        return;
    }

    const question = quizQuestions[currentQuestionIndex];
    quizQuestion.textContent = question.question;
    
    quizOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectAnswer(index));
        quizOptions.appendChild(optionDiv);
    });

    nextBtn.style.display = 'none';
    questionNumber.textContent = currentQuestionIndex + 1;
}

function selectAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.quiz-option');
    
    // Disable all options
    options.forEach(option => option.classList.add('disabled'));
    
    // Check if answer is correct
    if (selectedIndex === question.correct) {
        options[selectedIndex].classList.add('correct');
        score++;
        currentScore.textContent = score;
        
        // Show celebration animation
        celebrateCorrectAnswer();
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
    }
    
    // Show explanation
    setTimeout(() => {
        const explanation = document.createElement('div');
        explanation.className = 'info-box';
        explanation.style.marginTop = '1.5rem';
        explanation.innerHTML = `
            <span class="info-icon">💡</span>
            <p>${question.explanation}</p>
        `;
        quizCard.appendChild(explanation);
        
        nextBtn.style.display = 'block';
    }, 1000);
}

function celebrateCorrectAnswer() {
    // Create confetti effect
    for (let i = 0; i < 30; i++) {
        createConfetti();
    }
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = ['#6366f1', '#ec4899', '#f59e0b', '#10b981'][Math.floor(Math.random() * 4)];
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    document.body.appendChild(confetti);
    
    const animation = confetti.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: 2000 + Math.random() * 1000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    animation.onfinish = () => confetti.remove();
}

nextBtn.addEventListener('click', () => {
    // Remove explanation if exists
    const explanation = quizCard.querySelector('.info-box');
    if (explanation) {
        explanation.remove();
    }
    
    currentQuestionIndex++;
    loadQuestion();
});

function showResults() {
    quizCard.style.display = 'none';
    quizResult.style.display = 'block';
    
    const percentage = Math.round((score / quizQuestions.length) * 100);
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalPercentage').textContent = percentage + '%';
    
    let resultIcon, resultTitle, resultMessage;
    
    if (percentage >= 90) {
        resultIcon = '🏆';
        resultTitle = 'Legendary! Je bent een Scrum Ninja!';
        resultMessage = 'Wow, je hebt Scrum helemaal onder de knie! Ready voor de echte wereld!';
    } else if (percentage >= 70) {
        resultIcon = '🎯';
        resultTitle = 'Nice! Je hebt het door!';
        resultMessage = 'Goed bezig! Je kent de basics en kan nu verder oefenen.';
    } else if (percentage >= 50) {
        resultIcon = '💪';
        resultTitle = 'Niet slecht voor een beginner!';
        resultMessage = 'Je hebt de basis te pakken, maar er is nog ruimte voor groei. Keep going!';
    } else {
        resultIcon = '📚';
        resultTitle = 'Time to level up!';
        resultMessage = 'Geen zorgen! Lees de uitleg nog een keer door en probeer het opnieuw.';
    }
    
    document.getElementById('resultIcon').textContent = resultIcon;
    document.getElementById('resultTitle').textContent = resultTitle;
    document.getElementById('resultMessage').textContent = resultMessage;
    
    // Scroll to results
    quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.getElementById('restartBtn').addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    currentScore.textContent = '0';
    quizStarted = false;
    
    quizCard.style.display = 'block';
    quizResult.style.display = 'none';
    
    loadQuestion();
    
    // Scroll back to quiz
    document.getElementById('quizSection').scrollIntoView({ behavior: 'smooth' });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Start quiz when quiz section is visible
            if (entry.target.id === 'quizSection' && !quizStarted) {
                setTimeout(startQuiz, 500);
            }
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add hover sound effect (optional - can be enabled)
const hoverElements = document.querySelectorAll('.role-card, .value-card, .resource-card');
hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        // Optional: Add sound effect here
        element.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
});

// Easter egg: Konami code for extra animation
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 5000);
    
    // Show celebration
    for (let i = 0; i < 100; i++) {
        setTimeout(() => createConfetti(), i * 30);
    }
}

// Performance optimization: Lazy load images if any
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// Add keyboard navigation for quiz
document.addEventListener('keydown', (e) => {
    if (!quizStarted) return;
    
    if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const options = document.querySelectorAll('.quiz-option');
        if (options[optionIndex] && !options[optionIndex].classList.contains('disabled')) {
            selectAnswer(optionIndex);
        }
    }
    
    if (e.key === 'Enter' && nextBtn.style.display === 'block') {
        nextBtn.click();
    }
});

// Add visual feedback for scroll progress on mobile
let lastScrollTop = 0;
const header = document.querySelector('.progress-container');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down
        header.style.transform = 'translateY(0)';
    } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

// Console easter egg
console.log(`
🚀 Scrum Masterclass - Developer Edition
====================================

Je bent een nieuwsgierige developer! 💻
Hier zijn wat extra tips:

1. Scrum is niet alleen voor developers
2. Communication > Code
3. Done betekent ECHT done
4. Retrospectives zijn goud waard
5. Je bent deel van een team, niet een solo warrior

Keep learning! 🎓
`);
