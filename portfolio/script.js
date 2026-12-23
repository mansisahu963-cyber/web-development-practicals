const root = document.documentElement;
const modeToggle = document.getElementById("modeToggle");
const swatches = document.querySelectorAll(".swatch");
const progressFill = document.getElementById("progressFill");
const topBtn = document.getElementById("topBtn");
const spyIndicator = document.getElementById("spyIndicator");

const preloader = document.getElementById("preloader");
const preloaderBar = document.getElementById("preloaderBar");
if (preloader && preloaderBar) {
  requestAnimationFrame(() => { preloaderBar.style.width = "100%"; });
  setTimeout(() => {
    preloader.classList.add("done");
    document.body.classList.add("ready");
  }, 680);
} else {
  document.body.classList.add("ready");
}

function applyMode(mode) {
  root.setAttribute("data-mode", mode);
  if (modeToggle) {
    modeToggle.textContent = mode === "dark" ? "Light" : "Dark";
  }
  localStorage.setItem("portfolio-mode", mode);
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  swatches.forEach((s) => s.classList.toggle("active", s.dataset.theme === theme));
  localStorage.setItem("portfolio-theme", theme);
}

modeToggle?.addEventListener("click", () => {
  applyMode(root.getAttribute("data-mode") === "dark" ? "light" : "dark");
});

swatches.forEach((s) => {
  s.addEventListener("click", () => applyTheme(s.dataset.theme));
});

applyMode(localStorage.getItem("portfolio-mode") || "dark");
applyTheme(localStorage.getItem("portfolio-theme") || "gold");

const heroHeading = document.getElementById("heroHeading");
if (heroHeading) {
  const nodes = Array.from(heroHeading.childNodes);
  let delay = 40;
  heroHeading.innerHTML = "";
  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          heroHeading.appendChild(document.createTextNode(part));
        } else {
          const mask = document.createElement("span");
          mask.className = "word-mask";
          const inner = document.createElement("span");
          inner.className = "word-inner";
          inner.style.setProperty("--wd", `${delay}ms`);
          inner.textContent = part;
          mask.appendChild(inner);
          heroHeading.appendChild(mask);
          delay += 55;
        }
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const mask = document.createElement("span");
      mask.className = "word-mask";
      const inner = node.cloneNode(true);
      inner.className = "word-inner";
      inner.style.setProperty("--wd", `${delay}ms`);
      mask.appendChild(inner);
      heroHeading.appendChild(mask);
      delay += 65;
    }
  });
}

function updateClockAndGreeting() {
  const now = new Date();
  const clockEl = document.getElementById("liveClock");
  if (clockEl) {
    clockEl.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  const h = now.getHours();
  const part = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const greetEl = document.getElementById("greetMsg");
  if (greetEl) {
    greetEl.textContent = `${part} — welcome to my portfolio.`;
  }
}
updateClockAndGreeting();
setInterval(updateClockAndGreeting, 1000);

window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
  if (progressFill) progressFill.style.width = `${pct}%`;
  topBtn?.classList.toggle("show", h.scrollTop > 420);
});

topBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal:not(.in)").forEach((el) => revealObserver.observe(el));

