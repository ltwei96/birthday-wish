document.addEventListener("DOMContentLoaded", function () {
  initStarCanvas();
  initPhotoModal();
  initBlessingTyping();
  initBackgroundMusic();
});

function initStarCanvas() {
  const canvas = document.getElementById("starCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let stars = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    const total = Math.floor((width * height) / 8500);
    stars = [];

    for (let i = 0; i < total; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.4,
        speed: Math.random() * 0.35 + 0.08,
        alpha: Math.random() * 0.7 + 0.25,
        glow: Math.random() > 0.82
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      star.y += star.speed;

      if (star.y > height) {
        star.y = -5;
        star.x = Math.random() * width;
      }

      const twinkle = star.alpha + Math.sin(Date.now() * 0.002 + star.x) * 0.18;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = star.glow
        ? `rgba(244, 197, 106, ${twinkle})`
        : `rgba(255, 255, 255, ${twinkle})`;
      ctx.fill();

      if (star.glow) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 197, 106, ${twinkle * 0.12})`;
        ctx.fill();
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener("resize", resize);
}

function initPhotoModal() {
  const modal = document.getElementById("photoModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const closeBtn = document.getElementById("closePhoto");
  const cards = document.querySelectorAll(".photo-card");

  if (!modal || !modalImg || !modalTitle || !modalDesc || !closeBtn || !cards.length) return;

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      const img = card.querySelector("img");

      modalImg.src = img.src;
      modalTitle.textContent = card.dataset.title || "清风留影";
      modalDesc.textContent = card.dataset.desc || "愿这一刻成为美好的生日记忆。";

      modal.classList.add("show");
    });
  });

  closeBtn.addEventListener("click", function () {
    modal.classList.remove("show");
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
}

function initBlessingTyping() {
  const textElement = document.getElementById("typewriterText");
  const replayBtn = document.getElementById("replayBlessing");

  if (!textElement) return;

  const fullText = textElement.dataset.text || "";
  let timer = null;

  function startTyping() {
    clearInterval(timer);
    textElement.textContent = "";

    let index = 0;

    timer = setInterval(function () {
      textElement.textContent += fullText.charAt(index);
      index++;

      if (index >= fullText.length) {
        clearInterval(timer);
      }
    }, 68);

    launchConfetti(120);
  }

  startTyping();

  if (replayBtn) {
    replayBtn.addEventListener("click", startTyping);
  }
}

function launchConfetti(amount) {
  const colors = ["#f4c56a", "#ffe4a3", "#7a58ff", "#ffffff", "#3e8bff", "#ff9bcb"];

  for (let i = 0; i < amount; i++) {
    const confetti = document.createElement("span");

    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * 0.6 + "s";
    confetti.style.animationDuration = Math.random() * 1.5 + 1.5 + "s";
    confetti.style.transform = "rotate(" + Math.random() * 360 + "deg)";

    document.body.appendChild(confetti);

    setTimeout(function () {
      confetti.remove();
    }, 3500);
  }
}


function initBackgroundMusic() {
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");

  if (!music || !musicBtn) return;

  const STORAGE_KEY = "birthdayMusicState";
  let saveTimer = null;
  let isRestoring = true;

  music.volume = 0.45;
  music.loop = true;
  music.autoplay = true;

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (error) {
      return {};
    }
  }

  function saveState() {
    if (!music.duration || Number.isNaN(music.duration)) return;

    const state = {
      time: music.currentTime,
      paused: music.paused,
      updatedAt: Date.now()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function updateButton() {
    if (music.paused) {
      musicBtn.textContent = "♫ 播放音乐";
      musicBtn.classList.remove("playing");
    } else {
      musicBtn.textContent = "❚❚ 暂停音乐";
      musicBtn.classList.add("playing");
    }
  }

  function restoreTime() {
    const state = readState();

    if (typeof state.time === "number" && state.time > 0) {
      const safeTime = music.duration ? state.time % music.duration : state.time;

      try {
        music.currentTime = safeTime;
      } catch (error) {
        // Some browsers need metadata first. This is handled below.
      }
    }

    isRestoring = false;
  }

  function tryPlayMusic() {
    return music.play()
      .then(function () {
        saveState();
        updateButton();
      })
      .catch(function () {
        musicBtn.textContent = "♫ 点击播放";
      });
  }

  music.addEventListener("loadedmetadata", function () {
    restoreTime();

    const state = readState();

    // 如果上一页音乐正在播放，下一页会从原来的位置继续尝试播放
    if (state.paused === false) {
      tryPlayMusic();
    }
  });

  music.addEventListener("play", function () {
    updateButton();
    saveState();

    clearInterval(saveTimer);
    saveTimer = setInterval(saveState, 500);
  });

  music.addEventListener("pause", function () {
    updateButton();
    saveState();
    clearInterval(saveTimer);
  });

  music.addEventListener("timeupdate", function () {
    if (!isRestoring) {
      saveState();
    }
  });

  window.addEventListener("beforeunload", saveState);
  window.addEventListener("pagehide", saveState);

  // 页面打开时先尝试播放，但不会把音乐重置到 0 秒
  const state = readState();

  if (typeof state.time === "number" && state.time > 0) {
    music.addEventListener("canplay", function restoreOnCanPlay() {
      if (music.currentTime < 0.1) {
        try {
          music.currentTime = state.time % music.duration;
        } catch (error) {}
      }

      music.removeEventListener("canplay", restoreOnCanPlay);
    });
  }

  if (state.paused === false || state.paused === undefined) {
    tryPlayMusic();
  } else {
    updateButton();
  }

  // 浏览器阻止自动播放时，第一次点击只负责“继续播放”，不会重新从头开始
  document.addEventListener("click", function firstUserClick() {
    if (music.paused) {
      const latestState = readState();

      if (typeof latestState.time === "number" && latestState.time > 0 && music.duration) {
        try {
          music.currentTime = latestState.time % music.duration;
        } catch (error) {}
      }

      tryPlayMusic();
    }

    document.removeEventListener("click", firstUserClick);
  });

  document.addEventListener("touchstart", function firstUserTouch() {
    if (music.paused) {
      const latestState = readState();

      if (typeof latestState.time === "number" && latestState.time > 0 && music.duration) {
        try {
          music.currentTime = latestState.time % music.duration;
        } catch (error) {}
      }

      tryPlayMusic();
    }

    document.removeEventListener("touchstart", firstUserTouch);
  });

  musicBtn.addEventListener("click", function (event) {
    event.stopPropagation();

    if (music.paused) {
      const latestState = readState();

      if (typeof latestState.time === "number" && latestState.time > 0 && music.duration) {
        try {
          music.currentTime = latestState.time % music.duration;
        } catch (error) {}
      }

      tryPlayMusic();
    } else {
      music.pause();
    }
  });

  updateButton();
}
