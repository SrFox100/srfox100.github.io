/** 
 * 
 *
 * @param {number} maxCount
 * @param {number} minSize
 * @param {number} maxSize
 * @param {number} minSpeed
 * @param {number} maxSpeed
 * @param {boolean} followMouse
 * @param {number} angle
 * @param {number} offset                             
 */
function startSnow(
  maxCount = 80,
  minSize = 4,
  maxSize = 12,
  minSpeed = 1,
  maxSpeed = 3.5,
  followMouse = false,
  angle = 15,
  offset = 1.2
) {
  let container = document.getElementById('snow');
  if (!container) {
    container = document.createElement('div');
    container.id = 'snow';
    document.body.appendChild(container);
  }

  const random = (min, max) => Math.random() * (max - min) + min;

  const clampedAngle = Math.max(-75, Math.min(75, angle));
  const angleRad = (clampedAngle * Math.PI) / 180;

  let targetWind = 0;
  let currentWind = 0;

  if (followMouse) {
    window.addEventListener('mousemove', (e) => {
      const width = Math.max(1, window.innerWidth);
      targetWind = (e.clientX / width) * 2 - 1;
    });
  }

  const flakes = [];

  function createFlake() {
    const size = random(minSize, maxSize);
    const speed = random(minSpeed, maxSpeed);

    const el = document.createElement('div');
    el.className = 'snowflake';
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.opacity = random(0.4, 1).toFixed(2);

    container.appendChild(el);

    return {
      el,
      size,
      speed,
      x: random(0, window.innerWidth),
      y: -size
    };
  }

  const spawnInterval = setInterval(() => {
    if (flakes.length >= maxCount) {
      clearInterval(spawnInterval);
      return;
    }
    flakes.push(createFlake());
  }, 80);

  let lastTime = performance.now();

  function animate(now) {
    const dt = Math.min((now - lastTime) / 16.667, 3);
    lastTime = now;

    const width = window.innerWidth;
    const height = window.innerHeight;

    if (followMouse) {
      currentWind += (targetWind - currentWind) * Math.min(1, 0.05 * dt);
    }

    for (const flake of flakes) {
      if (followMouse) {
        flake.y += flake.speed * dt;
        flake.x += currentWind * flake.speed * offset * dt;
      } else {
        flake.x += Math.sin(angleRad) * flake.speed * dt;
        flake.y += Math.cos(angleRad) * flake.speed * dt;
      }

      if (flake.y > height + flake.size) {
        flake.y = -flake.size;
        flake.x = random(0, width);
      }

      if (flake.x > width + flake.size) {
        flake.x = -flake.size;
      } else if (flake.x < -flake.size) {
        flake.x = width + flake.size;
      }

      flake.el.style.transform = `translate3d(${flake.x}px, ${flake.y}px, 0)`;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

if (backgroundMonth == 'Winter') {
  startSnow(100, 2, 8, 2, 8, true, 45, 1.5);
}

// startSnow(100, 4, 14, 1, 4, true, 0);