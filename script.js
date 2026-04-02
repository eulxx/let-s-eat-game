const playArea = document.getElementById('play-area');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');

let score = 0;
let timeLeft = 30;
let gameInterval;
let timerInterval;

const foods = ['🍎', '🍕', '🍔', '🍣', '🍦', '🍰', '🍗', '🍩'];
const traps = ['💩', '🪲', '🐛'];

function getRandomPosition() {
    const x = Math.floor(Math.random() * (playArea.clientWidth - 50));
    const y = Math.floor(Math.random() * (playArea.clientHeight - 50));
    return { x, y };
}

function createTarget() {
    const target = document.createElement('div');
    target.className = 'target';
    
    // 80% 확률로 음식, 20% 확률로 똥/벌레 등장
    const isTrap = Math.random() < 0.2;
    const emojiArray = isTrap ? traps : foods;
    const randomEmoji = emojiArray[Math.floor(Math.random() * emojiArray.length)];
    
    target.innerText = randomEmoji;
    
    const { x, y } = getRandomPosition();
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;

    // 클릭 이벤트
    target.onclick = () => {
        if (isTrap) {
            score -= 10;
            target.style.filter = 'grayscale(1)'; // 감점 시각 효과
        } else {
            score += 1;
        }
        scoreDisplay.innerText = score;
        target.remove(); // 클릭하면 사라짐
        createTarget(); // 새 타겟 생성
    };

    playArea.appendChild(target);

    // 1.5초 뒤에 자동으로 사라지고 새로 생성 (안 누르면 교체됨)
    setTimeout(() => {
        if (target.parentNode) {
            target.remove();
            if (timeLeft > 0) createTarget();
        }
    }, 1500);
}

function startGame() {
    // 초기화
    score = 0;
    timeLeft = 30;
    scoreDisplay.innerText = score;
    timeDisplay.innerText = timeLeft;
    playArea.innerHTML = '';
    startBtn.disabled = true;

    // 타겟 생성 시작
    createTarget();
    createTarget(); // 동시에 두 개 정도 떠 있게 설정

    // 타이머 시작
    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    clearInterval(timerInterval);
    playArea.innerHTML = '<h2>게임 종료!</h2>';
    startBtn.disabled = false;
    alert(`최종 점수: ${score}점`);
}

startBtn.addEventListener('click', startGame);