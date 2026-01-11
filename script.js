// Step 1: Show the letter
document.getElementById("openLetter").addEventListener("click", function() {
  document.getElementById("letter").classList.remove("hidden");
  document.getElementById("openLetter").style.display = "none"; // hide first button
  document.getElementById("giftButton").classList.remove("hidden"); // show arrow button
});

// Step 2: Arrow button → hide letter, stop hearts, start kiss bombing
document.getElementById("giftButton").addEventListener("click", function() {
  document.getElementById("letter").style.display = "none"; // hide the letter completely
  stopHearts();        // stop floating hearts
  startKissBombing();  // start kiss bombing
});

// 🌹 Floating Hearts Animation
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];
let heartsInterval;

function Heart(x, y, size, speed) {
  this.x = x; this.y = y; this.size = size; this.speed = speed;
}
function drawHeart(heart) {
  ctx.beginPath();
  ctx.moveTo(heart.x, heart.y);
  ctx.bezierCurveTo(heart.x - heart.size, heart.y - heart.size,
                    heart.x - heart.size, heart.y + heart.size,
                    heart.x, heart.y + heart.size);
  ctx.bezierCurveTo(heart.x + heart.size, heart.y + heart.size,
                    heart.x + heart.size, heart.y - heart.size,
                    heart.x, heart.y);
  ctx.fillStyle = "rgba(255, 0, 100, 0.7)";
  ctx.fill();
}
function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach((heart, i) => {
    heart.y -= heart.speed;
    drawHeart(heart);
    if (heart.y < -10) hearts.splice(i, 1);
  });
  requestAnimationFrame(animateHearts);
}
heartsInterval = setInterval(() => {
  let x = Math.random() * canvas.width;
  let y = canvas.height + 20;
  let size = Math.random() * 20 + 10;
  let speed = Math.random() * 2 + 1;
  hearts.push(new Heart(x, y, size, speed));
}, 300);
animateHearts();

function stopHearts() {
  clearInterval(heartsInterval); // stop generating new hearts
  hearts = [];                   // clear existing hearts
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

const kissCanvas = document.getElementById("kisses");
const kissCtx = kissCanvas.getContext("2d");
kissCanvas.width = window.innerWidth;
kissCanvas.height = window.innerHeight;

let kisses = [];

function Kiss(x, y, size, growth) {
  this.x = x;
  this.y = y;
  this.size = size;
  this.growth = growth;
}

function drawKiss(kiss) {
  kissCtx.font = `${kiss.size}px Arial`;
  kissCtx.fillStyle = "rgba(255, 0, 0, 1)";
  kissCtx.fillText("💋", kiss.x, kiss.y);
}

function animateKisses() {
  kissCtx.clearRect(0, 0, kissCanvas.width, kissCanvas.height);
  kisses.forEach((kiss, i) => {
    kiss.size += kiss.growth; // zoom toward screen
    drawKiss(kiss);
    if (kiss.size > kissCanvas.width * 2) {
      kisses.splice(i, 1); // remove when too big
    }
  });
  requestAnimationFrame(animateKisses);
}

function startKissBombing() {
  let count = 0;
  let kissInterval = setInterval(() => {
    let x = Math.random() * kissCanvas.width;
    let y = Math.random() * kissCanvas.height;
    let size = 20;
    let growth = 15;
    kisses.push(new Kiss(x, y, size, growth));
    count++;
    if (count > 50) clearInterval(kissInterval); // stop after 50 kisses
  }, 100);
}
animateKisses();