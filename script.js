const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

const tabs = document.querySelectorAll(".tab");
const weaponRows = document.querySelectorAll(".weapon-row[data-type]");
const weaponCards = document.querySelectorAll(".weapon-card[data-type]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    weaponRows.forEach((row) => {
      row.hidden = filter !== "all" && row.dataset.type !== filter;
    });

    weaponCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.type !== filter;
    });
  });
});

const maps = {
  mirage: {
    role: "控中优先",
    name: "Mirage",
    plan: "T 方用 VIP 烟、拱门烟、短箱烟建立中路压力；CT 方用连接和短箱交叉守信息，别在 B 小单人硬扛。",
    utility: "VIP 烟 + 窗闪",
    round: "第 4 回合长枪局",
    review: "中路首杀率",
  },
  inferno: {
    role: "香蕉道经济战",
    name: "Inferno",
    plan: "香蕉道决定 CT 回防速度。T 方先用燃烧弹清沙袋和近点，CT 方用反清闪拿一波信息后保烟回撤。",
    utility: "香蕉火 + 棺材烟",
    round: "反 eco 防前压",
    review: "香蕉道道具交换",
  },
  ancient: {
    role: "中路与红房",
    name: "Ancient",
    plan: "T 方不控中会被 CT 快速补防压缩。先争红房和中路，再决定打 A 包点还是 B 斜坡夹击。",
    utility: "红房闪 + 甜甜圈烟",
    round: "半起夹 B",
    review: "中路存活时间",
  },
  nuke: {
    role: "垂直信息",
    name: "Nuke",
    plan: "Nuke 的核心是让 CT 判断错上下层。外场烟墙配铁板压力，逼对手提前转点后再决定下管或爆 A。",
    utility: "外场烟墙",
    round: "双烟假外场",
    review: "转点误导成功率",
  },
  cache: {
    role: "新图重建默认",
    name: "Cache",
    plan: "先建立 A 主、中路、B 仓三线默认。CT 方别贪单点信息，优先用双架和反清闪稳定前 30 秒。",
    utility: "中路烟 + A 主闪",
    round: "首个全甲全弹局",
    review: "默认掉人次数",
  },
};

const mapButtons = document.querySelectorAll(".map-button");
const mapRole = document.querySelector("#map-role");
const mapName = document.querySelector("#map-name");
const mapPlan = document.querySelector("#map-plan");
const mapUtility = document.querySelector("#map-utility");
const mapRound = document.querySelector("#map-round");
const mapReview = document.querySelector("#map-review");

mapButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const data = maps[button.dataset.map];
    if (!data) return;

    mapButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    mapRole.textContent = data.role;
    mapName.textContent = data.name;
    mapPlan.textContent = data.plan;
    mapUtility.textContent = data.utility;
    mapRound.textContent = data.round;
    mapReview.textContent = data.review;
  });
});

const training = {
  aim: {
    name: "急停与定位",
    list: [
      "5 分钟：只练 A/D 急停单点，记录连续命中头线次数。",
      "10 分钟：AK 与 M4 各 5 分钟，8 发以内完成击杀。",
      "10 分钟：常用地图预瞄路线，不开枪也要走完清点顺序。",
      "5 分钟：回看一局死亡，标记是否死于准星高度或提前开枪。",
    ],
  },
  utility: {
    name: "道具执行",
    list: [
      "5 分钟：选择一张地图，只练 2 颗进攻烟和 1 颗防守烟。",
      "10 分钟：每颗烟连续成功 5 次，失败就从第一颗重新计数。",
      "10 分钟：加入闪光时机，要求队友或假想第二身位能同步出点。",
      "5 分钟：写下这套道具对应的进攻路线和退路。",
    ],
  },
  clutch: {
    name: "残局决策",
    list: [
      "5 分钟：复盘最近 3 个残局，标记自己是否暴露了位置。",
      "10 分钟：练 1v2 拆分，目标是制造两个连续 1v1。",
      "10 分钟：练假拆、假脚步、假换弹，记录对手可能被迫看的角度。",
      "5 分钟：总结一条规则，例如人数优势不单走、低弹不强换。",
    ],
  },
};

