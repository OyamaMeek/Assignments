// 交互 02：按探测器和行星两个条件筛选六次飞掠
const FLYBYS = [
  { month: "1979-03", label: "1979 年 3 月", probe: "v1", planet: "jupiter", planetName: "木星", clue: "木卫一边缘向外升起的喷发羽流", link: "pages/jupiter.html#v1" },
  { month: "1979-07", label: "1979 年 7 月", probe: "v2", planet: "jupiter", planetName: "木星", clue: "第二次飞掠如何继续观察卫星与行星环", link: "pages/jupiter.html#v2" },
  { month: "1980-11", label: "1980 年 11 月", probe: "v1", planet: "saturn", planetName: "土星", clue: "近距离观测土卫六与后续航向的关系", link: "pages/saturn.html#v1" },
  { month: "1981-08", label: "1981 年 8 月", probe: "v2", planet: "saturn", planetName: "土星", clue: "B 环的辐条和通往天王星的航线", link: "pages/saturn.html#v2" },
  { month: "1986-01", label: "1986 年 1 月", probe: "v2", planet: "uranus", planetName: "天王星", clue: "明亮背景前的暗环轮廓", link: "pages/uranus.html#v2" },
  { month: "1989-08", label: "1989 年 8 月", probe: "v2", planet: "neptune", planetName: "海王星", clue: "大暗斑附近的亮云与随后对海卫一的观测", link: "pages/neptune.html#v2" },
];

const PROBE_NAMES = { v1: "旅行者 1 号", v2: "旅行者 2 号" };
const filterState = { probe: "all", planet: "all" };

function createFlybyItem(flyby) {
  const item = document.createElement("li");
  item.className = "card flyby";

  const time = document.createElement("time");
  time.dateTime = flyby.month;
  time.textContent = flyby.label;

  const body = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = `${flyby.planetName} · ${PROBE_NAMES[flyby.probe]}`;
  const clue = document.createElement("p");
  clue.textContent = flyby.clue;
  body.appendChild(title);
  body.appendChild(clue);

  const link = document.createElement("a");
  link.className = "link-more";
  link.href = flyby.link;
  link.textContent = "详情";

  const badge = document.createElement("span");
  badge.className = `card__badge card__badge--${flyby.probe}`;
  badge.textContent = flyby.probe === "v1" ? "1 号" : "2 号";

  item.appendChild(time);
  item.appendChild(body);
  item.appendChild(link);
  item.appendChild(badge);
  return item;
}

function explainEmpty(probe, planet) {
  if (probe === "v1" && (planet === "uranus" || planet === "neptune")) {
    return "旅行者 1 号没有飞过这颗行星：它在土星之后向北离开了行星轨道面，只有 2 号继续飞往天王星和海王星。";
  }
  return "没有符合这两个条件的飞掠记录。";
}

function renderFlybys() {
  const list = document.getElementById("flyby-list");
  const empty = document.getElementById("flyby-empty");
  list.replaceChildren();

  let count = 0;
  for (let i = 0; i < FLYBYS.length; i++) {
    const flyby = FLYBYS[i];
    if (filterState.probe !== "all" && flyby.probe !== filterState.probe) continue;
    if (filterState.planet !== "all" && flyby.planet !== filterState.planet) continue;
    list.appendChild(createFlybyItem(flyby));
    count++;
  }

  document.getElementById("flyby-count").replaceChildren(
    "共 ",
    Object.assign(document.createElement("strong"), { textContent: String(count) }),
    " 次飞掠"
  );
  list.hidden = count === 0;
  empty.hidden = count !== 0;
  if (count === 0) {
    document.getElementById("flyby-empty-text").textContent = explainEmpty(filterState.probe, filterState.planet);
  }

  for (const button of document.querySelectorAll("[data-probe]")) {
    button.setAttribute("aria-pressed", String(button.dataset.probe === filterState.probe));
  }
  for (const button of document.querySelectorAll("[data-planet]")) {
    button.setAttribute("aria-pressed", String(button.dataset.planet === filterState.planet));
  }
}

function handleProbeClick(event) {
  filterState.probe = event.currentTarget.dataset.probe;
  renderFlybys();
}

function handlePlanetClick(event) {
  filterState.planet = event.currentTarget.dataset.planet;
  renderFlybys();
}

function clearFilters() {
  filterState.probe = "all";
  filterState.planet = "all";
  renderFlybys();
}

for (const button of document.querySelectorAll("[data-probe]")) {
  button.addEventListener("click", handleProbeClick);
}
for (const button of document.querySelectorAll("[data-planet]")) {
  button.addEventListener("click", handlePlanetClick);
}
document.getElementById("flyby-clear").addEventListener("click", clearFilters);
renderFlybys();
