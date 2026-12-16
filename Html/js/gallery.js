// 交互 03：按拍摄主题筛选六张照片，同时重绘照片网格与资料表
const PHOTOS = [
  { date: "1977-09-18", probe: "旅行者 1 号", topic: "earth", subject: "地球与月球同框", file: "images/earth-moon.jpg", width: 565, height: 790,
    alt: "弯月形的地球与更暗的月球", id: "PIA00013", url: "https://science.nasa.gov/photojournal/crescent-earth-and-moon/", credit: "NASA/JPL",
    note: "航天器第一次把地球和月球拍进同一张照片，处理时调亮了月球。", page: "pages/earth-moon.html", pageTitle: "同框的地球和月球" },
  { date: "1979-03-04", probe: "旅行者 1 号", topic: "planets", subject: "木卫一的火山羽流", file: "images/io.jpg", width: 325, height: 400,
    alt: "木卫一边缘升起的喷发羽流", id: "PIA00373", url: "https://science.nasa.gov/photojournal/io-volcanic-eruption/", credit: "NASA/JPL",
    note: "轮廓外那团喷泉状的影子，是人类第一次看到地球以外的活火山喷发。", page: "pages/jupiter.html#v1", pageTitle: "木卫一边缘的喷泉" },
  { date: "1981-08-03", probe: "旅行者 2 号", topic: "planets", subject: "土星 B 环的辐条", file: "images/saturn.jpg", width: 408, height: 539,
    alt: "土星 B 环上的暗色辐条", id: "PIA02274", url: "https://science.nasa.gov/photojournal/saturns-b-ring/", credit: "NASA/JPL",
    note: "B 环外半部有几道径向的暗纹，会随环中的颗粒一起绕土星转动。", page: "pages/saturn.html#v2", pageTitle: "从土星分开的两条航线" },
  { date: "1986-01-24", probe: "旅行者 2 号", topic: "planets", subject: "天王星的暗环", file: "images/uranus.jpg", width: 719, height: 386,
    alt: "天王星明亮云层前的细暗环", id: "PIA01985", url: "https://science.nasa.gov/photojournal/rings-of-uranus-2/", credit: "NASA/JPL",
    note: "极暗的环挡在明亮云层前面，变成一条条细黑线。", page: "pages/uranus.html#v2", pageTitle: "暗环为什么看得见" },
  { date: "1989-08-14", probe: "旅行者 2 号", topic: "planets", subject: "海王星大暗斑与亮云", file: "images/neptune.jpg", width: 1000, height: 1000,
    alt: "增强对比度的海王星，大暗斑旁有白色细云", id: "PIA02210", url: "https://science.nasa.gov/photojournal/neptune-3/", credit: "NASA/JPL",
    note: "增强对比度的彩色合成图，白色卷云盖在大暗斑的边缘上。", page: "pages/neptune.html#v2", pageTitle: "大暗斑上方的亮云" },
  { date: "1990-02-14", probe: "旅行者 1 号", topic: "earth", subject: "暗淡蓝点", file: "images/pale-blue-dot.jpg", width: 5230, height: 5175,
    alt: "散射光带中的地球亮点", id: "PIA23645", url: "https://science.nasa.gov/resource/voyager-pale-blue-dot-download/", credit: "NASA/JPL-Caltech",
    note: "约 60 亿千米外回望，地球是光带中的一个淡蓝色小点。现用版本于 2020 年重新处理。", page: "pages/pale-blue-dot.html", pageTitle: "光带里的地球" },
];

let currentTopic = "all";

function createCell(tag, content) {
  const cell = document.createElement(tag);
  if (typeof content === "string") cell.textContent = content;
  else cell.appendChild(content);
  return cell;
}

function createLink(href, text, external) {
  const link = document.createElement("a");
  link.href = href;
  link.textContent = text;
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function createImage(photo, className) {
  const img = document.createElement("img");
  img.className = className;
  img.src = photo.file;
  img.width = photo.width;
  img.height = photo.height;
  img.alt = photo.alt;
  img.loading = "lazy";
  return img;
}

function createRow(photo) {
  const row = document.createElement("tr");
  const time = document.createElement("time");
  time.dateTime = photo.date;
  time.textContent = photo.date;
  const subject = createCell("th", photo.subject);
  subject.scope = "row";
  const source = document.createElement("td");
  source.append(createLink(photo.url, photo.id, true), ` · ${photo.credit}`);

  row.append(
    createCell("td", createImage(photo, "thumb")),
    createCell("td", time),
    createCell("td", photo.probe),
    subject,
    source,
    createCell("td", createLink(photo.page, photo.pageTitle, false))
  );
  return row;
}

function createPhotoCard(photo) {
  const card = document.createElement("article");
  card.className = "card";
  const media = document.createElement("div");
  media.className = "card__media";
  media.appendChild(createImage(photo, ""));
  const badge = document.createElement("span");
  badge.className = "card__badge";
  badge.textContent = photo.id;
  const title = document.createElement("h3");
  title.textContent = photo.subject;
  const meta = document.createElement("p");
  meta.className = "muted";
  meta.textContent = `${photo.date} · ${photo.probe}`;
  const note = document.createElement("p");
  note.textContent = photo.note;
  const more = createLink(photo.page, "读解读", false);
  more.className = "link-more";
  card.append(media, badge, title, meta, note, more);
  return card;
}

function renderGallery() {
  const body = document.getElementById("gallery-body");
  const grid = document.getElementById("gallery-grid");
  body.replaceChildren();
  grid.replaceChildren();

  let count = 0;
  for (const photo of PHOTOS) {
    if (currentTopic !== "all" && photo.topic !== currentTopic) continue;
    body.appendChild(createRow(photo));
    grid.appendChild(createPhotoCard(photo));
    count++;
  }

  document.getElementById("gallery-count").replaceChildren(
    "显示 ",
    Object.assign(document.createElement("strong"), { textContent: String(count) }),
    " 张照片"
  );
  for (const button of document.querySelectorAll("[data-topic]")) {
    button.setAttribute("aria-pressed", String(button.dataset.topic === currentTopic));
  }
}

function handleTopicClick(event) {
  currentTopic = event.currentTarget.dataset.topic;
  renderGallery();
}

for (const button of document.querySelectorAll("[data-topic]")) {
  button.addEventListener("click", handleTopicClick);
}
renderGallery();
