/* ============================================
   SWOOD Learning Platform - Shared Utilities
   ============================================ */

const STORAGE_KEY = "swood_learning_progress";

// Module data structure (shared between EN and AR)
const MODULES = [
  {
    id: "swood-design",
    color: "blue",
    icon: "🏗️",
    pdf: "../SWOOD Design - Training manual 2020.pdf",
    html: "content/swood-design/content.html",
    lessonsCount: 8,
    estimatedHours: 12,
  },
  {
    id: "swoodcam",
    color: "orange",
    icon: "⚙️",
    pdf: "../SWOODCAM - Training manual 2020.pdf",
    html: "content/swoodcam/content.html",
    lessonsCount: 7,
    estimatedHours: 10,
  },
  {
    id: "connectors",
    color: "green",
    icon: "🔗",
    pdf: "../SWOOD - Custom Connector Creation.pdf",
    html: "content/connectors/content.html",
    lessonsCount: 5,
    estimatedHours: 3,
  },
  {
    id: "tool-simulation",
    color: "purple",
    icon: "🔧",
    pdf: "../SWOOD - SWOODCAM Tool Simulation.pdf",
    html: "content/tool-simulation/content.html",
    lessonsCount: 5,
    estimatedHours: 3,
  },
  {
    id: "swoodbox",
    color: "cyan",
    icon: "📦",
    pdf: "../SWOOD - Simplified approach for SWOODBox.pdf",
    html: "content/swoodbox/content.html",
    lessonsCount: 5,
    estimatedHours: 4,
  },
  {
    id: "nesting",
    color: "pink",
    icon: "🧩",
    pdf: "../SWOODCAM-NESTING_2017-EN.pdf",
    html: "content/nesting/content.html",
    lessonsCount: 5,
    estimatedHours: 3,
  },
];

// ----- Storage Functions -----

function getProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Could not save progress:", e);
  }
}

function isLessonComplete(moduleId, lessonIndex) {
  const progress = getProgress();
  return !!(progress[moduleId] && progress[moduleId][lessonIndex]);
}

function toggleLesson(moduleId, lessonIndex) {
  const progress = getProgress();
  if (!progress[moduleId]) progress[moduleId] = {};
  progress[moduleId][lessonIndex] = !progress[moduleId][lessonIndex];
  saveProgress(progress);
  return progress[moduleId][lessonIndex];
}

function getModuleProgress(moduleId, totalLessons) {
  const progress = getProgress();
  if (!progress[moduleId]) return 0;
  const completed = Object.values(progress[moduleId]).filter(Boolean).length;
  return Math.round((completed / totalLessons) * 100);
}

function getModuleCompletedCount(moduleId) {
  const progress = getProgress();
  if (!progress[moduleId]) return 0;
  return Object.values(progress[moduleId]).filter(Boolean).length;
}

function getOverallProgress() {
  let totalLessons = 0;
  let completedLessons = 0;
  const progress = getProgress();

  MODULES.forEach((mod) => {
    totalLessons += mod.lessonsCount;
    if (progress[mod.id]) {
      completedLessons += Object.values(progress[mod.id]).filter(
        Boolean,
      ).length;
    }
  });

  return totalLessons > 0
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;
}

function getOverallCompletedCount() {
  let completed = 0;
  const progress = getProgress();

  MODULES.forEach((mod) => {
    if (progress[mod.id]) {
      completed += Object.values(progress[mod.id]).filter(Boolean).length;
    }
  });

  return completed;
}

function getTotalLessonsCount() {
  return MODULES.reduce((sum, mod) => sum + mod.lessonsCount, 0);
}

function getTotalHours() {
  return MODULES.reduce((sum, mod) => sum + mod.estimatedHours, 0);
}

function getCompletedModulesCount() {
  const progress = getProgress();
  let count = 0;
  MODULES.forEach((mod) => {
    if (progress[mod.id]) {
      const done = Object.values(progress[mod.id]).filter(Boolean).length;
      if (done >= mod.lessonsCount) count++;
    }
  });
  return count;
}

function resetAllProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

function getModuleStatus(moduleId, totalLessons) {
  const pct = getModuleProgress(moduleId, totalLessons);
  if (pct === 0) return "not-started";
  if (pct >= 100) return "completed";
  return "in-progress";
}

// ----- Quiz Storage -----

const QUIZ_STORAGE_KEY = "swood_quiz_results";

function getQuizResults() {
  try {
    const data = localStorage.getItem(QUIZ_STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveQuizResult(moduleId, score, total) {
  const results = getQuizResults();
  results[moduleId] = { score, total, date: new Date().toISOString() };
  localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(results));
}

function getQuizResult(moduleId) {
  const results = getQuizResults();
  return results[moduleId] || null;
}

// ----- Toast Notification -----

function showToast(message, type = "success") {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = `toast ${type}`;

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ----- Mobile menu -----

function initMobileMenu() {
  const btn = document.querySelector(".mobile-menu-btn");
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");

  if (btn && sidebar) {
    btn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      if (overlay) overlay.classList.toggle("active");
    });
  }

  if (overlay && sidebar) {
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("open");
      overlay.classList.remove("active");
    });
  }
}
