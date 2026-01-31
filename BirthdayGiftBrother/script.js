// 🌟 Блёстки
function startSparkles() {
  const rainbowColors = ['red','orange','yellow','green','blue','indigo','violet'];
  const rainbow = document.querySelector('.rainbow');

  function createSparkle() {
    const s = document.createElement('div');
    s.className = 'sparkle';

    const x = Math.random() * window.innerWidth;
    const rainbowIndex = Math.floor((x/window.innerWidth)*rainbowColors.length);

    s.style.background = rainbowColors[rainbowIndex];
    s.style.boxShadow = `0 0 4px ${rainbowColors[rainbowIndex]}, 0 0 8px ${rainbowColors[rainbowIndex]}`;

    const size = 1 + Math.random()*2;
    s.style.width = size + 'px';
    s.style.height = size + 'px';

    s.style.left = x + 'px';
    const rainbowTop = rainbow.getBoundingClientRect().top;
    s.style.top = (rainbowTop + 50) + 'px';

    const duration = 5 + Math.random()*5;
    s.style.animationDuration = `${duration}s, 1.5s`;

    document.body.appendChild(s);
    setTimeout(()=>s.remove(), duration*1000);
  }

  setInterval(createSparkle, 60);
}

// Запускаем блёстки сразу
startSparkles();

// 🎵 Попытка запустить фоновую музыку
window.addEventListener('load', () => {
  const audio = document.getElementById('birthday-music');
  if (audio) {
    audio.volume = 0.5;
    audio.play().catch(() => {
      console.log("Браузер может ждать клик для запуска музыки");
    });
  }
});