const navLinks = document.querySelectorAll(".nav a[data-nav]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.nav === id);
      });
      if (spyIndicator && entry.target.dataset.spy) {
        spyIndicator.textContent = entry.target.dataset.spy;
      }
    }
  });
}, { rootMargin: "-40% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach((sec) => sectionObserver.observe(sec));

document.querySelectorAll(".magnetic").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.18;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

const cursorRing = document.getElementById("cursorRing");
const cursorDot = document.getElementById("cursorDot");
let cx = 0, cy = 0, rx = 0, ry = 0, cursorActive = false;

window.addEventListener("mousemove", (e) => {
  cx = e.clientX;
  cy = e.clientY;
  if (!cursorActive) {
    cursorActive = true;
    if (cursorRing) cursorRing.style.opacity = "1";
    if (cursorDot) cursorDot.style.opacity = "1";
  }
  if (cursorDot) {
    cursorDot.style.left = `${cx}px`;
    cursorDot.style.top = `${cy}px`;
  }
});

window.addEventListener("mouseleave", () => {
  cursorActive = false;
  if (cursorRing) cursorRing.style.opacity = "0";
  if (cursorDot) cursorDot.style.opacity = "0";
});

(function trackCursor() {
  rx += (cx - rx) * 0.16;
  ry += (cy - ry) * 0.16;
  if (cursorRing) {
    cursorRing.style.left = `${rx}px`;
    cursorRing.style.top = `${ry}px`;
  }
  requestAnimationFrame(trackCursor);
})();

document.querySelectorAll("a, button, .portrait-wrap").forEach((el) => {
  el.addEventListener("mouseenter", () => cursorRing?.classList.add("active"));
  el.addEventListener("mouseleave", () => cursorRing?.classList.remove("active"));
});

const portraitWrap = document.getElementById("portraitWrap");
const portraitImg = document.getElementById("portraitImg");
const portraitBadge = document.getElementById("portraitBadge");
const portraitState = document.getElementById("portraitState");

function togglePortraitColor() {
  if (!portraitWrap) return;
  const isColor = portraitWrap.classList.toggle("is-color");
  portraitWrap.setAttribute("aria-pressed", String(isColor));
  if (portraitState) portraitState.textContent = isColor ? "Color" : "B&W";
  if (portraitBadge) {
    portraitBadge.textContent = isColor ? "Color — Click for B&W" : "B&W — Click for Color";
  }
}

portraitWrap?.addEventListener("click", togglePortraitColor);
portraitWrap?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    togglePortraitColor();
  }
});

portraitWrap?.addEventListener("mousemove", (e) => {
  if (!portraitImg) return;
  const r = portraitWrap.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width - 0.5) * -10;
  const y = ((e.clientY - r.top) / r.height - 0.5) * -10;
  portraitImg.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
});
portraitWrap?.addEventListener("mouseleave", () => {
  if (portraitImg) portraitImg.style.transform = "";
});

const projects = {
  intro: {
    num: "01",
    title: "Personal Introduction Page",
    stack: "HTML · CSS · JavaScript",
    desc: "A responsive personal introduction webpage built with semantic sections, custom CSS theming, and interactive DOM behavior.",
    points: [
      "Clean semantic hierarchy across About, Education, and Contact",
      "Theme switching with persisted user preference",
      "Responsive layout tailored for desktop and mobile"
    ],
    deliv: "index.html + local photo asset"
  },
  college: {
    num: "02",
    title: "RCET College Webpage",
    stack: "HTML · CSS",
    desc: "A structured institutional website showcasing campus overview, academic departments, navigation dropdowns, and gallery layout.",
    points: [
      "Multi-level navigation menu and section anchors",
      "Structured department and overview layout",
      "Pure HTML and CSS styling without heavy frameworks"
    ],
    deliv: "Multi-section static site"
  },
  calc: {
    num: "03",
    title: "Arithmetic Web Calculator",
    stack: "HTML · CSS · JavaScript",
    desc: "A clean browser calculator supporting addition, subtraction, multiplication, and division with instant validation and result output.",
    points: [
      "Two-input arithmetic logic with zero-division handling",
      "Instant DOM output updates without page reloads",
      "Organized into separate HTML, CSS, and JS files"
    ],
    deliv: "index.html · style.css · script.js"
  }
};

const workPreview = document.getElementById("workPreview");
const wpNum = document.getElementById("wpNum");
const wpStack = document.getElementById("wpStack");
const wpTitle = document.getElementById("wpTitle");
const wpDesc = document.getElementById("wpDesc");
const drawer = document.getElementById("drawer");

