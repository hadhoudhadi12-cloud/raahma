const CORRECT_CODE = "140608";
let currentInput = "";
const dots = document.querySelectorAll(".dot");
const bgMusic = document.getElementById("bg-music");
let musicStarted = false;

function pressKey(num) {
  if (!musicStarted) {
    bgMusic.play().catch((error) => console.log("Audio play started: ", error));
    musicStarted = true;
  }

  if (currentInput.length < 6) {
    currentInput += num;
    updateDots();

    if (currentInput.length === 6) {
      setTimeout(() => {
        if (currentInput === CORRECT_CODE) {
          document.getElementById("lock-screen").classList.add("hidden");
          document.getElementById("cake-screen").classList.remove("hidden");
        } else {
          currentInput = "";
          updateDots();
          alert("Wrong Code! Try ur birthday date ✨");
        }
      }, 250);
    }
  }
}

function clearKeys() {
  currentInput = currentInput.slice(0, -1);
  updateDots();
}

function updateDots() {
  dots.forEach((dot, index) => {
    if (index < currentInput.length) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

let blowCount = 0;

function handleCakeClick() {
  const flame1 = document.getElementById("flame-1");
  const flame8 = document.getElementById("flame-8");
  const instruction = document.getElementById("cake-instruction");

  if (blowCount === 0) {
    // First click: Blow out flame '1'
    flame1.style.display = "none";
    instruction.style.opacity = 0;

    setTimeout(() => {
      instruction.textContent = "Great job! Now blow out the other candle ! 🕯️";
      instruction.style.opacity = 1;
      blowCount = 1;
    }, 400);
  } else if (blowCount === 1) {
    // Second click: Blow out flame '8'
    flame8.style.display = "none";
    instruction.style.opacity = 0;

    setTimeout(() => {
      instruction.textContent =
        "Make a wish... Now click the cake to eat it! ✨🍰";
      instruction.style.opacity = 1;
      blowCount = 2;
    }, 400);
  } else if (blowCount === 2) {
    // Third click: Celebrate with confetti and open up the photo scene
    triggerConfettiExplosion();

    document.getElementById("cake-screen").classList.add("hidden");
    document.getElementById("final-screen").classList.remove("hidden");

    startPhotoRain();
  }
}

function triggerConfettiExplosion() {
  var duration = 6 * 1000;
  var end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#ff69b4", "#ffb6c1", "#ffffff", "#ff1493"],
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#ff69b4", "#ffb6c1", "#ffffff", "#ff1493"],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

function startPhotoRain() {
  const container = document.getElementById("photo-rain-container");
  const photos = [
    "rahma.png",
    "rahma2.png",
    "rahma3.png",
    "rahma4.png",
    "rahma5.png",
    "rahma6.png",
    "rahma7.png",
    "rahma8.png",
    "rahma9.png",
    "rahma10.png",
    "rahma0.png",
  ];

  setInterval(() => {
    const el = document.createElement("div");
    el.classList.add("falling-photo");

    const randomPic = photos[Math.floor(Math.random() * photos.length)];
    el.style.backgroundImage = `url('${randomPic}')`;
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";

    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = Math.random() * 3 + 4 + "s";
    el.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;

    container.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 7000);
  }, 600);
}
window.onload = function () {
  var audio = new Audio("birthday.mp3");

  audio.play();
};
