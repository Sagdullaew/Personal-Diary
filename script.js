const mainBtn = document.getElementById('main-btn');
const goalInput = document.getElementById('goal-input');
const list = document.getElementById('achievements-list');
const xpCounter = document.getElementById('xp-counter');
const levelDisplay = document.getElementById('level-display');
const resetBtn = document.getElementById('reset-btn');
const modal = document.getElementById('modal-backdrop');
const confirmReset = document.getElementById('modal-confirm');
const cancelReset = document.getElementById('modal-cancel');
const infoBtn = document.getElementById('info-btn');
const infoTooltip = document.getElementById('info-tooltip');

let xp = parseInt(localStorage.getItem('xp')) || 0;
let achievements = JSON.parse(localStorage.getItem('achievements')) || [];

function updateUI() {
    xpCounter.innerText = xp;
    
    if (xp >= 1000) levelDisplay.innerText = "MASTER";
    else if (xp >= 500) levelDisplay.innerText = "ADVANCED";
    else levelDisplay.innerText = "BEGINNER";

    if (achievements.length === 0) {
        list.innerHTML = '<p class="empty-msg">...</p>';
    } else {
        list.innerHTML = achievements.map(text => `<div class="achievement-item">✓ ${text}</div>`).join('');
    }
}

mainBtn.addEventListener('click', () => {
    const text = goalInput.value.trim();
    if (text) {
        achievements.unshift(text);
        xp += 100;
        localStorage.setItem('xp', xp);
        localStorage.setItem('achievements', JSON.stringify(achievements));
        goalInput.value = '';
        updateUI();
    }
});

resetBtn.addEventListener('click', () => modal.classList.add('active'));
cancelReset.addEventListener('click', () => modal.classList.remove('active'));
confirmReset.addEventListener('click', () => {
    localStorage.clear();
    xp = 0;
    achievements = [];
    updateUI();
    modal.classList.remove('active');
});

infoBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    infoTooltip.classList.toggle('active');
});

document.addEventListener('click', () => {
    infoTooltip.classList.remove('active');
});

updateUI();

const projectTitle = document.getElementById('project-title');

const savedTitle = localStorage.getItem('customProjectTitle');
if (savedTitle) {
    projectTitle.innerText = savedTitle;
}

projectTitle.addEventListener('blur', () => {
    localStorage.setItem('customProjectTitle', projectTitle.innerText);
});

projectTitle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        projectTitle.blur();
    }
});