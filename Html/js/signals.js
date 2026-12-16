// 交互 04：选择距离情景与单程/往返，计算信号传播时间
const LIGHT_SPEED_KM_S = 300000;
const SCENES = {
  1977: { distanceKm: 11660000, label: "1977 年 9 月 18 日 · 地月合影" },
  1990: { distanceKm: 6000000000, label: "1990 年 2 月 14 日 · 暗淡蓝点" },
};

function formatDuration(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  let text = "";
  if (hours > 0) text += `${hours} 小时 `;
  if (hours > 0 || minutes > 0) text += `${minutes} 分 `;
  text += `${seconds} 秒`;
  return `约 ${text}`;
}

function updateDelay() {
  const form = document.getElementById("delay-form");
  const scene = SCENES[form.elements.scene.value];
  const trips = Number(form.elements.trip.value);
  if (!scene || (trips !== 1 && trips !== 2)) throw new Error("距离情景或计算方式无效");

  // 先算总秒数，最后只取整一次
  const totalSeconds = Math.round((scene.distanceKm * trips) / LIGHT_SPEED_KM_S);
  const numbers = new Intl.NumberFormat("zh-CN");

  document.getElementById("delay-result").value = formatDuration(totalSeconds);
  document.getElementById("delay-scene").textContent = `${scene.label} · ${trips === 1 ? "单程" : "往返"}`;
  document.getElementById("delay-formula").textContent =
    `${numbers.format(scene.distanceKm)} 千米 × ${trips} ÷ ${numbers.format(LIGHT_SPEED_KM_S)} 千米/秒 ≈ ${numbers.format(totalSeconds)} 秒`;

  const demo = document.getElementById("signal-demo");
  demo.classList.toggle("is-one-way", trips === 1);
  demo.classList.toggle("is-round-trip", trips === 2);
}

const delayForm = document.getElementById("delay-form");
delayForm.addEventListener("change", updateDelay);
delayForm.addEventListener("submit", (event) => event.preventDefault());
updateDelay();