const focusButtons = document.querySelectorAll(".focus-button");
const trainingName = document.querySelector("#training-name");
const trainingList = document.querySelector("#training-list");

focusButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const data = training[button.dataset.focus];
    if (!data) return;

    focusButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    trainingName.textContent = data.name;
    trainingList.replaceChildren(
      ...data.list.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      }),
    );
  });
});

const moneyInput = document.querySelector("#money-input");
const moneyValue = document.querySelector("#money-value");
const lossSelect = document.querySelector("#loss-select");
const buyGoal = document.querySelector("#buy-goal");
const buyLabel = document.querySelector("#buy-label");
const buyTitle = document.querySelector("#buy-title");
const buyCopy = document.querySelector("#buy-copy");

function updateBuyPlan() {
  if (!moneyInput) return;
  const money = Number(moneyInput.value);
  const loss = Number(lossSelect.value);
  const goal = buyGoal.value;
  moneyValue.textContent = `$${money}`;

  let plan = {
    label: "建议：半起补强",
    title: "Galil / FAMAS + 半甲 + 两颗关键道具",
    copy: "当前经济适合打有目标的半起，不要五个人散买。围绕一条路线爆弹，争取下包或换掉 2 把长枪。",
  };

  if (money >= 5200 && goal === "full") {
    plan = {
      label: "建议：全甲长枪",
      title: "AK / M4 + 全甲 + 烟闪火钳",
      copy: "经济足够打完整执行。优先保证两颗烟和两颗闪，不要为了 AWP 牺牲全队道具完整度。",
    };
  } else if (money < 2600 && loss >= 2900) {
    plan = {
      label: "建议：保下回合",
      title: "少量手枪 + 保留经济",
      copy: "这回合目标是下回合满配。只买能制造击杀的手枪，不要散买护甲拖垮经济线。",
    };
  } else if (goal === "utility") {
    plan = {
      label: "建议：道具执行",
      title: "轻甲步枪 + 满关键道具",
      copy: "这套买法牺牲一点枪械上限，换取爆弹稳定性。指定开路位和补枪位，别临场自由发挥。",
    };
  } else if (goal === "save") {
    plan = {
      label: "建议：纪律保枪",
      title: "默认手枪 + 下回合全起",
      copy: "如果队伍没有统一战术，就保经济。CS2 的经济纪律比单回合抽奖更能提升胜率。",
    };
  }

  buyLabel.textContent = plan.label;
  buyTitle.textContent = plan.title;
  buyCopy.textContent = plan.copy;
}

[moneyInput, lossSelect, buyGoal].forEach((control) => {
  control?.addEventListener("input", updateBuyPlan);
});
updateBuyPlan();

