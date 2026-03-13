/* ============================================
   SWOOD Learning Platform - English App Logic
   ============================================ */

// English module content
const MODULES_EN = [
  {
    id: "swood-design",
    title: "SWOOD Design Fundamentals",
    description:
      "Complete training on SWOOD Design — from environment setup to advanced panel creation and cabinetmaking.",
    lessons: [
      {
        title: "Introduction to SWOOD Design",
        subtitle: "Overview, system requirements, and installation",
      },
      {
        title: "SWOOD Design Interface & Setup",
        subtitle: "Navigating the SWOOD environment in SolidWorks",
      },
      {
        title: "Material & Panel Libraries",
        subtitle: "Creating and managing wood materials, panels, and boards",
      },
      {
        title: "Creating Basic Cabinets",
        subtitle: "Designing your first cabinet from scratch with SWOOD tools",
      },
      {
        title: "Edge Banding & Lamination",
        subtitle: "Applying edge bands, laminate layers, and finishing options",
      },
      {
        title: "Connectors & Hardware",
        subtitle:
          "Adding hinges, drawer slides, cam locks, and custom connectors",
      },
      {
        title: "Assembly & Exploded Views",
        subtitle: "Building assemblies, generating BOMs, and exploded views",
      },
      {
        title: "Reports & Cut Lists",
        subtitle: "Generating cut lists, labels, and production-ready reports",
      },
    ],
    quiz: [
      {
        question: "What is SWOOD Design primarily used for?",
        options: [
          "3D printing",
          "Woodworking and cabinetmaking in SolidWorks",
          "Sheet metal fabrication",
          "Piping design",
        ],
        correct: 1,
      },
      {
        question: 'What does "Edge Banding" mean in SWOOD?',
        options: [
          "Painting the edge of a panel",
          "Applying a strip of material to cover the exposed edge of a board",
          "Cutting the board at an angle",
          "Sanding the wood surface",
        ],
        correct: 1,
      },
      {
        question: "Which file type does SWOOD use to manage materials?",
        options: [
          "Material Library database",
          ".stl files",
          "Excel spreadsheets",
          "PDF blueprints",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "swoodcam",
    title: "SWOODCAM Machining",
    description:
      "Learn CNC machining with SWOODCAM — toolpaths, operations, and G-code generation for woodworking.",
    lessons: [
      {
        title: "Introduction to SWOODCAM",
        subtitle: "Overview of CNC machining concepts for woodworkers",
      },
      {
        title: "Machine & Tool Setup",
        subtitle: "Configuring machines, tool tables, and post-processors",
      },
      {
        title: "Drilling Operations",
        subtitle: "Setting up through-holes, blind holes, and dowel drilling",
      },
      {
        title: "Routing & Profiling",
        subtitle: "Creating contour routes, pockets, and profile operations",
      },
      {
        title: "Grooving & Rabbeting",
        subtitle: "Machining grooves, dadoes, and rabbit joints",
      },
      {
        title: "Toolpath Simulation",
        subtitle: "Verifying machining operations visually before production",
      },
      {
        title: "G-code & Post Processing",
        subtitle: "Generating and exporting CNC programs for production",
      },
    ],
    quiz: [
      {
        question: "What is the primary output of SWOODCAM?",
        options: [
          "3D Models",
          "PDF reports",
          "G-code for CNC machines",
          "Assembly animations",
        ],
        correct: 2,
      },
      {
        question: 'What is a "post-processor" in CNC machining?',
        options: [
          "A tool that cleans the machine after use",
          "Software that converts toolpaths to machine-specific G-code",
          "A finishing sander attachment",
          "A quality inspection tool",
        ],
        correct: 1,
      },
      {
        question: "What does toolpath simulation help you do?",
        options: [
          "Design new tools",
          "Preview machining operations to detect errors before production",
          "Increase machine speed",
          "Order replacement parts",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: "connectors",
    title: "Custom Connector Creation",
    description:
      "Master the art of creating custom connectors and hardware in SWOOD for specialized woodworking joints.",
    lessons: [
      {
        title: "Understanding SWOOD Connectors",
        subtitle: "What connectors are and how they work in SWOOD",
      },
      {
        title: "Connector Parameters",
        subtitle: "Setting dimensions, offsets, and placement rules",
      },
      {
        title: "Creating a Custom Connector",
        subtitle: "Step-by-step guide to building your own connector",
      },
      {
        title: "Testing & Validation",
        subtitle: "Placing and verifying connectors in assemblies",
      },
      {
        title: "Connector Library Management",
        subtitle: "Organizing, sharing, and maintaining connector libraries",
      },
    ],
    quiz: [
      {
        question: 'What is a "connector" in SWOOD?',
        options: [
          "An internet cable",
          "A predefined hardware element that joins panels together",
          "A type of wood joint",
          "A SolidWorks plugin",
        ],
        correct: 1,
      },
      {
        question: "Why would you create a custom connector?",
        options: [
          "To use non-standard or proprietary hardware in your designs",
          "To speed up rendering",
          "To change the wood species",
          "To export files",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "tool-simulation",
    title: "SWOODCAM Tool Simulation",
    description:
      "Learn to simulate CNC tool operations, verify toolpaths, and prevent machining errors before production.",
    lessons: [
      {
        title: "Simulation Overview",
        subtitle: "Types of simulation and their purpose in CNC workflows",
      },
      {
        title: "Setting Up Simulation",
        subtitle: "Configuring simulation parameters and display options",
      },
      {
        title: "Running Tool Simulations",
        subtitle: "Executing and reviewing tool operation simulations",
      },
      {
        title: "Analyzing Results",
        subtitle:
          "Identifying collisions, over-cuts, and optimization opportunities",
      },
      {
        title: "Exporting Simulation Data",
        subtitle: "Saving simulation reports and sharing results",
      },
    ],
    quiz: [
      {
        question: "What is the main benefit of tool simulation?",
        options: [
          "Making the machine faster",
          "Catching errors and collisions before actual machining",
          "Changing tool materials",
          "Designing new CNC machines",
        ],
        correct: 1,
      },
      {
        question: "What should you look for during a simulation review?",
        options: [
          "Color accuracy",
          "Collisions, gouges, and incomplete cuts",
          "Font sizes",
          "Network connectivity",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: "swoodbox",
    title: "SWOODBox Simplified Approach",
    description:
      "Quick and efficient cabinetmaking using SWOODBox — the streamlined way to create furniture designs.",
    lessons: [
      {
        title: "Introduction to SWOODBox",
        subtitle: "What SWOODBox offers and when to use it",
      },
      {
        title: "SWOODBox Interface",
        subtitle: "Navigating the SWOODBox panel and configuration options",
      },
      {
        title: "Creating Furniture with SWOODBox",
        subtitle: "Building cabinets, shelves, and enclosures quickly",
      },
      {
        title: "Customizing SWOODBox Outputs",
        subtitle: "Modifying generated designs, adding details and hardware",
      },
      {
        title: "SWOODBox Best Practices",
        subtitle: "Tips for efficient workflows and common patterns",
      },
    ],
    quiz: [
      {
        question: "What is SWOODBox best suited for?",
        options: [
          "Complex curved furniture",
          "Quick standardized cabinet creation",
          "Metal fabrication",
          "Architectural design",
        ],
        correct: 1,
      },
      {
        question: "How does SWOODBox differ from SWOOD Design?",
        options: [
          "It is a separate application",
          "It provides a simplified, faster approach to creating box-type furniture",
          "It only works with metal",
          "It requires a different license",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: "nesting",
    title: "SWOODCAM Nesting",
    description:
      "Optimize material usage with SWOODCAM Nesting — arrange parts on boards for minimal waste.",
    lessons: [
      {
        title: "Nesting Concepts",
        subtitle:
          "Understanding nesting, material optimization, and grain direction",
      },
      {
        title: "Setting Up Nesting Parameters",
        subtitle: "Configuring board sizes, margins, and gap settings",
      },
      {
        title: "Running the Nesting Algorithm",
        subtitle: "Executing automatic nesting and reviewing placements",
      },
      {
        title: "Manual Adjustments",
        subtitle: "Fine-tuning part placement and handling special cases",
      },
      {
        title: "Nesting Reports & Export",
        subtitle: "Generating nesting diagrams and cutting plans",
      },
    ],
    quiz: [
      {
        question: "What is the primary goal of nesting?",
        options: [
          "Making parts smaller",
          "Minimizing material waste by optimally arranging parts on boards",
          "Changing the wood grain direction",
          "Increasing machining speed",
        ],
        correct: 1,
      },
      {
        question: 'What does "grain direction" affect in nesting?',
        options: [
          "The color of the wood",
          "How parts can be rotated on the board for proper appearance",
          "The cutting speed",
          "The type of glue used",
        ],
        correct: 1,
      },
    ],
  },
];

// ----- Manual Content Loading -----
let currentContentUrl = "";

async function loadManualContent(htmlUrl) {
  const body = document.getElementById("manual-content-body");
  const loading = document.getElementById("manual-loading");
  if (!body) return;

  // Show loading
  body.innerHTML =
    '<div class="manual-loading"><div class="spinner"></div> Loading manual content...</div>';

  try {
    const resp = await fetch(htmlUrl);
    if (!resp.ok) throw new Error("Failed to load");
    const html = await resp.text();
    body.innerHTML = html;
  } catch (e) {
    body.innerHTML =
      '<div class="manual-loading">⚠️ Could not load manual content.</div>';
    console.error("Content load error:", e);
  }
}

// ----- Render Functions -----

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  if (!nav) return;

  nav.innerHTML = MODULES_EN.map((mod, i) => {
    const modData = MODULES[i];
    const pct = getModuleProgress(mod.id, mod.lessons.length);
    return `
      <li class="sidebar-nav-item">
        <div class="sidebar-nav-link" data-module="${mod.id}" onclick="scrollToModule('${mod.id}')">
          <div class="sidebar-nav-icon ${modData.color}" style="background: rgba(${getColorRGB(modData.color)}, 0.12);">
            ${modData.icon}
          </div>
          <span class="sidebar-nav-text">${mod.title}</span>
          <span class="sidebar-nav-progress">${pct}%</span>
        </div>
      </li>
    `;
  }).join("");
}

function renderStats() {
  document.getElementById("stat-modules-done").textContent =
    getCompletedModulesCount() + "/" + MODULES.length;
  document.getElementById("stat-lessons-done").textContent =
    getOverallCompletedCount() + "/" + getTotalLessonsCount();
  document.getElementById("stat-overall-pct").textContent =
    getOverallProgress() + "%";
  document.getElementById("stat-hours").textContent = getTotalHours() + "h";

  // Sidebar progress
  const sidebarBar = document.getElementById("sidebar-progress-bar");
  const sidebarVal = document.getElementById("sidebar-progress-value");
  if (sidebarBar) sidebarBar.style.width = getOverallProgress() + "%";
  if (sidebarVal) sidebarVal.textContent = getOverallProgress() + "%";
}

function renderModulesGrid() {
  const grid = document.getElementById("modules-grid");
  if (!grid) return;

  grid.innerHTML = MODULES_EN.map((mod, i) => {
    const modData = MODULES[i];
    const pct = getModuleProgress(mod.id, mod.lessons.length);
    const status = getModuleStatus(mod.id, mod.lessons.length);
    const statusLabel =
      status === "completed"
        ? "Completed"
        : status === "in-progress"
          ? "In Progress"
          : "Not Started";
    const badgeClass =
      status === "completed"
        ? "badge-completed"
        : status === "in-progress"
          ? "badge-in-progress"
          : "badge-not-started";

    return `
      <div class="module-card animate-in" data-color="${modData.color}" onclick="openModule('${mod.id}')">
        <div class="module-card-header">
          <div class="module-card-icon ${modData.color}">
            ${modData.icon}
          </div>
          <span class="module-card-badge ${badgeClass}">${statusLabel}</span>
        </div>
        <h3 class="module-card-title">${mod.title}</h3>
        <p class="module-card-desc">${mod.description}</p>
        <div class="module-card-meta">
          <span class="module-card-meta-item">📚 ${mod.lessons.length} lessons</span>
          <span class="module-card-meta-item">⏱️ ~${modData.estimatedHours}h</span>
        </div>
        <div class="module-card-progress">
          <div class="module-card-progress-header">
            <span class="module-card-progress-label">Progress</span>
            <span class="module-card-progress-value ${modData.color}">${pct}%</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width: ${pct}%; background: linear-gradient(90deg, ${getGradientColor(modData.color)});"></div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function openModule(moduleId) {
  const mod = MODULES_EN.find((m) => m.id === moduleId);
  const modData = MODULES.find((m) => m.id === moduleId);
  if (!mod || !modData) return;

  document.getElementById("modules-overview").style.display = "none";
  const detail = document.getElementById("module-detail");
  detail.classList.add("active");

  document.getElementById("detail-title").textContent = mod.title;
  document.getElementById("detail-desc").textContent = mod.description;

  // Load manual content inline
  loadManualContent(modData.html);

  // Render lessons
  const lessonsContainer = document.getElementById("detail-lessons");
  lessonsContainer.innerHTML = mod.lessons
    .map((lesson, idx) => {
      const done = isLessonComplete(mod.id, idx);
      return `
      <div class="lesson-item ${done ? "completed" : ""}" id="lesson-${mod.id}-${idx}">
        <div class="lesson-checkbox ${done ? "checked" : ""}" onclick="handleLessonToggle('${mod.id}', ${idx}, ${mod.lessons.length})"></div>
        <div class="lesson-number">${idx + 1}</div>
        <div class="lesson-info">
          <div class="lesson-title">${lesson.title}</div>
          <div class="lesson-subtitle">${lesson.subtitle}</div>
        </div>
      </div>
    `;
    })
    .join("");

  // Render quiz
  renderQuiz(mod);

  // Update progress bar in detail view
  updateDetailProgress(mod.id, mod.lessons.length, modData.color);

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeModule() {
  // Clear manual content
  const body = document.getElementById('manual-content-body');
  if (body) body.innerHTML = '';

  document.getElementById("module-detail").classList.remove("active");
  document.getElementById("modules-overview").style.display = "block";
  renderModulesGrid();
  renderStats();
  renderSidebar();
}

function handleLessonToggle(moduleId, lessonIndex, totalLessons) {
  const isNowComplete = toggleLesson(moduleId, lessonIndex);
  const lessonEl = document.getElementById(`lesson-${moduleId}-${lessonIndex}`);

  if (lessonEl) {
    const checkbox = lessonEl.querySelector(".lesson-checkbox");
    if (isNowComplete) {
      lessonEl.classList.add("completed");
      checkbox.classList.add("checked");
      showToast("✅ Lesson completed!");
    } else {
      lessonEl.classList.remove("completed");
      checkbox.classList.remove("checked");
    }
  }

  const mod = MODULES_EN.find((m) => m.id === moduleId);
  const modData = MODULES.find((m) => m.id === moduleId);
  if (mod && modData) {
    updateDetailProgress(moduleId, totalLessons, modData.color);
  }

  renderStats();
  renderSidebar();
}

function updateDetailProgress(moduleId, totalLessons, color) {
  const pct = getModuleProgress(moduleId, totalLessons);
  const bar = document.getElementById("detail-progress-bar");
  const val = document.getElementById("detail-progress-value");
  if (bar) bar.style.width = pct + "%";
  if (val) val.textContent = pct + "%";
}

function renderQuiz(mod) {
  const quizContainer = document.getElementById("detail-quiz");
  if (!mod.quiz || mod.quiz.length === 0) {
    quizContainer.innerHTML =
      '<p style="color: var(--text-muted);">No quiz available for this module yet.</p>';
    return;
  }

  const prevResult = getQuizResult(mod.id);

  quizContainer.innerHTML = `
    <div class="quiz-card">
      <h3 class="quiz-card-title">🧠 Self-Assessment Quiz</h3>
      <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1.5rem;">
        Test your understanding of ${mod.title}. Select the best answer for each question.
      </p>
      ${mod.quiz
        .map(
          (q, qi) => `
        <div class="quiz-question" id="quiz-q-${qi}">
          <div class="quiz-question-text">${qi + 1}. ${q.question}</div>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt, oi) => `
              <div class="quiz-option" data-question="${qi}" data-option="${oi}" onclick="selectQuizOption(${qi}, ${oi})">
                <div class="quiz-radio"></div>
                <span>${opt}</span>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      `,
        )
        .join("")}
      <button class="btn btn-primary quiz-submit" onclick="submitQuiz('${mod.id}')">Submit Answers</button>
      <div id="quiz-result" class="quiz-result" style="display:none;"></div>
      ${prevResult ? `<p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.5rem;">Previous score: ${prevResult.score}/${prevResult.total}</p>` : ""}
    </div>
  `;
}

let selectedAnswers = {};

function selectQuizOption(questionIdx, optionIdx) {
  selectedAnswers[questionIdx] = optionIdx;

  // Update UI
  const options = document.querySelectorAll(`[data-question="${questionIdx}"]`);
  options.forEach((opt) => {
    opt.classList.remove("selected");
    if (parseInt(opt.dataset.option) === optionIdx) {
      opt.classList.add("selected");
    }
  });
}

function submitQuiz(moduleId) {
  const mod = MODULES_EN.find((m) => m.id === moduleId);
  if (!mod || !mod.quiz) return;

  let score = 0;
  mod.quiz.forEach((q, qi) => {
    const options = document.querySelectorAll(`[data-question="${qi}"]`);
    options.forEach((opt) => {
      const oi = parseInt(opt.dataset.option);
      opt.classList.remove("selected");
      opt.style.pointerEvents = "none";
      if (oi === q.correct) {
        opt.classList.add("correct");
      } else if (selectedAnswers[qi] === oi) {
        opt.classList.add("incorrect");
      }
    });
    if (selectedAnswers[qi] === q.correct) score++;
  });

  saveQuizResult(moduleId, score, mod.quiz.length);

  const resultEl = document.getElementById("quiz-result");
  if (resultEl) {
    const passed = score >= Math.ceil(mod.quiz.length * 0.6);
    resultEl.style.display = "block";
    resultEl.className = `quiz-result ${passed ? "pass" : "fail"}`;
    resultEl.textContent = passed
      ? `🎉 Great job! You scored ${score}/${mod.quiz.length}!`
      : `You scored ${score}/${mod.quiz.length}. Review the material and try again!`;
  }

  selectedAnswers = {};
}

function scrollToModule(moduleId) {
  openModule(moduleId);

  // Close mobile menu if open
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  if (sidebar) sidebar.classList.remove("open");
  if (overlay) overlay.classList.remove("active");
}

function resetProgress() {
  if (
    confirm(
      "Are you sure you want to reset all progress? This cannot be undone.",
    )
  ) {
    resetAllProgress();
    localStorage.removeItem("swood_quiz_results");
    renderModulesGrid();
    renderStats();
    renderSidebar();
    showToast("Progress has been reset.");
  }
}

// ----- Helpers -----

function getColorRGB(color) {
  const map = {
    blue: "59, 130, 246",
    orange: "249, 115, 22",
    green: "34, 197, 94",
    purple: "168, 85, 247",
    cyan: "6, 182, 212",
    pink: "236, 72, 153",
  };
  return map[color] || "59, 130, 246";
}

function getGradientColor(color) {
  const map = {
    blue: "var(--accent-blue), var(--accent-cyan)",
    orange: "var(--accent-orange), #fbbf24",
    green: "var(--accent-green), #86efac",
    purple: "var(--accent-purple), var(--accent-pink)",
    cyan: "var(--accent-cyan), var(--accent-blue)",
    pink: "var(--accent-pink), var(--accent-purple)",
  };
  return map[color] || "var(--accent-blue), var(--accent-cyan)";
}

// --- Theme Toggle ---
function initTheme() {
  const isLight = localStorage.getItem('swood_theme') === 'light';
  if (isLight) {
    document.body.classList.add('light-theme');
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = '🌙 Dark Mode';
  }
}

function toggleTheme() {
  const isLight = document.body.classList.toggle('light-theme');
  localStorage.setItem('swood_theme', isLight ? 'light' : 'dark');
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
}

// ----- Init -----

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderSidebar();
  renderStats();
  renderModulesGrid();
  initMobileMenu();
});
