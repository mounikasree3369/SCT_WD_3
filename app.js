/**
 * Q-MINIMAL // WEB APPLICATION LOGIC ENGINE
 * Procedural Audio Synth, Particle Physics Confetti, and State-of-the-Art Quiz Controllers
 */

// ==========================================================================
// DEFAULT QUIZ DATABASE
// ==========================================================================
const DEFAULT_QUIZZES = [
    {
        id: "web-dev-master",
        title: "Web Development Master",
        desc: "Challenge your skills with modern JavaScript features, CSS layouts, and HTML5 semantics.",
        category: "Web Development",
        icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
        questions: [
            {
                id: "wd-q1",
                type: "single",
                difficulty: "easy",
                question: "Which JavaScript keyword introduces a block-scoped variable that CANNOT be reassigned?",
                options: ["var", "let", "const", "define"],
                answer: "const",
                explanation: "<strong>const</strong> creates a read-only reference to a value, which is block-scoped. Unlike <strong>let</strong>, it cannot be reassigned after declaration."
            },
            {
                id: "wd-q2",
                type: "multi",
                difficulty: "medium",
                question: "Which of the following display values are native layout models in CSS? (Select all that apply)",
                options: ["flex", "inline-block", "grid", "float-box"],
                answer: ["flex", "inline-block", "grid"],
                explanation: "<strong>flex</strong>, <strong>grid</strong>, and <strong>inline-block</strong> are true native display layout properties. <strong>float-box</strong> is not a valid CSS display property."
            },
            {
                id: "wd-q3",
                type: "fill",
                difficulty: "easy",
                question: "What does DOM stand for in reference to browser scripting?",
                answer: "Document Object Model",
                explanation: "The <strong>Document Object Model (DOM)</strong> is a programming interface for HTML documents, representing the page structure as a nodes tree."
            },
            {
                id: "wd-q4",
                type: "single",
                difficulty: "medium",
                question: "What does setting 'box-sizing: border-box' accomplish in CSS?",
                options: [
                    "Forces all borders to be exactly 1px thick",
                    "Includes padding and borders inside the specified width and height",
                    "Prevents elements from overflowing outside the viewport",
                    "Centers text inside an element relative to its borders"
                ],
                answer: "Includes padding and borders inside the specified width and height",
                explanation: "<strong>border-box</strong> tells the browser to include any border and padding in the values you specify for an element's width and height, making layout sizing far more intuitive."
            },
            {
                id: "wd-q5",
                type: "multi",
                difficulty: "hard",
                question: "Which of the following are valid HTML5 semantic tags? (Select all that apply)",
                options: ["section", "div", "article", "span"],
                answer: ["section", "article"],
                explanation: "<strong>section</strong> and <strong>article</strong> are semantic HTML5 tags that describe their content's purpose. <strong>div</strong> and <strong>span</strong> are generic elements with no semantic meaning."
            }
        ]
    },
    {
        id: "science-cosmos",
        title: "Science & Space Cosmos",
        desc: "Explore the laws of nature, chemistry equations, and cosmic wonders of our universe.",
        category: "Cosmos & Science",
        icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
        questions: [
            {
                id: "sc-q1",
                type: "single",
                difficulty: "easy",
                question: "How many planets are officially recognized in our solar system?",
                options: ["7", "8", "9", "10"],
                answer: "8",
                explanation: "Our solar system has <strong>8 planets</strong> (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune). Pluto was reclassified as a dwarf planet in 2006."
            },
            {
                id: "sc-q2",
                type: "fill",
                difficulty: "easy",
                question: "What is the chemical symbol for the element Gold?",
                answer: "Au",
                explanation: "The chemical symbol for Gold is <strong>Au</strong>, derived from its Latin name 'Aurum', which translates to 'shining dawn'."
            },
            {
                id: "sc-q3",
                type: "multi",
                difficulty: "medium",
                question: "Which of these planets in our solar system are classified as outer gas or ice giants? (Select all that apply)",
                options: ["Mars", "Jupiter", "Neptune", "Venus"],
                answer: ["Jupiter", "Neptune"],
                explanation: "<strong>Jupiter</strong> is a massive gas giant, and <strong>Neptune</strong> is an ice giant. Venus and Mars are rocky, terrestrial inner planets."
            },
            {
                id: "sc-q4",
                type: "single",
                difficulty: "hard",
                question: "What is the approximate speed of light in a vacuum?",
                options: ["150,000 km/s", "300,000 km/s", "450,000 km/s", "600,000 km/s"],
                answer: "300,000 km/s",
                explanation: "Light travels at approximately <strong>300,000 kilometers per second</strong> (specifically 299,792 km/s) in a vacuum, which is the cosmic speed limit."
            }
        ]
    },
    {
        id: "world-history",
        title: "Chronicles of World History",
        desc: "Embark on an ancient voyage through dynasties, revolutions, and world-shaping events.",
        category: "History & Arts",
        icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><polyline points="12 6 12 12 16 14"></polyline></svg>`,
        questions: [
            {
                id: "hi-q1",
                type: "single",
                difficulty: "medium",
                question: "Which historical empire constructed the Colosseum in Rome?",
                options: ["Greek Empire", "Byzantine Empire", "Roman Empire", "Ottoman Empire"],
                answer: "Roman Empire",
                explanation: "The <strong>Roman Empire</strong> built the Colosseum in the center of Rome, starting construction under Emperor Vespasian in 72 AD."
            },
            {
                id: "hi-q2",
                type: "fill",
                difficulty: "medium",
                question: "In which year did the French Revolution officially begin with the storming of the Bastille?",
                answer: "1789",
                explanation: "The French Revolution began in <strong>1789</strong>, culminating in major social and political upheaval and the overthrow of the monarchy."
            },
            {
                id: "hi-q3",
                type: "multi",
                difficulty: "hard",
                question: "Who of the following historical figures signed the American Declaration of Independence in 1776? (Select all that apply)",
                options: ["Benjamin Franklin", "Thomas Jefferson", "George Washington", "Alexander Hamilton"],
                answer: ["Benjamin Franklin", "Thomas Jefferson"],
                explanation: "<strong>Benjamin Franklin</strong> and <strong>Thomas Jefferson</strong> were members of the Committee of Five who signed. George Washington did not sign as he was commanding the army in New York, and Hamilton did not sign either."
            }
        ]
    }
];

// ==========================================================================
// PROCEDURAL AUDIO SYNTHESIZER
// ==========================================================================
class SoundSynth {
    constructor() {
        this.enabled = true;
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            // Lazy initialization on first user interaction to bypass browser policies
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    playTone(frequency, duration, type = "sine", gainEnd = 0.001) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        try {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
            
            gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime); // Low volume for comfort
            gainNode.gain.exponentialRampToValueAtTime(gainEnd, this.ctx.currentTime + duration);

            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {
            console.error("Audio generation failed: ", e);
        }
    }

    playCorrect() {
        // High-pitched procedural double-chirp (C5 to E5)
        this.playTone(523.25, 0.12, "sine");
        setTimeout(() => {
            this.playTone(659.25, 0.22, "sine");
        }, 110);
    }

    playIncorrect() {
        // Flat, descending buzzer buzz (220Hz -> 140Hz)
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        try {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();

            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(220, this.ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(140, this.ctx.currentTime + 0.3);

            gainNode.gain.setValueAtTime(0.06, this.ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);

            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            osc.start();
            osc.stop(this.ctx.currentTime + 0.3);
        } catch (e) {
            console.error("Audio buzzer failed: ", e);
        }
    }

    playClick() {
        // Gentle click-pop
        this.playTone(800, 0.05, "sine", 0.01);
    }

    playFanfare() {
        // Synthetic high score arpeggio arpeggiating upward!
        const tones = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        tones.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 0.3, "sine");
            }, idx * 120);
        });
    }

    playTick() {
        // Soft wooden tension tick
        this.playTone(1200, 0.02, "triangle", 0.01);
    }
}

const synth = new SoundSynth();

// ==========================================================================
// APP STATE CONTROLLER
// ==========================================================================
const AppState = {
    // Current Active view state
    activeView: "view-landing",
    
    // Quiz collections
    quizzes: [],
    
    // Active gameplay variables
    currentQuiz: null,
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [], // Stores user responses: strings for single/fill, arrays for multi
    
    // Timer details
    questionTimeLimit: 15, // 15 seconds per question
    timerSecondsLeft: 15,
    timerInterval: null,
    
    // Statistics log
    quizStartTime: 0,
    questionStartTime: 0,
    timeTakenPerQuestion: [], // array of numbers (seconds)
    score: 0,
    
    // Lifelines availability
    lifelines: {
        fiftyFifty: { used: false },
        extraTime: { used: false },
        skip: { used: false }
    },

    // Creator State variables
    creatorQuizQuestions: [],

    init() {
        this.loadQuizzes();
        this.loadSettings();
    },

    loadQuizzes() {
        // Load default quizzes combined with custom user-created quizzes from localStorage
        const customQuizzes = JSON.parse(localStorage.getItem("q_minimal_custom_quizzes")) || [];
        this.quizzes = [...DEFAULT_QUIZZES, ...customQuizzes];
    },

    saveCustomQuiz(quiz) {
        const customQuizzes = JSON.parse(localStorage.getItem("q_minimal_custom_quizzes")) || [];
        customQuizzes.push(quiz);
        localStorage.setItem("q_minimal_custom_quizzes", JSON.stringify(customQuizzes));
        this.loadQuizzes();
    },

    loadSettings() {
        // Load sound preferences
        const soundPref = localStorage.getItem("q_minimal_sound_enabled");
        if (soundPref !== null) {
            synth.enabled = (soundPref === "true");
            this.updateSoundIcon();
        }

        // Load theme settings
        const themePref = localStorage.getItem("q_minimal_theme") || "dark";
        document.documentElement.setAttribute("data-theme", themePref);
        this.updateThemeIcon(themePref);
    },

    updateSoundIcon() {
        const soundOn = document.querySelector(".sound-on-icon");
        const soundOff = document.querySelector(".sound-off-icon");
        if (synth.enabled) {
            soundOn.classList.remove("hide");
            soundOff.classList.add("hide");
        } else {
            soundOn.classList.add("hide");
            soundOff.classList.remove("hide");
        }
    },

    updateThemeIcon(theme) {
        const moon = document.querySelector(".moon-icon");
        const sun = document.querySelector(".sun-icon");
        if (theme === "dark") {
            moon.classList.remove("hide");
            sun.classList.add("hide");
        } else {
            moon.classList.add("hide");
            sun.classList.remove("hide");
        }
    }
};

// Initialize App State immediately
AppState.init();

// ==========================================================================
// VIEW NAVIGATION CONTROLLER
// ==========================================================================
function switchView(targetViewId) {
    synth.playClick();
    
    const views = document.querySelectorAll(".view");
    views.forEach(v => {
        if (v.id === targetViewId) {
            v.style.display = "block";
            // Forces minor browser layout paint before transitions
            v.offsetHeight; 
            v.classList.add("active");
        } else {
            v.classList.remove("active");
            v.style.display = "none";
        }
    });

    AppState.activeView = targetViewId;
    window.scrollTo({ top: 0, behavior: "smooth" });

    // View specific activation logic
    if (targetViewId === "view-landing") {
        renderLandingGrid();
    } else if (targetViewId === "view-highscores") {
        renderHighScores();
    }
}

// Logo clicks return to landing
document.getElementById("header-logo").addEventListener("click", () => {
    // If inside a game, prompt safety warning
    if (AppState.activeView === "view-gameplay") {
        if (confirm("Are you sure you want to quit the current quiz? Your current progress will be lost.")) {
            clearInterval(AppState.timerInterval);
            switchView("view-landing");
        }
    } else {
        switchView("view-landing");
    }
});

// Settings & Audio togglers
document.getElementById("btn-sound-toggle").addEventListener("click", () => {
    const isEnabled = synth.toggle();
    localStorage.setItem("q_minimal_sound_enabled", isEnabled);
    AppState.updateSoundIcon();
    if (isEnabled) synth.playClick();
});

document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("q_minimal_theme", nextTheme);
    AppState.updateThemeIcon(nextTheme);
    synth.playClick();
});

// Shortcut buttons on Landing
document.getElementById("btn-go-creator").addEventListener("click", () => {
    initCreatorForm();
    switchView("view-creator");
});

document.getElementById("btn-go-highscores").addEventListener("click", () => {
    switchView("view-highscores");
});

// Back buttons
document.getElementById("btn-creator-back").addEventListener("click", () => {
    switchView("view-landing");
});
document.getElementById("btn-highscores-back").addEventListener("click", () => {
    switchView("view-landing");
});

// ==========================================================================
// VIEW 1: LANDING GRID CONTROLLER
// ==========================================================================
const difficultySelect = document.getElementById("difficulty-select");
difficultySelect.addEventListener("change", () => {
    synth.playClick();
    renderLandingGrid();
});

function renderLandingGrid() {
    const container = document.getElementById("category-list");
    container.innerHTML = "";

    const selectedDifficulty = difficultySelect.value;

    AppState.quizzes.forEach(quiz => {
        // Filter questions by difficulty if selected difficulty filter is active
        let filteredQuestions = quiz.questions;
        if (selectedDifficulty !== "all") {
            filteredQuestions = quiz.questions.filter(q => q.difficulty === selectedDifficulty);
        }

        // If a quiz has no questions matching difficulty filter, don't render it
        if (filteredQuestions.length === 0) return;

        const card = document.createElement("div");
        card.className = "category-card";
        
        // Count difficulty levels for visual dots indicator
        const isCustom = quiz.id.startsWith("custom-");
        const easyCount = filteredQuestions.filter(q => q.difficulty === "easy").length;
        const medCount = filteredQuestions.filter(q => q.difficulty === "medium").length;
        const hardCount = filteredQuestions.filter(q => q.difficulty === "hard").length;

        // Visual dots logic
        let dotHTML = "";
        if (easyCount > 0) dotHTML += '<span class="dot active" style="background:#10b981;" title="Easy questions present"></span>';
        if (medCount > 0) dotHTML += '<span class="dot active" style="background:#f59e0b;" title="Medium questions present"></span>';
        if (hardCount > 0) dotHTML += '<span class="dot active" style="background:#ef4444;" title="Hard questions present"></span>';

        card.innerHTML = `
            ${isCustom ? '<span class="custom-quiz-tag">Custom</span>' : ''}
            <div class="category-icon-wrapper">
                ${quiz.icon || `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle></svg>`}
            </div>
            <div class="category-meta">
                <h3>${escapeHTML(quiz.title)}</h3>
                <p>${escapeHTML(quiz.desc)}</p>
            </div>
            <div class="category-footer">
                <span class="q-count">${filteredQuestions.length} Questions</span>
                <div class="difficulty-dots">
                    ${dotHTML}
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            startQuiz(quiz, selectedDifficulty);
        });

        container.appendChild(card);
    });

    if (container.children.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <p>No quiz bundles match your selected difficulty filter. Try choosing "Mixed Difficulties".</p>
            </div>
        `;
    }
}

// Helper to escape HTML tags and secure inputs
function escapeHTML(str) {
    if (!str) return "";
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// ==========================================================================
// VIEW 2: GAMEPLAY GAME LOOP ENGINE
// ==========================================================================
function startQuiz(quiz, difficultyFilter) {
    synth.playClick();
    
    // Filter questions if difficulty filter was selected on dashboard
    let quizQuestions = [...quiz.questions];
    if (difficultyFilter !== "all") {
        quizQuestions = quiz.questions.filter(q => q.difficulty === difficultyFilter);
    }

    AppState.currentQuiz = quiz;
    AppState.questions = quizQuestions;
    AppState.currentQuestionIndex = 0;
    AppState.userAnswers = [];
    AppState.score = 0;
    
    // Reset lifelines
    AppState.lifelines.fiftyFifty.used = false;
    AppState.lifelines.extraTime.used = false;
    AppState.lifelines.skip.used = false;

    // Reset statistics logs
    AppState.quizStartTime = Date.now();
    AppState.timeTakenPerQuestion = [];

    // Set badge view header
    document.getElementById("game-category-badge").textContent = quiz.category || "Quiz Challenge";

    setupLifelineButtons();
    switchView("view-gameplay");
    loadQuestion();
}

function setupLifelineButtons() {
    const btn50 = document.getElementById("lifeline-50-50");
    const btnTime = document.getElementById("lifeline-extra-time");
    const btnSkip = document.getElementById("lifeline-skip");

    btn50.className = "lifeline-btn";
    btn50.disabled = false;
    btnTime.className = "lifeline-btn";
    btnTime.disabled = false;
    btnSkip.className = "lifeline-btn";
    btnSkip.disabled = false;
}

function loadQuestion() {
    const question = AppState.questions[AppState.currentQuestionIndex];
    AppState.questionStartTime = Date.now();

    // Reset layout UI elements
    document.getElementById("question-index-label").textContent = `Question ${AppState.currentQuestionIndex + 1} of ${AppState.questions.length}`;
    document.getElementById("question-difficulty").textContent = question.difficulty;
    document.getElementById("question-text").textContent = question.question;

    const fillProgress = ((AppState.currentQuestionIndex) / AppState.questions.length) * 100;
    document.getElementById("game-progress-fill").style.width = `${fillProgress}%`;

    // Clear and prepare containers
    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";
    document.getElementById("feedback-banner").classList.add("hide");
    document.getElementById("btn-submit-answer").classList.add("hide");
    document.getElementById("btn-next-question").classList.add("hide");

    // Load lifelines status based on question type (50:50 is single select only)
    const btn50 = document.getElementById("lifeline-50-50");
    if (question.type !== "single" || AppState.lifelines.fiftyFifty.used) {
        btn50.disabled = true;
        if (AppState.lifelines.fiftyFifty.used) btn50.classList.add("used");
    } else {
        btn50.disabled = false;
        btn50.classList.remove("used");
    }

    if (AppState.lifelines.extraTime.used) {
        document.getElementById("lifeline-extra-time").disabled = true;
        document.getElementById("lifeline-extra-time").classList.add("used");
    } else {
        document.getElementById("lifeline-extra-time").disabled = false;
        document.getElementById("lifeline-extra-time").classList.remove("used");
    }

    if (AppState.lifelines.skip.used) {
        document.getElementById("lifeline-skip").disabled = true;
        document.getElementById("lifeline-skip").classList.add("used");
    } else {
        document.getElementById("lifeline-skip").disabled = false;
        document.getElementById("lifeline-skip").classList.remove("used");
    }

    // Render Answer Controls depending on type
    if (question.type === "single") {
        renderSingleSelectOptions(question.options);
    } else if (question.type === "multi") {
        renderMultiSelectOptions(question.options);
    } else if (question.type === "fill") {
        renderFillInTheBlankOption();
    }

    // Start Question Countdown
    AppState.timerSecondsLeft = AppState.questionTimeLimit;
    updateCircularTimerSVG();
    clearInterval(AppState.timerInterval);
    
    AppState.timerInterval = setInterval(() => {
        AppState.timerSecondsLeft--;
        updateCircularTimerSVG();

        if (AppState.timerSecondsLeft <= 5 && AppState.timerSecondsLeft > 0) {
            document.querySelector(".timer-container").classList.add("warning");
            synth.playTick();
        } else {
            document.querySelector(".timer-container").classList.remove("warning");
        }

        if (AppState.timerSecondsLeft <= 0) {
            clearInterval(AppState.timerInterval);
            handleQuestionTimeout();
        }
    }, 1000);
}

function updateCircularTimerSVG() {
    const textEl = document.getElementById("timer-text");
    const barEl = document.querySelector(".timer-bar");
    
    textEl.textContent = AppState.timerSecondsLeft;
    
    // SVGs Circle radius is 34, circumference = 213.6
    const limit = AppState.lifelines.extraTime.used && AppState.timerSecondsLeft > 15 ? 25 : 15;
    const offset = 213.6 - (213.6 * AppState.timerSecondsLeft / limit);
    barEl.style.strokeDashoffset = offset;
}

// --------------------------------------------------------------------------
// QUESTION TYPE: SINGLE SELECT (Radio Card style)
// --------------------------------------------------------------------------
function renderSingleSelectOptions(options) {
    const container = document.getElementById("options-container");
    const chars = ["A", "B", "C", "D"];

    options.forEach((opt, idx) => {
        const card = document.createElement("div");
        card.className = "option-card";
        card.setAttribute("data-option", opt);
        card.innerHTML = `
            <div class="option-indicator"></div>
            <span class="option-label-char">${chars[idx] || (idx+1)}</span>
            <span class="option-text">${escapeHTML(opt)}</span>
        `;

        card.addEventListener("click", () => {
            if (AppState.userAnswers[AppState.currentQuestionIndex] !== undefined) return; // Answer locked
            selectSingleOption(card);
        });

        container.appendChild(card);
    });
}

function selectSingleOption(selectedCard) {
    synth.playClick();
    clearInterval(AppState.timerInterval);

    const cards = document.querySelectorAll(".option-card");
    cards.forEach(c => c.classList.remove("selected"));
    selectedCard.classList.add("selected");

    const answer = selectedCard.getAttribute("data-option");
    validateAnswer(answer);
}

// --------------------------------------------------------------------------
// QUESTION TYPE: MULTI SELECT (Checkboxes Card style)
// --------------------------------------------------------------------------
let selectedMultiAnswers = [];

function renderMultiSelectOptions(options) {
    const container = document.getElementById("options-container");
    const chars = ["A", "B", "C", "D"];
    selectedMultiAnswers = [];

    options.forEach((opt, idx) => {
        const card = document.createElement("div");
        card.className = "option-card multi-select";
        card.setAttribute("data-option", opt);
        card.innerHTML = `
            <div class="option-indicator"></div>
            <span class="option-label-char">${chars[idx] || (idx+1)}</span>
            <span class="option-text">${escapeHTML(opt)}</span>
        `;

        card.addEventListener("click", () => {
            if (AppState.userAnswers[AppState.currentQuestionIndex] !== undefined) return; // Locked
            toggleMultiOption(card);
        });

        container.appendChild(card);
    });

    // Reveal Submit controls
    const submitBtn = document.getElementById("btn-submit-answer");
    submitBtn.classList.remove("hide");
    submitBtn.disabled = true;
}

function toggleMultiOption(card) {
    synth.playClick();
    const opt = card.getAttribute("data-option");
    const idx = selectedMultiAnswers.indexOf(opt);

    if (idx > -1) {
        selectedMultiAnswers.splice(idx, 1);
        card.classList.remove("selected");
    } else {
        selectedMultiAnswers.push(opt);
        card.classList.add("selected");
    }

    // Enable submit if at least one checkbox is checked
    document.getElementById("btn-submit-answer").disabled = selectedMultiAnswers.length === 0;
}

// Submit button event listener
document.getElementById("btn-submit-answer").addEventListener("click", () => {
    clearInterval(AppState.timerInterval);
    document.getElementById("btn-submit-answer").classList.add("hide");
    
    const question = AppState.questions[AppState.currentQuestionIndex];
    if (question.type === "multi") {
        validateAnswer(selectedMultiAnswers);
    } else if (question.type === "fill") {
        const textVal = document.getElementById("fill-answer-input").value.trim();
        validateAnswer(textVal);
    }
});

// --------------------------------------------------------------------------
// QUESTION TYPE: FILL IN THE BLANK (Input Box style)
// --------------------------------------------------------------------------
function renderFillInTheBlankOption() {
    const container = document.getElementById("options-container");
    
    const wrap = document.createElement("div");
    wrap.className = "fill-input-wrapper";
    wrap.innerHTML = `
        <input type="text" id="fill-answer-input" class="fill-text-input" placeholder="Type your answer here..." autofocus autocomplete="off">
    `;

    const input = wrap.querySelector("input");
    input.addEventListener("input", () => {
        document.getElementById("btn-submit-answer").disabled = input.value.trim() === "";
    });

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && input.value.trim() !== "") {
            document.getElementById("btn-submit-answer").click();
        }
    });

    container.appendChild(wrap);

    // Reveal Submit Controls
    const submitBtn = document.getElementById("btn-submit-answer");
    submitBtn.classList.remove("hide");
    submitBtn.disabled = true;
}

// ==========================================================================
// VALIDATION & ANSWERS EVALUATION PIPELINE
// ==========================================================================
function validateAnswer(userResponse) {
    const question = AppState.questions[AppState.currentQuestionIndex];
    let isCorrect = false;

    // Track response and question stats
    AppState.userAnswers[AppState.currentQuestionIndex] = userResponse;
    const timeTaken = (Date.now() - AppState.questionStartTime) / 1000;
    AppState.timeTakenPerQuestion.push(Math.round(timeTaken * 10) / 10);

    const banner = document.getElementById("feedback-banner");
    const msgEl = document.getElementById("feedback-message");
    banner.classList.remove("hide");

    // Disable all option cards/inputs to prevent further interaction
    disableGameplayInteraction();

    if (question.type === "single") {
        isCorrect = (userResponse === question.answer);
        highlightSingleSelectOutcome(question.answer, userResponse);
    } else if (question.type === "multi") {
        // Compare arrays in sorting order
        const answersList = [...question.answer].sort();
        const responseList = [...userResponse].sort();
        
        isCorrect = (answersList.length === responseList.length && 
                     answersList.every((val, i) => val === responseList[i]));
        
        highlightMultiSelectOutcome(question.answer, userResponse);
    } else if (question.type === "fill") {
        // Match string case-insensitive, trimming whitespace
        isCorrect = (userResponse.toLowerCase() === question.answer.toLowerCase());
        highlightFillOutcome(question.answer, isCorrect);
    }

    if (isCorrect) {
        AppState.score++;
        banner.className = "feedback-banner correct";
        msgEl.textContent = "Spectacular! Correct Answer.";
        synth.playCorrect();
    } else {
        banner.className = "feedback-banner incorrect";
        msgEl.textContent = `Incorrect. Correct: ${Array.isArray(question.answer) ? question.answer.join(', ') : question.answer}`;
        synth.playIncorrect();
    }

    // Reveal navigation controls to proceed next
    document.getElementById("btn-next-question").classList.remove("hide");
    document.getElementById("btn-next-question").focus();
}

function handleQuestionTimeout() {
    // Treat as incorrect skip
    validateAnswer("");
}

function disableGameplayInteraction() {
    const cards = document.querySelectorAll(".option-card");
    cards.forEach(c => c.style.pointerEvents = "none");

    const input = document.getElementById("fill-answer-input");
    if (input) {
        input.disabled = true;
        input.style.pointerEvents = "none";
    }

    // Disable lifeline deck for locked questions
    document.getElementById("lifeline-50-50").disabled = true;
    document.getElementById("lifeline-extra-time").disabled = true;
    document.getElementById("lifeline-skip").disabled = true;
}

function highlightSingleSelectOutcome(correctAnswer, userChoice) {
    const cards = document.querySelectorAll(".option-card");
    cards.forEach(card => {
        const optionVal = card.getAttribute("data-option");
        if (optionVal === correctAnswer) {
            card.classList.add("correct");
        } else if (optionVal === userChoice && userChoice !== correctAnswer) {
            card.classList.add("incorrect");
        }
    });
}

function highlightMultiSelectOutcome(correctAnswers, userChoices) {
    const cards = document.querySelectorAll(".option-card");
    cards.forEach(card => {
        const optionVal = card.getAttribute("data-option");
        const isCorrect = correctAnswers.includes(optionVal);
        const isChosen = userChoices.includes(optionVal);

        if (isCorrect) {
            card.classList.add("correct");
        } else if (isChosen && !isCorrect) {
            card.classList.add("incorrect");
        }
    });
}

function highlightFillOutcome(correctAnswer, isCorrect) {
    const input = document.getElementById("fill-answer-input");
    if (input) {
        if (isCorrect) {
            input.classList.add("correct");
        } else {
            input.classList.add("incorrect");
        }
    }
}

// Next Question navigation controller
document.getElementById("btn-next-question").addEventListener("click", () => {
    AppState.currentQuestionIndex++;
    if (AppState.currentQuestionIndex < AppState.questions.length) {
        loadQuestion();
    } else {
        endQuizAndShowResults();
    }
});

// ==========================================================================
// GAMEPLAY ASSIST LIFELINES ACTIONS
// ==========================================================================
document.getElementById("lifeline-50-50").addEventListener("click", () => {
    if (AppState.lifelines.fiftyFifty.used || AppState.questions[AppState.currentQuestionIndex].type !== "single") return;
    
    synth.playClick();
    AppState.lifelines.fiftyFifty.used = true;
    
    const btn = document.getElementById("lifeline-50-50");
    btn.disabled = true;
    btn.classList.add("used");

    // Hide exactly two incorrect option cards
    const question = AppState.questions[AppState.currentQuestionIndex];
    const cards = document.querySelectorAll(".option-card");
    let hiddenCount = 0;

    cards.forEach(card => {
        const val = card.getAttribute("data-option");
        if (val !== question.answer && hiddenCount < 2) {
            card.style.opacity = "0.15";
            card.style.pointerEvents = "none";
            hiddenCount++;
        }
    });
});

document.getElementById("lifeline-extra-time").addEventListener("click", () => {
    if (AppState.lifelines.extraTime.used) return;

    synth.playClick();
    AppState.lifelines.extraTime.used = true;

    const btn = document.getElementById("lifeline-extra-time");
    btn.disabled = true;
    btn.classList.add("used");

    // Add +10 seconds to gameplay clock
    AppState.timerSecondsLeft += 10;
    updateCircularTimerSVG();
    
    // Pulse animation indicating addition success
    const container = document.querySelector(".timer-container");
    container.classList.add("warning");
    setTimeout(() => {
        container.classList.remove("warning");
    }, 500);
});

document.getElementById("lifeline-skip").addEventListener("click", () => {
    if (AppState.lifelines.skip.used) return;

    synth.playClick();
    AppState.lifelines.skip.used = true;

    const btn = document.getElementById("lifeline-skip");
    btn.disabled = true;
    btn.classList.add("used");
    
    clearInterval(AppState.timerInterval);

    // Treat skipped question as neutral/omitted
    AppState.userAnswers[AppState.currentQuestionIndex] = "[Omitted / Skipped]";
    AppState.timeTakenPerQuestion.push(0);

    const banner = document.getElementById("feedback-banner");
    const msgEl = document.getElementById("feedback-message");
    banner.classList.remove("hide");
    banner.className = "feedback-banner correct";
    banner.style.borderColor = "var(--border-color)";
    banner.style.background = "var(--bg-card)";
    banner.style.color = "var(--text-secondary)";
    msgEl.textContent = "Question Skipped! Review the correct answer below.";

    disableGameplayInteraction();
    
    const question = AppState.questions[AppState.currentQuestionIndex];
    highlightSingleSelectOutcome(question.answer, "");

    document.getElementById("btn-next-question").classList.remove("hide");
    document.getElementById("btn-next-question").focus();
});

// ==========================================================================
// VIEW 3: RESULTS PANEL & REVIEW ACCORDION
// ==========================================================================
function endQuizAndShowResults() {
    clearInterval(AppState.timerInterval);
    
    const pct = Math.round((AppState.score / AppState.questions.length) * 100);
    
    // Save record to local highscores
    saveQuizRunRecord(pct);

    // Animated Circle Ring Score loading
    document.getElementById("score-percent-text").textContent = `${pct}%`;
    document.getElementById("score-fraction-text").textContent = `${AppState.score} / ${AppState.questions.length}`;

    const fillRing = document.getElementById("score-ring-fill");
    // Circumference = 314.15 (r=50)
    const offset = 314.15 - (314.15 * pct / 100);
    setTimeout(() => {
        fillRing.style.strokeDashoffset = offset;
    }, 150);

    // Dynamic congratulatory headers & rankings
    const head = document.getElementById("results-headline");
    const sub = document.getElementById("results-subheading");
    const badge = document.getElementById("results-badge");

    if (pct === 100) {
        head.textContent = "Perfect Mastery!";
        sub.textContent = "You answered every single question flawlessly. Exceptional intellect verified.";
        badge.textContent = "GRANDMASTER";
        badge.style.background = "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)"; // Gold gradient
        triggerConfettiCascade();
        synth.playFanfare();
    } else if (pct >= 80) {
        head.textContent = "Outstanding Performance!";
        sub.textContent = "Superb depth of subject matter accuracy. You rank highly on theoretical execution.";
        badge.textContent = "SCHOLAR";
        badge.style.background = "var(--gradient-accent)";
        triggerConfettiCascade();
        synth.playFanfare();
    } else if (pct >= 50) {
        head.textContent = "Creditable Success!";
        sub.textContent = "A respectable score showing stable knowledge base. Room exists to reach flawless execution.";
        badge.textContent = "ACHIEVER";
        badge.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
    } else {
        head.textContent = "Keep Practicing!";
        sub.textContent = "Theoretical consistency is built step by step. Review the details below and try again!";
        badge.textContent = "NOVICE";
        badge.style.background = "linear-gradient(135deg, #64748b 0%, #475569 100%)";
    }

    // Stats breakdown computes
    const totalDurationMs = Date.now() - AppState.quizStartTime;
    const formattedDuration = formatTime(totalDurationMs);
    document.getElementById("stats-time").textContent = formattedDuration;

    const totalSecs = AppState.timeTakenPerQuestion.reduce((a,b)=> a+b, 0);
    const avgSecs = AppState.questions.length ? (totalSecs / AppState.questions.length).toFixed(1) : 0;
    document.getElementById("stats-speed").textContent = `${avgSecs}s / q`;

    document.getElementById("stats-correct").textContent = AppState.score;
    document.getElementById("stats-accuracy").textContent = `${pct}%`;

    // Render detailed Review Accordion items
    renderReviewAccordion();

    switchView("view-results");
}

function formatTime(ms) {
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function saveQuizRunRecord(percentage) {
    const record = {
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: '2-digit' }),
        category: AppState.currentQuiz.title,
        score: `${AppState.score} / ${AppState.questions.length}`,
        percentage: `${percentage}%`,
        accuracy: percentage,
        speed: document.getElementById("stats-speed").textContent || "0s",
        time: formatTime(Date.now() - AppState.quizStartTime)
    };

    const grade = percentage === 100 ? "GRANDMASTER" : percentage >= 80 ? "SCHOLAR" : percentage >= 50 ? "ACHIEVER" : "NOVICE";
    record.grade = grade;

    const logs = JSON.parse(localStorage.getItem("q_minimal_scores_history")) || [];
    logs.unshift(record); // newest logs on top
    localStorage.setItem("q_minimal_scores_history", JSON.stringify(logs));
}

// Replay action
document.getElementById("btn-results-replay").addEventListener("click", () => {
    startQuiz(AppState.currentQuiz, difficultySelect.value);
});

document.getElementById("btn-results-home").addEventListener("click", () => {
    switchView("view-landing");
});

// Accordions render logic
function renderReviewAccordion() {
    const container = document.getElementById("reviews-container");
    container.innerHTML = "";

    AppState.questions.forEach((q, idx) => {
        const userResp = AppState.userAnswers[idx];
        let isCorrect = false;

        if (q.type === "single") {
            isCorrect = (userResp === q.answer);
        } else if (q.type === "multi") {
            const listA = Array.isArray(q.answer) ? [...q.answer].sort() : [];
            const listU = Array.isArray(userResp) ? [...userResp].sort() : [];
            isCorrect = (listA.length === listU.length && listA.every((v,i) => v === listU[i]));
        } else if (q.type === "fill") {
            isCorrect = (typeof userResp === 'string' && userResp.toLowerCase() === q.answer.toLowerCase());
        }

        const reviewItem = document.createElement("div");
        reviewItem.className = "review-item";

        reviewItem.innerHTML = `
            <div class="review-header" onclick="toggleAccordionItem(this)">
                <span class="review-header-title">${idx + 1}. ${escapeHTML(q.question)}</span>
                <div style="display:flex; align-items:center; gap:0.75rem;">
                    <span class="review-header-badge ${isCorrect ? 'correct' : 'incorrect'}">
                        ${isCorrect ? 'Correct' : userResp === '[Omitted / Skipped]' ? 'Skipped' : 'Incorrect'}
                    </span>
                    <svg class="review-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </div>
            </div>
            <div class="review-content">
                <div class="review-content-inner">
                    <div class="review-answers-grid">
                        ${renderReviewAnswersMarkup(q, userResp)}
                    </div>
                    <div class="review-explanation">
                        ${q.explanation || "No explanation provided for this question."}
                    </div>
                </div>
            </div>
        `;

        container.appendChild(reviewItem);
    });
}

function toggleAccordionItem(headerElement) {
    synth.playClick();
    const item = headerElement.parentElement;
    const content = item.querySelector(".review-content");

    if (item.classList.contains("open")) {
        item.classList.remove("open");
        content.style.maxHeight = "0px";
    } else {
        // Closes all other review items
        const allItems = document.querySelectorAll(".review-item");
        allItems.forEach(i => {
            i.classList.remove("open");
            i.querySelector(".review-content").style.maxHeight = "0px";
        });

        item.classList.add("open");
        content.style.maxHeight = `${content.scrollHeight}px`;
    }
}

// Generates beautiful answer tags for accordion reviews
function renderReviewAnswersMarkup(question, userResponse) {
    if (question.type === "single" || question.type === "multi") {
        return question.options.map(opt => {
            const isCorrect = Array.isArray(question.answer) ? question.answer.includes(opt) : opt === question.answer;
            const isUserSelection = Array.isArray(userResponse) ? userResponse.includes(opt) : opt === userResponse;

            let rowClass = "neutral";
            let tagHTML = "";

            if (isCorrect) {
                rowClass = "correct";
                tagHTML = '<span class="review-marker correct">Correct</span>';
            } else if (isUserSelection && !isCorrect) {
                rowClass = "user-wrong";
                tagHTML = '<span class="review-marker wrong">Your Choice</span>';
            }

            return `
                <div class="review-answer-row ${rowClass}">
                    <span class="option-indicator" style="background:${rowClass === 'correct' ? 'hsl(var(--color-success-hex))' : rowClass === 'user-wrong' ? 'hsl(var(--color-danger-hex))' : 'transparent'}; border-color:${rowClass === 'neutral' ? 'var(--text-muted)' : 'transparent'}; border-radius:${question.type === 'single' ? '50%' : '4px'}">
                        ${isCorrect || (isUserSelection && !isCorrect) ? '<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="#fff" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
                    </span>
                    <span style="flex-grow:1;">${escapeHTML(opt)}</span>
                    ${tagHTML}
                </div>
            `;
        }).join("");
    } else if (question.type === "fill") {
        const isCorrect = (userResponse.toLowerCase() === question.answer.toLowerCase());
        return `
            <div class="review-answer-row correct">
                <span class="review-marker correct">Correct Answer</span>
                <span style="font-weight:700;">${escapeHTML(question.answer)}</span>
            </div>
            ${!isCorrect ? `
                <div class="review-answer-row user-wrong">
                    <span class="review-marker wrong">Your Input</span>
                    <span style="font-weight:700;">${escapeHTML(userResponse || '[No input]')}</span>
                </div>
            ` : ''}
        `;
    }
}

// Confetti Particle Physics Cascade generator
function triggerConfettiCascade() {
    const container = document.getElementById("confetti-container");
    container.innerHTML = "";

    const colors = [
        "hsl(245, 80%, 65%)",
        "hsl(185, 95%, 48%)",
        "hsl(142, 70%, 45%)",
        "hsl(350, 80%, 55%)",
        "hsl(45, 95%, 50%)"
    ];

    for (let i = 0; i < 75; i++) {
        const p = document.createElement("div");
        p.className = "confetti-particle";
        
        // Random dimensions and trajectory values
        const sizeWidth = Math.floor(Math.random() * 8) + 6;
        const sizeHeight = Math.floor(Math.random() * 8) + 6;
        p.style.width = `${sizeWidth}px`;
        p.style.height = `${sizeHeight}px`;
        
        p.style.left = `${Math.random() * 100}vw`;
        p.style.top = `-${Math.random() * 20}px`;
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Custom animation values
        const delay = Math.random() * 2;
        const duration = Math.random() * 2 + 2;
        p.style.animationDelay = `${delay}s`;
        p.style.animationDuration = `${duration}s`;
        
        container.appendChild(p);
    }
}

// ==========================================================================
// VIEW 4: CUSTOM QUIZ CREATOR FORM CONTROLLER
// ==========================================================================
const creatorTypeSelect = document.getElementById("creator-question-type");
creatorTypeSelect.addEventListener("change", () => {
    synth.playClick();
    renderCreatorAnswerFields();
});

function initCreatorForm() {
    document.getElementById("creator-quiz-title").value = "";
    document.getElementById("creator-quiz-desc").value = "";
    AppState.creatorQuizQuestions = [];
    
    resetCreatorQuestionEditor();
    renderCreatorQuestionsQueue();
}

function resetCreatorQuestionEditor() {
    document.getElementById("creator-question-text").value = "";
    creatorTypeSelect.value = "single";
    document.getElementById("creator-question-diff").value = "medium";
    
    renderCreatorAnswerFields();
}

function renderCreatorAnswerFields() {
    const wrap = document.getElementById("creator-answers-wrapper");
    wrap.innerHTML = "";

    const type = creatorTypeSelect.value;

    if (type === "single" || type === "multi") {
        wrap.innerHTML = `
            <label style="font-size:0.75rem; font-weight:700; color:var(--text-secondary); text-transform:uppercase; letter-spacing:0.05em; display:block; margin-bottom:0.25rem;">
                Options & Correct Selection
            </label>
            <div class="creator-option-row">
                <input type="${type === 'single' ? 'radio' : 'checkbox'}" name="creator-answer-mark" class="checkbox-custom ${type === 'single' ? 'radio-custom' : ''}" checked value="0">
                <input type="text" class="creator-option-input form-group" placeholder="Option A" style="margin-bottom:0;" required>
            </div>
            <div class="creator-option-row">
                <input type="${type === 'single' ? 'radio' : 'checkbox'}" name="creator-answer-mark" class="checkbox-custom ${type === 'single' ? 'radio-custom' : ''}" value="1">
                <input type="text" class="creator-option-input form-group" placeholder="Option B" style="margin-bottom:0;" required>
            </div>
            <div class="creator-option-row">
                <input type="${type === 'single' ? 'radio' : 'checkbox'}" name="creator-answer-mark" class="checkbox-custom ${type === 'single' ? 'radio-custom' : ''}" value="2">
                <input type="text" class="creator-option-input form-group" placeholder="Option C" style="margin-bottom:0;">
            </div>
            <div class="creator-option-row">
                <input type="${type === 'single' ? 'radio' : 'checkbox'}" name="creator-answer-mark" class="checkbox-custom ${type === 'single' ? 'radio-custom' : ''}" value="3">
                <input type="text" class="creator-option-input form-group" placeholder="Option D" style="margin-bottom:0;">
            </div>
        `;
    } else if (type === "fill") {
        wrap.innerHTML = `
            <div class="form-group" style="margin-bottom:0;">
                <label for="creator-fill-correct">Correct Text Answer</label>
                <input type="text" id="creator-fill-correct" placeholder="e.g. Hypertext Markup Language" required>
            </div>
        `;
    }
}

// Add question to active list
document.getElementById("btn-add-question").addEventListener("click", () => {
    const qText = document.getElementById("creator-question-text").value.trim();
    const qType = creatorTypeSelect.value;
    const qDiff = document.getElementById("creator-question-diff").value;

    if (qText === "") {
        alert("Please enter question description text.");
        return;
    }

    let finalAnswer = null;
    let finalOptions = [];
    let explanationText = "";

    if (qType === "single" || qType === "multi") {
        const optionInputs = document.querySelectorAll(".creator-option-input");
        const markedChecks = document.querySelectorAll("input[name='creator-answer-mark']");
        
        optionInputs.forEach((inp) => {
            const val = inp.value.trim();
            if (val !== "") {
                finalOptions.push(val);
            }
        });

        if (finalOptions.length < 2) {
            alert("Please input at least 2 options for choice questions.");
            return;
        }

        // Validate that correct answer is chosen
        let markedIndices = [];
        markedChecks.forEach((c) => {
            if (c.checked) markedIndices.push(parseInt(c.value));
        });

        // Filter indices that correspond to active options
        markedIndices = markedIndices.filter(i => i < finalOptions.length);

        if (markedIndices.length === 0) {
            alert("Please choose/toggle at least one option as the correct answer.");
            return;
        }

        if (qType === "single") {
            finalAnswer = finalOptions[markedIndices[0]];
            explanationText = `The correct answer is <strong>${escapeHTML(finalAnswer)}</strong>.`;
        } else {
            finalAnswer = markedIndices.map(idx => finalOptions[idx]);
            explanationText = `The correct answers are <strong>${escapeHTML(finalAnswer.join(', '))}</strong>.`;
        }
    } else if (qType === "fill") {
        const fillText = document.getElementById("creator-fill-correct").value.trim();
        if (fillText === "") {
            alert("Please input the correct fill string value.");
            return;
        }
        finalAnswer = fillText;
        explanationText = `The correct text input response is <strong>${escapeHTML(finalAnswer)}</strong>.`;
    }

    // Push structured question
    const newQuestion = {
        id: `custom-q-${Date.now()}`,
        type: qType,
        difficulty: qDiff,
        question: qText,
        options: finalOptions,
        answer: finalAnswer,
        explanation: explanationText
    };

    AppState.creatorQuizQuestions.push(newQuestion);
    synth.playCorrect();

    resetCreatorQuestionEditor();
    renderCreatorQuestionsQueue();
});

function renderCreatorQuestionsQueue() {
    const queue = document.getElementById("creator-queue-container");
    queue.innerHTML = "";

    const counter = document.getElementById("creator-question-counter");
    counter.textContent = `${AppState.creatorQuizQuestions.length} Questions Added`;

    AppState.creatorQuizQuestions.forEach((q, idx) => {
        const card = document.createElement("div");
        card.className = "queue-card";
        card.innerHTML = `
            <div class="queue-card-header">
                <span class="queue-card-index">Question ${idx + 1}</span>
                <button class="creator-btn-delete" title="Delete question" onclick="deleteCreatorQuestion(${idx})">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
            <p class="queue-card-text">${escapeHTML(q.question)}</p>
            <div class="queue-meta-row">
                <span class="queue-type-pill">${q.type}</span>
                <span style="text-transform:uppercase;">${q.difficulty}</span>
            </div>
        `;
        queue.appendChild(card);
    });

    if (AppState.creatorQuizQuestions.length === 0) {
        queue.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="empty-icon">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
                <p>No questions added to this quiz bundle yet. Define your questions using the editor form on the left.</p>
            </div>
        `;
    }

    // Enable Save button if we have at least 1 question
    document.getElementById("btn-save-quiz").disabled = AppState.creatorQuizQuestions.length === 0;
}