function openDrawer(key) {
  const p = projects[key];
  if (!p || !drawer) return;

  const numEl = document.getElementById("drawerNum");
  const titleEl = document.getElementById("drawerTitle");
  const stackEl = document.getElementById("drawerStack");
  const descEl = document.getElementById("drawerDesc");
  const delivEl = document.getElementById("drawerDeliv");
  const list = document.getElementById("drawerPoints");

  if (numEl) numEl.textContent = p.num;
  if (titleEl) titleEl.textContent = p.title;
  if (stackEl) stackEl.textContent = p.stack;
  if (descEl) descEl.textContent = p.desc;
  if (delivEl) delivEl.textContent = p.deliv;

  if (list) {
    list.innerHTML = "";
    p.points.forEach((pt, idx) => {
      const li = document.createElement("li");
      li.style.transitionDelay = `${120 + idx * 70}ms`;
      li.textContent = pt;
      list.appendChild(li);
    });
  }

  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  if (!drawer) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".work-row").forEach((row) => {
  row.addEventListener("mouseenter", () => {
    const p = projects[row.dataset.project];
    if (!p || !workPreview) return;
    if (wpNum) wpNum.textContent = p.num;
    if (wpStack) wpStack.textContent = p.stack;
    if (wpTitle) wpTitle.textContent = p.title;
    if (wpDesc) wpDesc.textContent = p.desc;
    workPreview.classList.add("show");
  });

  row.addEventListener("mousemove", (e) => {
    if (!workPreview) return;
    const x = Math.min(e.clientX, window.innerWidth - 290);
    const y = Math.min(e.clientY, window.innerHeight - 170);
    workPreview.style.left = `${x}px`;
    workPreview.style.top = `${y}px`;
  });

  row.addEventListener("mouseleave", () => {
    workPreview?.classList.remove("show");
  });

  row.addEventListener("click", (e) => {
    e.stopPropagation();
    workPreview?.classList.remove("show");
    openDrawer(row.dataset.project);
  });
});

document.getElementById("drawerClose")?.addEventListener("click", closeDrawer);
document.getElementById("drawerBackdrop")?.addEventListener("click", closeDrawer);

document.getElementById("copyEmailBtn")?.addEventListener("click", (e) => {
  navigator.clipboard?.writeText("mansi.sahu@example.com");
  const btn = e.currentTarget;
  btn.textContent = "Copied";
  setTimeout(() => { btn.textContent = "Copy Email"; }, 1800);
});

document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput")?.value.trim() || "there";
  const statusEl = document.getElementById("formStatus");
  if (statusEl) {
    statusEl.textContent = `Message received — thank you, ${name}.`;
  }
  e.target.reset();
});

let warpBoost = 0;

const commands = [
  { label: "Jump to About", hint: "Section", run: () => { location.hash = "#about"; } },
  { label: "Jump to Education", hint: "Section", run: () => { location.hash = "#education"; } },
  { label: "Jump to Capabilities", hint: "Section", run: () => { location.hash = "#skills"; } },
  { label: "Jump to Selected Work", hint: "Section", run: () => { location.hash = "#projects"; } },
  { label: "Jump to Contact", hint: "Section", run: () => { location.hash = "#contact"; } },
  { label: "Toggle Dark / Light Mode", hint: "Theme", run: () => applyMode(root.getAttribute("data-mode") === "dark" ? "light" : "dark") },
  { label: "Accent: Gold", hint: "Color", run: () => applyTheme("gold") },
  { label: "Accent: Blue", hint: "Color", run: () => applyTheme("blue") },
  { label: "Accent: Red", hint: "Color", run: () => applyTheme("red") },
  { label: "Accent: Green", hint: "Color", run: () => applyTheme("green") },
  { label: "Toggle Portrait Color / B&W", hint: "Portrait", run: togglePortraitColor },
  { label: "Trigger Starfield Warp", hint: "FX", run: () => { warpBoost = 18; } }
];

const cmdModal = document.getElementById("cmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");
let cmdMatches = commands;
let cmdIndex = 0;

