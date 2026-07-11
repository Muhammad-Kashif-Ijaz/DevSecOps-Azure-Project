const metrics = {
  uptime: document.querySelector("#uptimeValue"),
  requests: document.querySelector("#requestValue"),
  latency: document.querySelector("#latencyValue"),
  incidents: document.querySelector("#incidentValue"),
  lastSeen: document.querySelector("#lastSeen"),
  logStream: document.querySelector("#logStream"),
  trafficButton: document.querySelector("#trafficButton")
};

const logMessages = [
  ["INFO", "/index.html", "served landing page in 18ms"],
  ["INFO", "/styles.css", "asset delivered from nginx cache"],
  ["INFO", "/health", "container health probe returned 200"],
  ["WARN", "/notifications", "queue depth crossed watch threshold"],
  ["INFO", "/script.js", "frontend telemetry bundle loaded"],
  ["INFO", "/nginx_status", "prometheus exporter scrape completed"]
];

const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function buildSparkline(elementId, offset = 0) {
  const element = document.querySelector(`#${elementId}`);
  const bars = Array.from({ length: 18 }, (_, index) => {
    const bar = document.createElement("span");
    const height = 22 + ((index * 17 + offset) % 70);
    bar.style.height = `${height}px`;
    bar.style.animationDelay = `${index * 80}ms`;
    return bar;
  });
  element.replaceChildren(...bars);
}

function addLogEntry() {
  const [level, route, message] = logMessages[randomBetween(0, logMessages.length - 1)];
  const item = document.createElement("li");
  const now = new Date();
  item.innerHTML = `<span>${now.toLocaleTimeString()}</span><strong>${level}</strong><span>${route} ${message}</span>`;
  metrics.logStream.prepend(item);

  while (metrics.logStream.children.length > 7) {
    metrics.logStream.lastElementChild.remove();
  }

  metrics.lastSeen.textContent = "just now";
}

function updateMetrics() {
  const requestBase = 18_400 + randomBetween(25, 180);
  metrics.requests.textContent = `${(requestBase / 1000).toFixed(1)}k`;
  metrics.latency.textContent = `${randomBetween(118, 178)}ms`;
  metrics.uptime.textContent = `${(99.95 + Math.random() * 0.04).toFixed(2)}%`;
  metrics.incidents.textContent = Math.random() > 0.88 ? "1" : "0";
}

async function generateTraffic() {
  addLogEntry();
  updateMetrics();

  try {
    await fetch("/health", { cache: "no-store" });
  } catch {
    addLogEntry();
  }
}

function runCanvas() {
  const canvas = document.querySelector("#signalCanvas");
  const context = canvas.getContext("2d");
  const points = Array.from({ length: 38 }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.0015 + Math.random() * 0.0024,
    size: 1.5 + Math.random() * 2.8
  }));

  function resize() {
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function draw() {
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    context.clearRect(0, 0, width, height);

    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "rgba(124, 247, 177, 0.18)");
    gradient.addColorStop(1, "rgba(101, 199, 255, 0.1)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    points.forEach((point, index) => {
      point.y += point.speed;
      if (point.y > 1.08) {
        point.y = -0.08;
        point.x = Math.random();
      }

      const x = point.x * width;
      const y = point.y * height;

      context.beginPath();
      context.arc(x, y, point.size, 0, Math.PI * 2);
      context.fillStyle = index % 3 === 0 ? "#65c7ff" : "#7cf7b1";
      context.fill();

      points.slice(index + 1).forEach((next) => {
        const nextX = next.x * width;
        const nextY = next.y * height;
        const distance = Math.hypot(x - nextX, y - nextY);

        if (distance < 180) {
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(nextX, nextY);
          context.strokeStyle = `rgba(178, 255, 218, ${0.16 - distance / 1500})`;
          context.lineWidth = 1;
          context.stroke();
        }
      });
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

buildSparkline("patientSparkline", 8);
buildSparkline("careSparkline", 18);
buildSparkline("notifySparkline", 28);

for (let index = 0; index < 6; index += 1) {
  addLogEntry();
}

metrics.trafficButton.addEventListener("click", generateTraffic);
setInterval(addLogEntry, 4500);
setInterval(updateMetrics, 5200);
setInterval(() => {
  fetch("/health", { cache: "no-store" }).catch(() => {});
}, 30000);

runCanvas();

