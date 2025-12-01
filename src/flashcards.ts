import { decks, Flashcard } from './data.js';

// Types
type Mode = 'review' | 'quiz';

// Application State
let currentDeck: Flashcard[] = [];
let currentIndex = 0;
let currentMode: Mode = 'review';
let currentDeckId = decks[0].id;

// Stats
let knownCount = 0;
let unknownCount = 0;
let quizScore = 0;

// DOM Elements (initialized in init)
let menuView: HTMLElement;
let gameView: HTMLElement;
let deckGrid: HTMLElement;
let backToMenuBtn: HTMLButtonElement;
let menuBtnEnd: HTMLButtonElement;

let jpText: HTMLElement;
let romajiText: HTMLElement;
let frText: HTMLElement;
let answerSection: HTMLElement;
let quizOptions: HTMLElement;

let currentIndexSpan: HTMLElement;
let totalCountSpan: HTMLElement;

let cardContainer: HTMLElement;
let resultContainer: HTMLElement;
let controls: HTMLElement;

let revealBtn: HTMLButtonElement;
let voteBtns: HTMLElement;
let knownBtn: HTMLButtonElement;
let unknownBtn: HTMLButtonElement;
let restartBtn: HTMLButtonElement;

let modeReviewBtn: HTMLButtonElement;
let modeQuizBtn: HTMLButtonElement;

let knownCountSpan: HTMLElement;
let unknownCountSpan: HTMLElement;
let scorePercentSpan: HTMLElement;

// Helper
function getElement<T extends HTMLElement>(id: string): T {
    const el = document.getElementById(id);
    if (!el) {
        const msg = `CRITICAL ERROR: Element '${id}' not found!`;
        console.error(msg);
        alert(msg);
        throw new Error(msg);
    }
    return el as T;
}

function shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function updateModeUI() {
    console.log('Updating UI for mode:', currentMode);

    // Update Buttons
    if (currentMode === 'review') {
        modeReviewBtn.classList.add('active');
        modeQuizBtn.classList.remove('active');

        quizOptions.classList.add('hidden');
        // In review mode, answer is hidden initially
        answerSection.classList.add('hidden');
        controls.classList.remove('hidden');
    } else {
        modeReviewBtn.classList.remove('active');
        modeQuizBtn.classList.add('active');

        quizOptions.classList.remove('hidden');
        answerSection.classList.add('hidden');
        controls.classList.add('hidden');
    }
}

function showCard() {
    if (currentIndex >= currentDeck.length) {
        endGame();
        return;
    }

    const card = currentDeck[currentIndex];

    jpText.textContent = card.jp;
    romajiText.textContent = card.romaji || '';
    frText.textContent = card.fr;

    currentIndexSpan.textContent = (currentIndex + 1).toString();

    if (currentMode === 'review') {
        showReviewCard();
    } else {
        showQuizCard(card);
    }
}

function showReviewCard() {
    answerSection.classList.add('hidden');
    voteBtns.classList.add('hidden');
    revealBtn.classList.remove('hidden');
}

function showQuizCard(correctCard: Flashcard) {
    quizOptions.innerHTML = '';

    // Get all cards from current deck for distractors
    const otherCards = currentDeck.filter(c => c.jp !== correctCard.jp);

    // If not enough cards in current deck, try to pull from others or just use what we have
    let pool = otherCards;
    if (pool.length < 3) {
        // Fallback: use all known cards from all decks
        const allCards = decks.flatMap(d => d.cards).filter(c => c.jp !== correctCard.jp);
        pool = allCards;
    }

    const distractors = shuffle(pool).slice(0, 3);
    const options = shuffle([correctCard, ...distractors]);

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.textContent = option.fr;
        btn.className = 'quiz-btn';
        btn.onclick = () => handleQuizAnswer(btn, option.fr === correctCard.fr);
        quizOptions.appendChild(btn);
    });
}

function revealAnswer() {
    answerSection.classList.remove('hidden');
    revealBtn.classList.add('hidden');
    voteBtns.classList.remove('hidden');
}

function handleVote(known: boolean) {
    if (known) knownCount++;
    else unknownCount++;
    currentIndex++;
    showCard();
}

function handleQuizAnswer(btn: HTMLButtonElement, isCorrect: boolean) {
    const buttons = quizOptions.querySelectorAll('button');
    buttons.forEach(b => b.disabled = true);

    if (isCorrect) {
        btn.classList.add('correct');
        quizScore++;
    } else {
        btn.classList.add('wrong');
        buttons.forEach(b => {
            if (b.textContent === currentDeck[currentIndex].fr) {
                b.classList.add('correct');
            }
        });
    }

    setTimeout(() => {
        currentIndex++;
        showCard();
    }, 1000);
}

