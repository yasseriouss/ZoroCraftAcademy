/* ============================================
   SWOOD Learning Platform - Arabic App Logic
   ============================================ */

// Arabic module content — enhanced with professional Arabic terminology
const MODULES_AR = [
  {
    id: "swood-design",
    title: "أساسيات تصميم SWOOD",
    description:
      "تدريب شامل على SWOOD Design — من إعداد البيئة وحتى إنشاء الألواح المتقدمة وتصميم الخزائن الخشبية الاحترافية.",
    lessons: [
      {
        title: "مقدمة إلى SWOOD Design",
        subtitle: "نظرة عامة على البرنامج، متطلبات النظام، وخطوات التثبيت",
      },
      {
        title: "واجهة SWOOD Design وضبط البيئة",
        subtitle: "التنقل في بيئة SWOOD ضمن SolidWorks وتهيئة مساحة العمل",
      },
      {
        title: "مكتبات المواد والألواح",
        subtitle: "إنشاء وإدارة المواد الخشبية والألواح والتشطيبات السطحية",
      },
      {
        title: "تصميم خزائن أساسية",
        subtitle: "بناء أول خزانة من الصفر باستخدام أدوات SWOOD الاحترافية",
      },
      {
        title: "تغليف الحواف والتصفيح",
        subtitle: "تطبيق شرائط تغليف الحواف وطبقات التصفيح وخيارات التشطيب",
      },
      {
        title: "الموصلات والإكسسوارات",
        subtitle: "إضافة المفصلات وسكك الأدراج وقفلات الكام والموصلات المخصصة",
      },
      {
        title: "التجميعات والمقاطع الانفجارية",
        subtitle: "بناء التجميعات وإنشاء قوائم المواد BOM والمقاطع الانفجارية",
      },
      {
        title: "التقارير وقوائم القطع",
        subtitle: "إنشاء قوائم القطع والملصقات والتقارير الجاهزة للإنتاج",
      },
    ],
    quiz: [
      {
        question: "ما الاستخدام الرئيسي لبرنامج SWOOD Design؟",
        options: [
          "الطباعة ثلاثية الأبعاد",
          "تصميم الأثاث والخزائن الخشبية داخل SolidWorks",
          "تصنيع الألواح المعدنية",
          "تصميم أنظمة الأنابيب",
        ],
        correct: 1,
      },
      {
        question: "ماذا يعني \"تغليف الحواف\" (Edge Banding) في SWOOD؟",
        options: [
          "طلاء حافة اللوح بالدهان",
          "تثبيت شريط مادة لتغطية الحافة المكشوفة للوح الخشبي",
          "قطع اللوح بزاوية مائلة",
          "صنفرة وتنعيم السطح الخشبي",
        ],
        correct: 1,
      },
      {
        question: "ما نوع الملف الذي يستخدمه SWOOD لإدارة المواد؟",
        options: [
          "قاعدة بيانات مكتبة المواد",
          "ملفات STL",
          "جداول بيانات Excel",
          "مخططات PDF",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "swoodcam",
    title: "التصنيع الرقمي مع SWOODCAM",
    description:
      "تعلّم التصنيع بالتحكم الرقمي CNC باستخدام SWOODCAM — مسارات الأدوات والعمليات وتوليد كود G للنجارة الاحترافية.",
    lessons: [
      {
        title: "مقدمة إلى SWOODCAM",
        subtitle: "نظرة عامة على مفاهيم التصنيع CNC لمصممي الأثاث وعمال النجارة",
      },
      {
        title: "إعداد الآلات والأدوات",
        subtitle: "تهيئة الآلات وجداول الأدوات ومعالجات الإخراج (Post-Processors)",
      },
      {
        title: "عمليات الحفر والثقب",
        subtitle: "إعداد الثقوب النافذة والعمياء وحفر الدبابيس الخشبية",
      },
      {
        title: "التوجيه والتشكيل الكنتوري",
        subtitle: "إنشاء مسارات الكنتور والجيوب وعمليات التشكيل على المواد",
      },
      {
        title: "الأخاديد والمقاطع",
        subtitle: "تصنيع الأخاديد والحزوز والوصلات ذات الفتحات المستطيلة",
      },
      {
        title: "محاكاة مسار الأداة",
        subtitle: "التحقق المرئي من صحة عمليات التصنيع قبل بدء الإنتاج الفعلي",
      },
      {
        title: "كود G ومعالجة البيانات",
        subtitle: "توليد وتصدير برامج CNC الجاهزة للتشغيل على الآلات",
      },
    ],
    quiz: [
      {
        question: "ما المخرج الرئيسي لبرنامج SWOODCAM؟",
        options: [
          "نماذج ثلاثية الأبعاد",
          "تقارير PDF",
          "كود G لآلات التصنيع CNC",
          "رسوم متحركة للتجميع",
        ],
        correct: 2,
      },
      {
        question: "ما وظيفة \"معالج الإخراج\" (Post-Processor) في التصنيع CNC؟",
        options: [
          "أداة لتنظيف الآلة بعد الاستخدام",
          "برنامج يحوّل مسارات الأدوات إلى كود G خاص بكل آلة",
          "ملحق صنفرة للتشطيب النهائي",
          "أداة لفحص جودة الإنتاج",
        ],
        correct: 1,
      },
      {
        question: "ما الفائدة من محاكاة مسار الأداة؟",
        options: [
          "تصميم أدوات قطع جديدة",
          "معاينة عمليات التصنيع واكتشاف الأخطاء قبل الإنتاج",
          "رفع سرعة الآلة تلقائيًا",
          "طلب قطع الغيار عبر الإنترنت",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: "connectors",
    title: "إنشاء موصلات مخصصة",
    description:
      "إتقان فن تصميم الموصلات والإكسسوارات المخصصة في SWOOD لتحقيق وصلات خشبية متخصصة ودقيقة.",
    lessons: [
      {
        title: "فهم موصلات SWOOD",
        subtitle: "مفهوم الموصلات وآلية عملها ضمن بيئة SWOOD",
      },
      {
        title: "معاملات وخصائص الموصل",
        subtitle: "ضبط الأبعاد والإزاحات وقواعد التموضع والتغطية",
      },
      {
        title: "إنشاء موصل مخصص خطوة بخطوة",
        subtitle: "دليل تفصيلي لبناء موصلك الخاص من الصفر",
      },
      {
        title: "الاختبار والتحقق من الموصلات",
        subtitle: "وضع الموصلات في التجميعات والتحقق من صحة عملها",
      },
      {
        title: "إدارة مكتبة الموصلات",
        subtitle: "تنظيم ومشاركة وصيانة مكتبات الموصلات داخل الفريق",
      },
    ],
    quiz: [
      {
        question: "ما المقصود بـ \"الموصل\" في SWOOD؟",
        options: [
          "كابل شبكة إنترنت",
          "عنصر إكسسوارات محدد مسبقًا يربط الألواح الخشبية ببعضها",
          "نوع من وصلات النجارة اليدوية",
          "مكوّن إضافي لبرنامج SolidWorks",
        ],
        correct: 1,
      },
      {
        question: "متى تحتاج إلى إنشاء موصل مخصص؟",
        options: [
          "عند الحاجة إلى استخدام إكسسوارات غير قياسية أو خاصة في تصاميمك",
          "لتسريع عملية التصيير والعرض ثلاثي الأبعاد",
          "لتغيير نوع أو خامة الخشب المستخدمة",
          "لتصدير الملفات بصيغ مختلفة",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "tool-simulation",
    title: "محاكاة أدوات SWOODCAM",
    description:
      "تعلّم محاكاة عمليات الأدوات CNC والتحقق من مسارات الأدوات ومنع أخطاء التصنيع قبل بدء الإنتاج.",
    lessons: [
      {
        title: "مدخل إلى عالم المحاكاة",
        subtitle: "أنواع المحاكاة المتاحة والغرض منها في سير عمل CNC",
      },
      {
        title: "إعداد بيئة المحاكاة",
        subtitle: "تهيئة معاملات المحاكاة وخيارات العرض المرئي",
      },
      {
        title: "تشغيل محاكاة الأدوات",
        subtitle: "تنفيذ ومراجعة محاكاة عمليات أدوات القطع",
      },
      {
        title: "تحليل نتائج المحاكاة",
        subtitle: "تحديد التصادمات والحفر الزائد وفرص التحسين في المسارات",
      },
      {
        title: "تصدير تقارير المحاكاة",
        subtitle: "حفظ ومشاركة تقارير المحاكاة مع فريق الإنتاج",
      },
    ],
    quiz: [
      {
        question: "ما الفائدة الجوهرية من محاكاة الأدوات؟",
        options: [
          "رفع سرعة الآلة أثناء التصنيع",
          "اكتشاف الأخطاء والتصادمات قبل التصنيع الفعلي وتوفير المواد",
          "تغيير مادة الأدوات المستخدمة",
          "تصميم آلات CNC جديدة ومتطورة",
        ],
        correct: 1,
      },
      {
        question: "ماذا ينبغي مراقبته أثناء مراجعة المحاكاة؟",
        options: [
          "دقة تمثيل الألوان في الشاشة",
          "التصادمات والحفر الزائد والقطوع غير المكتملة",
          "أحجام الخطوط في التقارير",
          "سرعة اتصال الشبكة",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: "swoodbox",
    title: "النهج المبسّط مع SWOODBox",
    description:
      "صناعة الخزائن بسرعة وكفاءة عالية باستخدام SWOODBox — الأسلوب الأمثل لتصميم الأثاث الصندوقي بإتقان.",
    lessons: [
      {
        title: "مقدمة إلى SWOODBox",
        subtitle: "ما الذي يقدمه SWOODBox ومتى يُستحسن استخدامه",
      },
      {
        title: "واجهة SWOODBox وإعداداتها",
        subtitle: "التعامل مع لوحة SWOODBox وتحديد خيارات التهيئة",
      },
      {
        title: "تصميم الأثاث باستخدام SWOODBox",
        subtitle: "بناء الخزائن والرفوف والحاويات الخشبية بكفاءة ووقت قياسي",
      },
      {
        title: "تخصيص مخرجات SWOODBox",
        subtitle: "تعديل التصاميم المولّدة وإضافة التفاصيل والإكسسوارات",
      },
      {
        title: "أفضل الممارسات في SWOODBox",
        subtitle: "نصائح احترافية لتحقيق سير عمل فعّال وأنماط تصميمية شائعة",
      },
    ],
    quiz: [
      {
        question: "في أي الحالات يكون SWOODBox الخيار الأنسب؟",
        options: [
          "الأثاث المنحني ذو الأشكال المعقدة",
          "الإنشاء السريع للخزائن ذات الأبعاد القياسية",
          "تصنيع الهياكل المعدنية",
          "التصميم المعماري الداخلي",
        ],
        correct: 1,
      },
      {
        question: "ما الفرق الجوهري بين SWOODBox و SWOOD Design؟",
        options: [
          "SWOODBox تطبيق مستقل تمامًا",
          "يوفر SWOODBox نهجًا مبسطًا وأسرع لإنشاء الأثاث الصندوقي",
          "يعمل SWOODBox فقط مع المواد المعدنية",
          "يستلزم SWOODBox ترخيصًا منفصلًا",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: "nesting",
    title: "التعشيش الذكي مع SWOODCAM",
    description:
      "تحسين استهلاك المواد من خلال التعشيش الذكي في SWOODCAM — ترتيب القطع على الألواح لتقليل الهدر إلى أدنى حد.",
    lessons: [
      {
        title: "مفاهيم التعشيش الأساسية",
        subtitle: "فهم مبادئ التعشيش وتحسين استهلاك المواد واتجاه الحبوب",
      },
      {
        title: "ضبط معاملات التعشيش",
        subtitle: "تهيئة أبعاد الألواح والهوامش وإعدادات المسافات بين القطع",
      },
      {
        title: "تشغيل خوارزمية التعشيش",
        subtitle: "تنفيذ التعشيش التلقائي ومراجعة توزيع القطع على الألواح",
      },
      {
        title: "التعديلات اليدوية والحالات الخاصة",
        subtitle: "الضبط اليدوي لتوزيع القطع ومعالجة الحالات الاستثنائية",
      },
      {
        title: "تقارير التعشيش وتصدير البيانات",
        subtitle: "إنشاء مخططات التعشيش وخطط القطع ومشاركتها مع الإنتاج",
      },
    ],
    quiz: [
      {
        question: "ما الهدف الأساسي من عملية التعشيش؟",
        options: [
          "تصغير أبعاد القطع المطلوبة",
          "تقليل هدر المواد عبر الترتيب الأمثل للقطع على الألواح",
          "تغيير اتجاه حبوب الخشب في القطع",
          "رفع سرعة التصنيع ومعدل الإنتاج",
        ],
        correct: 1,
      },
      {
        question: "كيف يؤثر \"اتجاه الحبوب\" على عملية التعشيش؟",
        options: [
          "يحدد لون الخشب في التصميم النهائي",
          "يحدد الاتجاهات المسموح بتدوير القطع إليها للحصول على مظهر صحيح",
          "يؤثر على سرعة رأس القطع في الآلة",
          "يحدد نوع الغراء الأنسب للتجميع",
        ],
        correct: 1,
      },
    ],
  },
];

// ----- Manual Content Loading -----
let currentContentUrl = '';

async function loadManualContent(htmlUrl) {
  const body = document.getElementById('manual-content-body');
  if (!body) return;

  body.innerHTML = '<div class="manual-loading"><div class="spinner"></div> جاري تحميل محتوى الدليل...</div>';

  try {
    const resp = await fetch(htmlUrl);
    if (!resp.ok) throw new Error('Failed to load');
    const html = await resp.text();
    body.innerHTML = html;
  } catch (e) {
    body.innerHTML = '<div class="manual-loading">⚠️ تعذّر تحميل محتوى الدليل. يرجى المحاولة مرة أخرى.</div>';
    console.error('Content load error:', e);
  }
}

// ----- Render Functions -----

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  if (!nav) return;

  nav.innerHTML = MODULES_AR.map((mod, i) => {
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
  document.getElementById("stat-hours").textContent = getTotalHours() + " ساعة";

  const sidebarBar = document.getElementById("sidebar-progress-bar");
  const sidebarVal = document.getElementById("sidebar-progress-value");
  if (sidebarBar) sidebarBar.style.width = getOverallProgress() + "%";
  if (sidebarVal) sidebarVal.textContent = getOverallProgress() + "%";
}

function renderModulesGrid() {
  const grid = document.getElementById("modules-grid");
  if (!grid) return;

  grid.innerHTML = MODULES_AR.map((mod, i) => {
    const modData = MODULES[i];
    const pct = getModuleProgress(mod.id, mod.lessons.length);
    const status = getModuleStatus(mod.id, mod.lessons.length);
    const statusLabel =
      status === "completed"
        ? "مكتمل ✓"
        : status === "in-progress"
          ? "قيد الدراسة"
          : "لم يبدأ بعد";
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
          <span class="module-card-meta-item">📚 ${mod.lessons.length} دروس</span>
          <span class="module-card-meta-item">⏱️ ~${modData.estimatedHours} ساعات</span>
        </div>
        <div class="module-card-progress">
          <div class="module-card-progress-header">
            <span class="module-card-progress-label">التقدم</span>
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
  const mod = MODULES_AR.find((m) => m.id === moduleId);
  const modData = MODULES.find((m) => m.id === moduleId);
  if (!mod || !modData) return;

  document.getElementById("modules-overview").style.display = "none";
  const detail = document.getElementById("module-detail");
  detail.classList.add("active");

  document.getElementById("detail-title").textContent = mod.title;
  document.getElementById("detail-desc").textContent = mod.description;

  // Load manual content inline - fetch the Arabic localized version
  const arHtmlPath = modData.html.replace('content.html', 'content-ar.html');
  loadManualContent(arHtmlPath);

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

  renderQuiz(mod);
  updateDetailProgress(mod.id, mod.lessons.length, modData.color);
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
      showToast("✅ أحسنت! تم إكمال هذا الدرس.");
    } else {
      lessonEl.classList.remove("completed");
      checkbox.classList.remove("checked");
    }
  }

  const mod = MODULES_AR.find((m) => m.id === moduleId);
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
      '<p style="color: var(--text-muted);">لا يتوفر اختبار لهذه الوحدة حتى الآن.</p>';
    return;
  }

  const prevResult = getQuizResult(mod.id);

  quizContainer.innerHTML = `
    <div class="quiz-card">
      <h3 class="quiz-card-title">🧠 اختبار التقييم الذاتي</h3>
      <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1.5rem;">
        اختبر مدى استيعابك لوحدة "${mod.title}". اختر الإجابة الأصح لكل سؤال.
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
      <button class="btn btn-primary quiz-submit" onclick="submitQuiz('${mod.id}')">إرسال الإجابات</button>
      <div id="quiz-result" class="quiz-result" style="display:none;"></div>
      ${prevResult ? `<p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.5rem;">النتيجة السابقة: ${prevResult.score}/${prevResult.total}</p>` : ""}
    </div>
  `;
}

let selectedAnswers = {};

function selectQuizOption(questionIdx, optionIdx) {
  selectedAnswers[questionIdx] = optionIdx;
  const options = document.querySelectorAll(`[data-question="${questionIdx}"]`);
  options.forEach((opt) => {
    opt.classList.remove("selected");
    if (parseInt(opt.dataset.option) === optionIdx) {
      opt.classList.add("selected");
    }
  });
}

function submitQuiz(moduleId) {
  const mod = MODULES_AR.find((m) => m.id === moduleId);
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
      ? `🎉 عمل ممتاز! نتيجتك: ${score} من ${mod.quiz.length}!`
      : `نتيجتك: ${score} من ${mod.quiz.length}. راجع المحتوى وأعِد المحاولة!`;
  }

  selectedAnswers = {};
}

function scrollToModule(moduleId) {
  openModule(moduleId);
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  if (sidebar) sidebar.classList.remove("open");
  if (overlay) overlay.classList.remove("active");
}

function resetProgress() {
  if (
    confirm(
      "هل أنت متأكد من رغبتك في إعادة تعيين كل التقدم المحقق؟ لا يمكن التراجع عن هذا الإجراء.",
    )
  ) {
    resetAllProgress();
    localStorage.removeItem("swood_quiz_results");
    renderModulesGrid();
    renderStats();
    renderSidebar();
    showToast("تمت إعادة تعيين التقدم بنجاح.");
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
    if (btn) btn.textContent = '🌙 الوضع الداكن';
  }
}

function toggleTheme() {
  const isLight = document.body.classList.toggle('light-theme');
  localStorage.setItem('swood_theme', isLight ? 'light' : 'dark');
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = isLight ? '🌙 الوضع الداكن' : '☀️ وضع النهار';
}

// ----- Init -----

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderSidebar();
  renderStats();
  renderModulesGrid();
  initMobileMenu();
});