function renderCmdList() {
  if (!cmdList) return;
  cmdList.innerHTML = "";
  cmdMatches.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cmd-item${i === cmdIndex ? " selected" : ""}`;
    btn.innerHTML = `${item.label}<span>${item.hint}</span>`;
    btn.addEventListener("click", () => {
      item.run();
      closeCmd();
    });
    cmdList.appendChild(btn);
  });
}

function openCmd() {
  if (!cmdModal || !cmdInput) return;
  cmdModal.classList.add("open");
  cmdModal.setAttribute("aria-hidden", "false");
  cmdInput.value = "";
  cmdMatches = commands;
  cmdIndex = 0;
  renderCmdList();
  setTimeout(() => cmdInput.focus(), 20);
}

function closeCmd() {
  if (!cmdModal) return;
  cmdModal.classList.remove("open");
  cmdModal.setAttribute("aria-hidden", "true");
}

document.getElementById("cmdBtn")?.addEventListener("click", openCmd);
document.getElementById("cmdBackdrop")?.addEventListener("click", closeCmd);

cmdInput?.addEventListener("input", () => {
  const q = cmdInput.value.trim().toLowerCase();
  cmdMatches = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  cmdIndex = 0;
  renderCmdList();
});

cmdInput?.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    cmdIndex = (cmdIndex + 1) % Math.max(1, cmdMatches.length);
    renderCmdList();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    cmdIndex = (cmdIndex - 1 + Math.max(1, cmdMatches.length)) % Math.max(1, cmdMatches.length);
    renderCmdList();
  } else if (e.key === "Enter" && cmdMatches[cmdIndex]) {
    e.preventDefault();
    cmdMatches[cmdIndex].run();
    closeCmd();
  }
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdModal?.classList.contains("open")) closeCmd();
    else openCmd();
  } else if (e.key === "Escape") {
    closeDrawer();
    closeCmd();
  }
});

document.addEventListener("click", (e) => {
  if (e.target.closest("a, button, input, textarea, .portrait-wrap, .drawer-panel, .cmd-panel")) return;
  warpBoost = 16;
});

const canvas = document.getElementById("kineticCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const STAR_COUNT = 140;
  const DEPTH = 900;
  const CONNECT_DIST = 145;
  const FOV = 420;

  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: (Math.random() - 0.5) * 1400,
    y: (Math.random() - 0.5) * 900,
    z: Math.random() * DEPTH,
    size: Math.random() * 1.4 + 0.6,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    vz: -(Math.random() * 0.55 + 0.15)
  }));

  let rotY = 0;
  let rotX = 0;

  (function draw3DStars() {
    ctx.clearRect(0, 0, w, h);

    warpBoost *= 0.94;
    if (warpBoost < 0.05) warpBoost = 0;

    const accent = getComputedStyle(root).getPropertyValue("--accent").trim() || "#d4af37";
    const targetRotY = cursorActive ? ((cx / w) - 0.5) * 0.004 : 0.0008;
    const targetRotX = cursorActive ? ((cy / h) - 0.5) * 0.004 : 0.0002;
    rotY += (targetRotY - rotY) * 0.05;
    rotX += (targetRotX - rotX) * 0.05;

    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    const projected = [];

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];

      s.x += s.vx;
      s.y += s.vy;
      s.z += s.vz - warpBoost;

      const x1 = s.x * cosY - s.z * sinY;
      const z1 = s.x * sinY + s.z * cosY;
      const y1 = s.y * cosX - z1 * sinX;
      const z2 = s.y * sinX + z1 * cosX;

      s.x = x1;
      s.y = y1;
      s.z = z2;

      if (s.z < 10 || s.z > DEPTH) {
        s.x = (Math.random() - 0.5) * 1400;
        s.y = (Math.random() - 0.5) * 900;
        s.z = DEPTH;
      }

      const scale = FOV / (FOV + s.z);
      const sx = w / 2 + s.x * scale;
      const sy = h / 2 + s.y * scale;
      const alpha = Math.max(0.08, 1 - s.z / DEPTH);

      projected.push({ sx, sy, z: s.z, alpha, scale, size: s.size });

      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha * 0.9;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(0.6, s.size * scale * (1.4 + warpBoost * 0.05)), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = accent;
    ctx.lineWidth = 0.7;

    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dist = Math.hypot(dx, dy);

        if (dist < CONNECT_DIST && Math.abs(a.z - b.z) < 220) {
          const lineAlpha = (1 - dist / CONNECT_DIST) * Math.min(a.alpha, b.alpha) * 0.45;
          ctx.globalAlpha = lineAlpha;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw3DStars);
  })();
}
