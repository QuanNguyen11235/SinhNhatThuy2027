const song = document.getElementById("song");
const musicToggle = document.getElementById("musicToggle");

function updateMusicToggle() {
  const isPlaying = !song.paused;
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-label", isPlaying ? "Tạm dừng nhạc" : "Phát nhạc");
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.title = isPlaying ? "Tạm dừng nhạc" : "Phát nhạc";
}

song.addEventListener("play", updateMusicToggle);
song.addEventListener("pause", updateMusicToggle);
musicToggle.addEventListener("click", async () => {
  if (!song.paused) {
    song.pause();
    return;
  }

  try {
    await song.play();
  } catch (error) {
    musicToggle.title = "Không phát được nhạc. Kiểm tra tệp HappyBirthday.mp3.";
    console.error("Could not play birthday music:", error);
  }
});
updateMusicToggle();

// Add an image URL to each wish's image field.
const wishes = [
  {
    text: "Năm mới 2027, đồng thời cũng là sinh nhật của Minh Thùy! Chúc em tuổi mới với những niềm vui mới, những thành công và may mắn trong năm mới! Chúc em ngày càng thăng tiến trong công việc và cuộc sống! Chúc em luôn hạnh phúc và tràn đầy năng lượng để đạt được những ước mơ của mình!",
    image: "",
  },
  { text: "Chúc Thùy ngày càng thăng tiến trong công việc và cuộc sống!", image: "image/ThuyDocSach1.jpg" },
  {
    text: "Chúc Thùy luôn hạnh phúc và tràn đầy năng lượng để đạt được những ước mơ của mình!",
    image: "image/DiChoiPhuYen_5.JPG",
  },
  { text: "Chúc Thùy luôn xinh đẹp, tự tin và rạng rỡ trong mọi khoảnh khắc!", image: "image/DiChoi_1.JPG" },
  { text: "Chúc Thùy luôn có nhiều điều thuận lợi và may mắn trong cuộc sống!", image: "image/SinhNhat.png" },
];

let idx = 0;
const wishEl = document.getElementById("wish");
const wishImageEl = document.getElementById("wishImage");

function showWish() {
  const wish = wishes[idx];
  wishEl.textContent = wish.text;
  wishImageEl.hidden = !wish.image;

  if (wish.image) {
    wishImageEl.src = wish.image;
  } else {
    wishImageEl.removeAttribute("src");
  }
}

showWish();

document.getElementById("nextWish").addEventListener("click", () => {
  idx = (idx + 1) % wishes.length;
  showWish();
});

const canvas = document.getElementById("fx");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

function spawnFirework(x, y) {
  const colors = ["#ffd166", "#ef476f", "#06d6a0", "#fff3b0", "#ff9f1c"];
  for (let i = 0; i < 36; i++) {
    const angle = (Math.PI * 2 * i) / 36;
    const speed = 1.5 + Math.random() * 4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: colors[i % colors.length],
    });
  }
}

window.addEventListener("pointerdown", (event) => {
  spawnFirework(event.clientX, event.clientY);
});
setInterval(() => {
  spawnFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.6);
}, 1100);

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((particle) => particle.alpha > 0.02);
  for (const particle of particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.04;
    particle.alpha *= 0.965;
    ctx.globalAlpha = particle.alpha;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}

loop();