function endGame() {
    cardContainer.classList.add('hidden');
    controls.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    if (currentMode === 'review') {
        knownCountSpan.textContent = knownCount.toString();
        unknownCountSpan.textContent = unknownCount.toString();
        const total = knownCount + unknownCount;
        const percent = total === 0 ? 0 : Math.round((knownCount / total) * 100);
        scorePercentSpan.textContent = percent.toString();
    } else {
        const total = currentDeck.length;
        knownCountSpan.parentElement!.innerHTML = `Bonnes réponses : <span id="known-count">${quizScore}</span>`;
        unknownCountSpan.parentElement!.innerHTML = `Questions : <span id="unknown-count">${total}</span>`;
        const percent = total === 0 ? 0 : Math.round((quizScore / total) * 100);
        scorePercentSpan.textContent = percent.toString();
    }
}

function loadDeck(deckId: string) {
    const deck = decks.find(d => d.id === deckId);
    if (!deck) {
        console.error('Deck not found:', deckId);
        return;
    }
    currentDeckId = deckId;
    currentDeck = shuffle(deck.cards);
    console.log(`Loaded deck '${deck.name}' with ${currentDeck.length} cards.`);
}

function initGame(mode?: Mode) {
    if (mode) currentMode = mode;
    console.log('Starting game in mode:', currentMode);

    // Reload current deck (re-shuffle)
    loadDeck(currentDeckId);

    currentIndex = 0;

    if (currentMode === 'review') {
        knownCount = 0;
        unknownCount = 0;
    } else {
        quizScore = 0;
    }

    updateModeUI();

    resultContainer.classList.add('hidden');
    cardContainer.classList.remove('hidden');

    totalCountSpan.textContent = currentDeck.length.toString();
    showCard();
}

// --- Menu Logic ---

function initMenu() {
    deckGrid.innerHTML = '';
    decks.forEach(deck => {
        const card = document.createElement('div');
        card.className = 'deck-card';
        card.innerHTML = `
            <h3>${deck.name}</h3>
            <p>${deck.cards.length} cartes</p>
        `;
        card.onclick = () => startGame(deck.id);
        deckGrid.appendChild(card);
    });
}

function showMenu() {
    menuView.classList.remove('hidden');
    gameView.classList.add('hidden');
}

function startGame(deckId: string) {
    currentDeckId = deckId;
    menuView.classList.add('hidden');
    gameView.classList.remove('hidden');
    initGame();
}

function init() {
    try {
        console.log('Initializing...');

        if (!decks || decks.length === 0) {
            throw new Error('No decks loaded!');
        }
        console.log('Decks loaded:', decks.length);

        // Fetch Elements
        menuView = getElement('menu-view');
        gameView = getElement('game-view');
        deckGrid = getElement('deck-grid');
        backToMenuBtn = getElement('back-to-menu-btn');
        menuBtnEnd = getElement('menu-btn-end');

        jpText = getElement('jp-text');
        romajiText = getElement('romaji-text');
        frText = getElement('fr-text');
        answerSection = getElement('answer-section');
        quizOptions = getElement('quiz-options');
        currentIndexSpan = getElement('current-index');
        totalCountSpan = getElement('total-count');
        cardContainer = getElement('card-container');
        resultContainer = getElement('result-container');
        controls = getElement('controls');
        revealBtn = getElement('reveal-btn');
        voteBtns = getElement('vote-btns');
        knownBtn = getElement('known-btn');
        unknownBtn = getElement('unknown-btn');
        restartBtn = getElement('restart-btn');
        modeReviewBtn = getElement('mode-review');
        modeQuizBtn = getElement('mode-quiz');
        knownCountSpan = getElement('known-count');
        unknownCountSpan = getElement('unknown-count');
        scorePercentSpan = getElement('score-percent');

        // Listeners
        revealBtn.addEventListener('click', revealAnswer);
        knownBtn.addEventListener('click', () => handleVote(true));
        unknownBtn.addEventListener('click', () => handleVote(false));
        restartBtn.addEventListener('click', () => initGame());

        modeReviewBtn.addEventListener('click', () => {
            initGame('review');
        });

        modeQuizBtn.addEventListener('click', () => {
            initGame('quiz');
        });

        backToMenuBtn.addEventListener('click', showMenu);
        menuBtnEnd.addEventListener('click', showMenu);

        // Initialize Menu
        initMenu();
        showMenu();

        // Visual confirmation
        document.body.style.borderTop = "4px solid #5c6bc0";

    } catch (e) {
        console.error(e);
        alert('Error initializing app: ' + e);
    }
}

// Global error handler
window.onerror = function (msg, url, line) {
    alert(`Global Error: ${msg} at ${line}`);
};

// Run
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
