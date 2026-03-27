const moodScreen = document.getElementById("moodScreen");
const yesScreen = document.getElementById("yesScreen");
const mainScreen = document.getElementById("mainScreen");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const backBtn = document.getElementById("backBtn");

const diceBtn = document.getElementById("diceBtn");
const diceBtn2 = document.getElementById("diceBtn2");

const afterFirstClick = document.getElementById("afterFirstClick");
const extraLine = document.getElementById("extraLine");
const feelingQ = document.getElementById("feelingQ");

const yesHappyBtn = document.getElementById("yesHappyBtn");
const randomMessage = document.getElementById("randomMessage");
const randomImage = document.getElementById("randomImage");

const heartBg = document.getElementById("heartBg");

let firstClickDone = false;

/* 🔊 SOUNDS */
const clickSound = new Audio("sounds/click.mp3");
const rollSound = new Audio("sounds/roll.mp3");

clickSound.volume = 0.4;
rollSound.volume = 0.6;

function playClick() {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}

function playRoll() {
  rollSound.currentTime = 0;
  rollSound.play().catch(() => {});
}

/* 💗 HEART GRID */
const cols = 10;
const rows = 14;
const spacingX = window.innerWidth / cols;
const spacingY = window.innerHeight / rows;

let heartData = [];

for (let col = 0; col < cols; col++) {
  for (let row = 0; row < rows; row++) {
    if ((row + col) % 2 === 0) {
      const heart = document.createElement("div");
      heart.className = "heart";

      heart.style.left = `${col * spacingX}px`;
      heart.style.top = `${row * spacingY}px`;

      heartBg.appendChild(heart);
      heartData.push({ element: heart, col });
    }
  }
}

/* 💗 HEART ANIMATION */
let toggle = false;

setInterval(() => {
  heartData.forEach(h => {
    if (h.col % 2 === 0) {
      h.element.style.transform = toggle
        ? "rotate(45deg) scale(1.8)"
        : "rotate(45deg) scale(1)";
    } else {
      h.element.style.transform = toggle
        ? "rotate(45deg) scale(1)"
        : "rotate(45deg) scale(1.8)";
    }
  });

  toggle = !toggle;
}, 1000);

/* 💌 DATA */
const messages = [
  "feel barrr my cutie",
  "take ur time",
  "MWAHHH",
  "u deserve everything good",
  "the world is ending dont be sadd :(",
  "mwah mwah mwah",
  "u cant be sad or ill be sad",
  "come lemme give u a kissie",
  "my cutie pie",
  "ur doing so well",
  "u tho thmart",
  "ur tho perfect",
  "u da real happiness",
  "cum ill give u hugs",
  "i love uuu",
  "UR THOOO ADORBALE",
  "UR MY FAVOURITEEE",
  "drink thum warr",
  "thleep for a bit",
  "dont stress too much okayay",
  "everyone else stupid",
  "YOU KNOW WHAT ELSE IS HARD",
  "i hard",
  "cum here mwahh",
  "i so proud of u",
  "u make everything barrr",
  "its okayayaya",
  "u my pwincess",
  "if u sad i cry",
  "i will bear u",
  "i so happy u there",
  "u da best"
];

const images = [
  "images/pic1.jpg","images/pic2.jpg","images/pic3.jpg",
  "images/pic4.jpg","images/pic5.jpg","images/pic6.jpg",
  "images/pic7.jpg","images/pic8.jpg","images/pic9.jpg",
  "images/pic10.jpg","images/pic11.jpg","images/pic12.jpg",
  "images/pic13.jpg","images/pic14.jpg","images/pic15.jpg",
  "images/pic16.jpg","images/pic17.jpg","images/pic18.jpg"
];

/* 🎨 BG */
function changeBackground() {
  const colors = ["#ffeef5", "#f3e8ff", "#fff0f5"];
  document.body.style.background =
    colors[Math.floor(Math.random() * colors.length)];
}

/* 🔁 NAV */
noBtn.onclick = () => {
  playClick();
  moodScreen.classList.add("hidden");
  mainScreen.classList.remove("hidden");
};

yesBtn.onclick = () => {
  playClick();
  moodScreen.classList.add("hidden");
  yesScreen.classList.remove("hidden");
};

backBtn.onclick = () => {
  playClick();
  yesScreen.classList.add("hidden");
  moodScreen.classList.remove("hidden");
};

/* 🎰 SLOT MACHINE */
function handleDiceClick() {
  playClick();
  playRoll();
  changeBackground();

  if (!firstClickDone) {
    firstClickDone = true;

    feelingQ.style.display = "block";
    afterFirstClick.style.display = "flex";
    extraLine.style.display = "block";

    document.getElementById("diceContainer").style.display = "none";
  }

  let spins = 18;
  let speed = 60;

  const spinInterval = setInterval(() => {
    const i = Math.floor(Math.random() * messages.length);
    const j = Math.floor(Math.random() * images.length);

    randomMessage.textContent = messages[i];
    randomImage.src = images[j];
    randomImage.classList.remove("hidden");

    spins--;

    if (spins <= 0) {
      clearInterval(spinInterval);

      const finalI = Math.floor(Math.random() * messages.length);
      const finalJ = Math.floor(Math.random() * images.length);

      setTimeout(() => {
        randomMessage.textContent = messages[finalI];
        randomImage.src = images[finalJ];
      }, 150);
    }
  }, speed);
}

diceBtn.onclick = handleDiceClick;
diceBtn2.onclick = handleDiceClick;

yesHappyBtn.onclick = () => {
  playClick();
  mainScreen.classList.add("hidden");
  yesScreen.classList.remove("hidden");
};