// Adapted from IRUI under MIT. See IRUI-LICENSE.txt.
(() => {
  const canvas = document.querySelector(".meadow");
  const context = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const terrain = document.createElement("canvas");
  const ground = terrain.getContext("2d");
  const petals = ["#fffdf4", "#ffd737", "#ff9acc", "#c09aff"];
  let plants = [];
  let animation;
  let isVisible = true;

  function buildLandscape() {
    const scale = Math.max(3, Math.round(canvas.clientWidth / 400));
    const width =
      (canvas.width =
      terrain.width =
        Math.round(canvas.clientWidth / scale));
    const height =
      (canvas.height =
      terrain.height =
        Math.round(canvas.clientHeight / scale));
    let seed = 345;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    plants = [];
    const depth = Math.min(height * 0.24, 65);
    const layers = [
      "#53afc2",
      "#328f9c",
      "#4fae72",
      "#91cd40",
      "#60b636",
      "#318d40",
    ];
    layers.forEach((color, layer) => {
      for (let x = 0; x < width; x++) {
        const wave =
          Math.sin(x / 21 + layer * 2) + 0.5 * Math.sin(x / 9 + layer);
        const y = Math.floor(
          height - depth * (1 - layer * 0.145 + wave * 0.095) + random(),
        );
        ground.fillStyle = color;
        ground.fillRect(x, y, 1, height - y);
        ground.fillStyle = "#ffffff30";
        ground.fillRect(x, y, 1, 1 + Math.floor(random() * 3));
        if (layer >= 3) {
          for (let i = 0; i < 5; i++) {
            ground.fillStyle = random() < 0.5 ? "#d4ef5555" : "#166c4433";
            ground.fillRect(x, y + Math.floor(random() * 14), 3, 1);
          }
        }
      }
    });
    for (let row = 0; row < 3; row++) {
      for (let x = 0; x < width; x++) {
        const flower = random() < (row === 0 ? 0.055 : 0.085);
        plants.push({
          x,
          y: height - Math.floor((2 - row) * depth * 0.103 + random() * 3),
          length: Math.floor(random() * 5 + (flower ? 5 + row * 2 : 2)),
          stem: ["#216e3b", "#398b32", "#75bc29", "#155942"][
            Math.floor(random() * 4)
          ],
          bloom: flower && petals[Math.floor(random() * petals.length)],
          phase: random() * 1.6,
          row,
        });
      }
    }
    restart();
  }

  // Each puff is a circle in the low-resolution sky. Merge the vertical
  // spans before shading so adjacent puffs share a continuous underside.
  const clouds = [
    {
      left: 0.13,
      top: 0.31,
      puffs: [
        [-20, 0, 5],
        [-12, -3, 8],
        [-2, -6, 12],
        [10, -2, 8],
        [18, 1, 5],
      ],
    },
    {
      left: 0.91,
      top: 0.24,
      puffs: [
        [-12, 0, 4],
        [-6, -1, 6],
        [2, -4, 8],
        [10, 0, 5],
      ],
    },
    {
      left: 0.055,
      top: 0.59,
      puffs: [
        [-14, 0, 4],
        [-7, -3, 7],
        [1, -1, 6],
        [8, 0, 4],
        [13, 1, 3],
      ],
    },
    {
      left: 0.86,
      top: 0.55,
      puffs: [
        [-23, 1, 4],
        [-16, -1, 7],
        [-8, -5, 9],
        [3, -8, 13],
        [14, -3, 9],
        [23, 0, 6],
      ],
    },
  ];

  function drawClouds(width, height, time) {
    const compact = width < 285;
    clouds.forEach(({ left, top, puffs }) => {
      const scale = compact ? 0.53 : 1;
      const anchor = compact ? (left < 0.5 ? 0.012 : 0.988) : left;
      const drift = ((width * anchor + time * (compact ? 1.2 : 2.4) + 30) % (width + 60)) - width * anchor - 30;
      const x = Math.round(width * anchor + drift);
      const y = Math.round(height * top);
      for (let column = -30; column <= 30; column++) {
        let upper = Infinity;
        let lower = -Infinity;
        for (const [cx, cy, radius] of puffs) {
          const squared = radius ** 2 - (column / scale - cx) ** 2;
          if (squared < 0) continue;
          const span = Math.sqrt(squared);
          upper = Math.min(upper, Math.round((cy - span) * scale));
          lower = Math.max(lower, Math.round((cy + span) * scale));
        }
        if (upper > lower) continue;
        const depth = lower - upper + 1;
        context.fillStyle = "#bde7ff";
        context.fillRect(x + column, y + upper, 1, depth);
        context.fillStyle = "#e1f6ff";
        context.fillRect(
          x + column,
          y + upper,
          1,
          Math.max(0, depth - Math.ceil(scale * 2)),
        );
        context.fillStyle = "#fffef8";
        context.fillRect(
          x + column,
          y + upper,
          1,
          Math.max(0, depth - Math.round(scale * (5 + Math.sin(column / 4)))),
        );
      }
    });
  }
  function draw(time) {
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    context.drawImage(terrain, 0, 0);
    drawClouds(width, height, time);
    for (const plant of plants) {
      const { x, y, length, stem, bloom, phase, row } = plant;
      const wind =
        0.23 * Math.sin(time * 2.2 - x / 15 + phase) +
        0.09 * Math.sin(time * 4 + phase);
      context.fillStyle = stem;
      let tip = x;
      for (let i = 0; i <= length; i++) {
        tip = x + Math.round((wind * i * i) / length);
        context.fillRect(tip, y - i, 1, 1);
        if (i === 4 && bloom) context.fillRect(tip - 2, y - i, 3, 1);
      }
      if (bloom) {
        const radius = row === 2 ? 2 : 1;
        const top = y - length;
        context.fillStyle = bloom;
        context.fillRect(tip - radius, top, radius * 2 + 1, 1);
        context.fillRect(tip, top - radius, 1, radius * 2 + 1);
        if (radius === 2) context.fillRect(tip - 1, top - 1, 3, 3);
        context.fillStyle = "#ff9622";
        context.fillRect(tip, top, 1, 1);
      }
    }
  }
  const startedAt = performance.now();
  function restart() {
    clearInterval(animation);
    if (!isVisible || document.hidden) return;
    draw((performance.now() - startedAt) / 1000);
    if (!reducedMotion.matches) {
      animation = setInterval(() => draw((performance.now() - startedAt) / 1000), 100);
    }
  }
  new ResizeObserver(buildLandscape).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    restart();
  }).observe(canvas);
  reducedMotion.addEventListener("change", restart);
  document.addEventListener("visibilitychange", restart);
})();