const utilities = {
  "mirage-mid": {
    map: "Mirage 控中",
    name: "VIP 烟 + 窗闪 + 短箱烟",
    copy: "第一颗烟切断狙击视野，第二颗闪让二身位出中，短箱烟保证队友能站住中路交叉。",
    list: ["第一身位别急出，等闪爆再走。", "拿中后立刻分一人看下水道。", "不要把所有闪都交在第一波。"],
  },
  "inferno-b": {
    map: "Inferno B 点",
    name: "棺材烟 + 警家烟 + 一箱火",
    copy: "B 点执行核心是让 CT 不能舒服架交叉。烟封回防，火清近点，闪光保证开路位能出。",
    list: ["香蕉道先反清，不要裸爆。", "火灭近点后再给第二颗闪。", "下包后留一颗烟拖回防。"],
  },
  "ancient-red": {
    map: "Ancient 红房",
    name: "红房闪 + 甜甜圈烟 + B 斜坡火",
    copy: "先抢红房和中路信息，逼 CT 分人补防，再决定打 A 还是夹 B。",
    list: ["第一波只拿空间，不急着下决定。", "甜甜圈烟后要有人补枪。", "B 夹击要同步斜坡压力。"],
  },
  "nuke-yard": {
    map: "Nuke 外场",
    name: "外场烟墙 + 铁板闪 + 下管假动作",
    copy: "烟墙的价值是制造上下层不确定性。外场人别单走，铁板压力要同时给。",
    list: ["烟墙后保持脚步纪律。", "有人看红箱绕后。", "假外场后立刻判断 CT 轮转。"],
  },
  "cache-a": {
    map: "Cache A 主",
    name: "A 主闪 + 叉车烟 + 高点火",
    copy: "A 主默认先拿信息，再用烟火拆掉叉车和高点。不要五个人堵在 A 主口等道具。",
    list: ["先清近点，再清高点。", "叉车烟落地后第二身位补枪。", "留一颗闪防 CT 反清。"],
  },
};

const utilityButtons = document.querySelectorAll(".utility-button");
const utilityMap = document.querySelector("#utility-map");
const utilityName = document.querySelector("#utility-name");
const utilityCopy = document.querySelector("#utility-copy");
const utilityList = document.querySelector("#utility-list");

utilityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const data = utilities[button.dataset.util];
    if (!data) return;
    utilityButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    utilityMap.textContent = data.map;
    utilityName.textContent = data.name;
    utilityCopy.textContent = data.copy;
    utilityList.replaceChildren(
      ...data.list.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      }),
    );
  });
});

const taskInputs = document.querySelectorAll(".task-card input");
const taskProgress = document.querySelector("#task-progress");
const progressBar = document.querySelector("#progress-bar");
const taskKey = "glg-cs2-daily";

function updateTaskProgress() {
  const completed = [...taskInputs].filter((input) => input.checked).length;
  taskProgress.textContent = `${completed} / ${taskInputs.length}`;
  progressBar.style.width = `${(completed / taskInputs.length) * 100}%`;
  const state = {};
  taskInputs.forEach((input) => {
    state[input.dataset.task] = input.checked;
  });
  localStorage.setItem(taskKey, JSON.stringify(state));
}

try {
  const savedTasks = JSON.parse(localStorage.getItem(taskKey) || "{}");
  taskInputs.forEach((input) => {
    input.checked = Boolean(savedTasks[input.dataset.task]);
  });
} catch {
  localStorage.removeItem(taskKey);
}

taskInputs.forEach((input) => input.addEventListener("change", updateTaskProgress));
if (taskInputs.length) updateTaskProgress();

const favoritesKey = "glg-cs2-favorites";
const saveButtons = document.querySelectorAll(".save-button");
const favoritesPanel = document.querySelector("#favorites-panel");
let favorites = [];

try {
  favorites = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
} catch {
  favorites = [];
}

function renderFavorites() {
  if (!favoritesPanel) return;
  favoritesPanel.innerHTML = favorites.length
    ? favorites.map((item) => `<span class="favorite-pill">${item}</span>`).join("")
    : "还没有收藏。去武器图片卡点一下“收藏”。";

  saveButtons.forEach((button) => {
    const saved = favorites.includes(button.dataset.save);
    button.classList.toggle("saved", saved);
    button.textContent = saved ? "已收藏" : "收藏";
  });
}

saveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.dataset.save;
    favorites = favorites.includes(item)
      ? favorites.filter((value) => value !== item)
      : [...favorites, item];
    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    renderFavorites();
  });
});
renderFavorites();

document.querySelectorAll(".topic-card").forEach((card) => {
  card.addEventListener("click", () => {
    const target = card.dataset.mapJump;
    const button = document.querySelector(`.map-button[data-map="${target}"]`);
    button?.click();
    document.querySelector("#maps")?.scrollIntoView({ behavior: "smooth" });
  });
});