// Delete question from creator queue globally declared
window.deleteCreatorQuestion = function(index) {
    synth.playClick();
    AppState.creatorQuizQuestions.splice(index, 1);
    renderCreatorQuestionsQueue();
};

// Save Full Quiz Bundle Action
document.getElementById("btn-save-quiz").addEventListener("click", () => {
    let title = document.getElementById("creator-quiz-title").value.trim();
    let desc = document.getElementById("creator-quiz-desc").value.trim();

    if (title === "") title = `Custom Quiz Bundle #${Math.floor(Math.random()*900)+100}`;
    if (desc === "") desc = `A custom-forged challenge consisting of ${AppState.creatorQuizQuestions.length} unique questions.`;

    const newQuiz = {
        id: `custom-quiz-${Date.now()}`,
        title: title,
        desc: desc,
        category: "Custom Quizzes",
        icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`,
        questions: AppState.creatorQuizQuestions
    };

    AppState.saveCustomQuiz(newQuiz);
    synth.playFanfare();
    
    alert("Success! Your custom quiz bundle has been forged and saved successfully. You can now play it on the landing page.");
    switchView("view-landing");
});

// ==========================================================================
// VIEW 5: LEADERBOARDS & HISTORY PANEL CONTROLLER
// ==========================================================================
function renderHighScores() {
    const tableBody = document.getElementById("highscores-table-body");
    const emptyState = document.getElementById("highscores-empty-state");
    tableBody.innerHTML = "";

    const logs = JSON.parse(localStorage.getItem("q_minimal_scores_history")) || [];

    if (logs.length === 0) {
        emptyState.classList.remove("hide");
        document.querySelector(".table-responsive").classList.add("hide");
    } else {
        emptyState.classList.add("hide");
        document.querySelector(".table-responsive").classList.remove("hide");

        logs.forEach(log => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${log.date}</td>
                <td><strong>${escapeHTML(log.category)}</strong></td>
                <td><span class="rank-badge" style="background:${log.accuracy === 100 ? 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' : log.accuracy >= 80 ? 'var(--gradient-accent)' : log.accuracy >= 50 ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #64748b 0%, #475569 100%)'}; padding:0.25rem 0.6rem; font-size:0.7rem;">${log.grade || "ACHIEVER"}</span></td>
                <td><strong>${log.score}</strong></td>
                <td>${log.speed || "N/A"}</td>
                <td style="color:${log.accuracy >= 80 ? 'hsl(var(--color-success-hex))' : log.accuracy >= 50 ? 'hsl(var(--color-primary-hex))' : 'inherit'}">${log.percentage}</td>
            `;
            tableBody.appendChild(tr);
        });
    }
}

// Clear highscores button click
document.getElementById("btn-clear-highscores").addEventListener("click", () => {
    if (confirm("Are you sure you want to permanently delete all score history logs? This action is irreversible.")) {
        localStorage.removeItem("q_minimal_scores_history");
        synth.playIncorrect();
        renderHighScores();
    }
});

// Default initial paint
renderLandingGrid();
document.body.addEventListener("click", () => {
    synth.init(); // Warm AudioContext safely on first page click anywhere
}, { once: true });
