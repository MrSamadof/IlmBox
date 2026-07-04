const STORAGE_KEYS = {
  prompts: "ai-prompt-hub.prompts",
  insights: "ai-prompt-hub.insights",
  feedback: "ai-prompt-hub.promptFeedback",
};

const PAGE_SIZE = 6;

const initialPrompts = [
  {
    id: crypto.randomUUID(),
    title: "Katta kod bazani tushunish",
    category: "Analysis",
    description: "Claude Code dan loyiha arxitekturasi, risklar va ish rejasini chiqarish uchun.",
    body:
      "Loyihani senior engineer sifatida tekshir. Avval stack, papka tuzilishi, asosiy flow va risklarni xaritala. Keyin MVP uchun eng kichik xavfsiz ish rejasini ber. Kodni o'zgartirma, avval xulosani yoz.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Bug sababini topish",
    category: "Debug",
    description: "Xatoni taxmin bilan emas, dalil bilan topish uchun strukturali prompt.",
    body:
      "Quyidagi bugni reproduksiya qil, tegishli fayllarni o'qi, root cause ni aniqlaguncha kodni o'zgartirma. So'ng minimal fix, test va regressiya xavfini ko'rsat.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "PR review",
    category: "Review",
    description: "Kod review uchun: bug, regression, security va test gaplariga fokus.",
    body:
      "Code review qil. Topilmalarni severity bo'yicha tartibla, file/line bilan ko'rsat. Avval muammolar, keyin savollar, oxirida qisqa summary. Mayda style masalalarini asosiy buglardan keyin yoz.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Feature slice reja",
    category: "Planning",
    description: "Katta feature ni kichik, tekshiriladigan ish bo'laklariga ajratish.",
    body:
      "Feature talablarini o'qi. Uni 3-5 ta kichik slice ga ajrat. Har slice uchun scope, fayllar, risklar, test va acceptance criteria yoz. Kod yozishni boshlama, avval rejani ber.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "UI polish audit",
    category: "Frontend",
    description: "Frontend sahifani spacing, hierarchy, responsive va accessibility bo'yicha tekshirish.",
    body:
      "Sahifani senior frontend designer sifatida audit qil. Visual hierarchy, spacing, mobile layout, text overflow, action clarity va accessibility muammolarini top. Keyin eng kam patch bilan tuzat.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Test strategiya",
    category: "Testing",
    description: "O'zgarish uchun kerakli unit, integration va regression testlarni aniqlash.",
    body:
      "Ushbu o'zgarish uchun test strategiya tuz. Qaysi mavjud testlarni ishga tushirish kerak, qaysi yangi testlar kerak, edge case va regressiya xavflarini ko'rsat.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "API contract review",
    category: "Backend",
    description: "Endpoint request/response, xatoliklar va auth qoidalarini tekshirish.",
    body:
      "API contract ni tekshir. Request, response, validation, auth, error states va backward compatibility risklarini yoz. Noto'g'ri joylar uchun minimal fix taklif qil.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Database migration xavfsizligi",
    category: "Database",
    description: "Schema migration production uchun xavfsizmi, shuni tekshirish.",
    body:
      "Migration ni review qil. Data loss, lock, rollback, default values, backfill va deploy tartibi risklarini aniqlab ber. Zarur bo'lsa safe migration sequence yoz.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Performance profil",
    category: "Performance",
    description: "Sekin flow uchun o'lchash, sabab va minimal optimizatsiya rejasini chiqarish.",
    body:
      "Performance muammoni taxmin qilma. Avval o'lchash nuqtalarini aniqlab, bottleneck ehtimollarini tartibla. Keyin minimal optimizatsiya va test rejasini ber.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Security quick audit",
    category: "Security",
    description: "Auth, input, secret va permission risklarini tez tekshirish.",
    body:
      "Koddagi security risklarni tekshir: auth bypass, input validation, secret exposure, unsafe file/network access, dependency risk. Findings ni severity bilan yoz.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Documentation draft",
    category: "Docs",
    description: "Feature yoki tool uchun qisqa, amaliy README bo'limi yozish.",
    body:
      "Ushbu feature uchun README draft yoz: nima qiladi, qanday ishga tushadi, asosiy workflow, konfiguratsiya, troubleshooting va cheklovlar. Qisqa va amaliy bo'lsin.",
    createdAt: new Date().toISOString(),
  },
];

const initialInsights = [
  {
    id: crypto.randomUUID(),
    name: "Claude Code",
    status: "Test qilindi",
    usage:
      "Repo ichida ishlaydi, fayllarni o'qib, patch kiritib, testlarni ishga tushira oladi. Eng yaxshi natija aniq acceptance criteria berilganda chiqadi.",
    bestFor: "Refaktor, bug fix, code review, test yozish va mavjud loyihani tez tushunish.",
    notes:
      "Katta o'zgarishda avval reja va risklarni so'rash foydali. Noaniq tasklarda promptni qisqa kontekst + aniq natija formatiga ajratish kerak.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "ChatGPT",
    status: "Tavsiya qilinadi",
    usage:
      "G'oya, arxitektura, matn, prompt iteratsiyasi va kod bo'yicha tushuntirishlarda qulay.",
    bestFor: "Product discovery, texnik qarorlarni solishtirish, UX copy va o'quv materiallari.",
    notes:
      "Real repo bilan ishlaganda aniq fayl konteksti kerak. Kodni productionga qo'yishdan oldin lokal test majburiy.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "Cursor",
    status: "Test qilindi",
    usage: "IDE ichida chat, inline edit va repo konteksti bilan kod yozishda ishlatiladi.",
    bestFor: "Tez prototip, kichik refaktor, component yozish va fayllar orasida navigatsiya.",
    notes: "Aniq file scope berilganda yaxshi. Katta refaktorda avval reja so'rash kerak.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "Perplexity",
    status: "Tavsiya qilinadi",
    usage: "Manbali qidiruv, comparison va yangi tool/librariyalarni o'rganishda qulay.",
    bestFor: "Research, tool tanlash, hujjat linklari va bozor/produkt kuzatuvlari.",
    notes: "Kod yozishdan ko'ra manba topish va xulosa chiqarishda kuchliroq.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "Gemini",
    status: "O'rganilmoqda",
    usage: "Katta kontekstli matn, multimodal tahlil va Google ekotizimi bilan ishda sinab ko'riladi.",
    bestFor: "Document tahlili, summarization, Google Workspace atrofidagi workflowlar.",
    notes: "Natijalar task turiga qarab farq qiladi, promptni aniq strukturada berish kerak.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "v0",
    status: "Test qilindi",
    usage: "UI variantlarini tez chiqarish va React component draft olish uchun ishlatiladi.",
    bestFor: "Dashboard, landing section, form va component skeletonlari.",
    notes: "Vizual yo'nalish uchun foydali, lekin final kodni design systemga moslab tozalash kerak.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "Lovable",
    status: "O'rganilmoqda",
    usage: "Full-stack prototiplarni tez yig'ish va g'oyani tekshirish uchun ishlatiladi.",
    bestFor: "MVP demo, CRUD app, oddiy SaaS flowlar.",
    notes: "Tezlik yaxshi, lekin production arxitektura va ownershipni alohida tekshirish kerak.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "Runway",
    status: "Test qilindi",
    usage: "Video generation va creative asset tajribalarida ishlatiladi.",
    bestFor: "Marketing video, short visual concept, product teaser.",
    notes: "Prompt va reference sifati natijaga kuchli ta'sir qiladi.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "ElevenLabs",
    status: "Tavsiya qilinadi",
    usage: "Voiceover, dubbing va audio content ishlab chiqishda ishlatiladi.",
    bestFor: "O'quv video, demo narration, podcast fragmentlar.",
    notes: "Brand voice uchun preset va script quality muhim.",
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: "Pika",
    status: "O'rganilmoqda",
    usage: "Qisqa video creative variantlarini sinash uchun ishlatiladi.",
    bestFor: "Social media clip, concept animation, visual hooklar.",
    notes: "Realistik nazorat cheklangan, ammo kreativ variantlar uchun foydali.",
    createdAt: new Date().toISOString(),
  },
];

let prompts = loadCollection(STORAGE_KEYS.prompts, initialPrompts, "title");
let insights = loadCollection(STORAGE_KEYS.insights, initialInsights, "name");
let promptFeedback = loadFeedback();
let currentRole = new URLSearchParams(window.location.search).get("admin") === "1" ? "admin" : "user";
let editingPromptId = null;
let editingInsightId = null;
let promptPage = 1;
let insightPage = 1;
let isCreatingCategory = false;

const pages = document.querySelectorAll(".page");
const navTabs = document.querySelectorAll(".nav-tab");

const promptForm = document.querySelector("#prompt-form");
const promptDialog = document.querySelector("#prompt-dialog");
const promptList = document.querySelector("#prompt-list");
const promptPagination = document.querySelector("#prompt-pagination");
const promptSearch = document.querySelector("#prompt-search");
const promptCategoryFilter = document.querySelector("#prompt-category-filter");
const promptCount = document.querySelector("#prompt-count");
const formTitle = document.querySelector("#form-title");
const cancelEditBtn = document.querySelector("#cancel-edit-btn");
const copyStatus = document.querySelector("#copy-status");
const newCategoryBtn = document.querySelector("#new-category-btn");
const newCategoryField = document.querySelector("#new-category-field");

const promptFields = {
  title: document.querySelector("#prompt-title"),
  category: document.querySelector("#prompt-category"),
  newCategory: document.querySelector("#prompt-new-category"),
  description: document.querySelector("#prompt-description"),
  body: document.querySelector("#prompt-body"),
};

const insightForm = document.querySelector("#insight-form");
const insightDialog = document.querySelector("#insight-dialog");
const insightList = document.querySelector("#insight-list");
const insightPagination = document.querySelector("#insight-pagination");
const insightSearch = document.querySelector("#insight-search");
const insightCount = document.querySelector("#insight-count");
const insightFormTitle = document.querySelector("#insight-form-title");
const cancelInsightEditBtn = document.querySelector("#cancel-insight-edit-btn");

const insightFields = {
  name: document.querySelector("#insight-name"),
  status: document.querySelector("#insight-status"),
  usage: document.querySelector("#insight-usage"),
  bestFor: document.querySelector("#insight-best-for"),
  notes: document.querySelector("#insight-notes"),
};

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => setPage(tab.dataset.page));
});

document.querySelector("#new-prompt-btn").addEventListener("click", () => {
  resetPromptForm();
  syncPromptCategorySelect();
  openPromptDialog();
  promptFields.title.focus();
});

document.querySelector("#new-insight-btn").addEventListener("click", () => {
  resetInsightForm();
  openInsightDialog();
  insightFields.name.focus();
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    resetPromptForm();
    resetInsightForm();
  });
});

promptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const category = getPromptCategoryValue();

  if (!category) {
    promptFields.newCategory.focus();
    return;
  }

  const payload = {
    title: promptFields.title.value.trim(),
    category,
    description: promptFields.description.value.trim(),
    body: promptFields.body.value.trim(),
  };

  if (editingPromptId) {
    prompts = prompts.map((prompt) =>
      prompt.id === editingPromptId ? { ...prompt, ...payload, updatedAt: new Date().toISOString() } : prompt,
    );
  } else {
    prompts = [{ id: crypto.randomUUID(), ...payload, createdAt: new Date().toISOString() }, ...prompts];
  }

  saveCollection(STORAGE_KEYS.prompts, prompts);
  resetPromptForm();
  renderPrompts();
});

cancelEditBtn.addEventListener("click", resetPromptForm);
promptDialog.addEventListener("close", () => {
  editingPromptId = null;
  promptForm.reset();
  formTitle.textContent = "Yangi prompt";
  setCategoryCreationMode(false);
});
newCategoryBtn.addEventListener("click", () => {
  setCategoryCreationMode(!isCreatingCategory);
});
promptSearch.addEventListener("input", () => {
  promptPage = 1;
  renderPrompts();
});
promptCategoryFilter.addEventListener("change", () => {
  promptPage = 1;
  renderPrompts();
});

insightForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const payload = {
    name: insightFields.name.value.trim(),
    status: insightFields.status.value,
    usage: insightFields.usage.value.trim(),
    bestFor: insightFields.bestFor.value.trim(),
    notes: insightFields.notes.value.trim(),
  };

  if (editingInsightId) {
    insights = insights.map((insight) =>
      insight.id === editingInsightId ? { ...insight, ...payload, updatedAt: new Date().toISOString() } : insight,
    );
  } else {
    insights = [{ id: crypto.randomUUID(), ...payload, createdAt: new Date().toISOString() }, ...insights];
  }

  saveCollection(STORAGE_KEYS.insights, insights);
  resetInsightForm();
  renderInsights();
});

cancelInsightEditBtn.addEventListener("click", resetInsightForm);
insightDialog.addEventListener("close", () => {
  editingInsightId = null;
  insightForm.reset();
  insightFormTitle.textContent = "Yangi ma'lumot";
});
insightSearch.addEventListener("input", () => {
  insightPage = 1;
  renderInsights();
});

function loadCollection(key, fallback, uniqueField) {
  try {
    const value = localStorage.getItem(key);
    if (!value) return fallback;
    const stored = JSON.parse(value);
    const existingKeys = new Set(stored.map((item) => normalizeKey(item[uniqueField])));
    const missingSeeds = fallback.filter((item) => !existingKeys.has(normalizeKey(item[uniqueField])));
    const merged = [...stored, ...missingSeeds];
    if (missingSeeds.length) saveCollection(key, merged);
    return merged;
  } catch {
    return fallback;
  }
}

function loadFeedback() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.feedback)) || {};
  } catch {
    return {};
  }
}

function saveCollection(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function saveFeedback() {
  localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(promptFeedback));
}

function setPage(pageName) {
  navTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.page === pageName));
  pages.forEach((page) => page.classList.remove("active"));
  document.querySelector(`#${pageName}-page`).classList.add("active");
}

function setRole(role) {
  currentRole = role;
  document.body.dataset.role = role;
  renderPrompts();
  renderInsights();
}

function resetPromptForm() {
  editingPromptId = null;
  promptForm.reset();
  formTitle.textContent = "Yangi prompt";
  setCategoryCreationMode(false);
  if (promptDialog.open) promptDialog.close();
}

function resetInsightForm() {
  editingInsightId = null;
  insightForm.reset();
  insightFormTitle.textContent = "Yangi ma'lumot";
  if (insightDialog.open) insightDialog.close();
}

function openPromptDialog() {
  syncPromptCategorySelect();
  if (!promptDialog.open) promptDialog.showModal();
}

function openInsightDialog() {
  if (!insightDialog.open) insightDialog.showModal();
}

function renderPrompts() {
  const categories = [...new Set(prompts.map((prompt) => prompt.category).filter(Boolean))].sort();
  const currentCategory = promptCategoryFilter.value;

  promptCategoryFilter.innerHTML = '<option value="all">Barcha kategoriyalar</option>';
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    promptCategoryFilter.append(option);
  });
  promptCategoryFilter.value = categories.includes(currentCategory) ? currentCategory : "all";
  syncPromptCategorySelect();

  const query = promptSearch.value.trim().toLowerCase();
  const category = promptCategoryFilter.value;
  const filtered = prompts.filter((prompt) => {
    const text = `${prompt.title} ${prompt.category} ${prompt.description} ${prompt.body}`.toLowerCase();
    const matchesQuery = !query || text.includes(query);
    const matchesCategory = category === "all" || prompt.category === category;
    return matchesQuery && matchesCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  promptPage = Math.min(promptPage, totalPages);
  const paginated = paginate(filtered, promptPage);

  promptCount.textContent = `${filtered.length} prompt`;
  promptList.innerHTML = "";

  if (!filtered.length) {
    promptList.innerHTML = '<div class="empty-state">Mos prompt topilmadi.</div>';
    renderPagination(promptPagination, 1, 1, () => {});
    return;
  }

  paginated.forEach((prompt, index) => {
    const itemNumber = (promptPage - 1) * PAGE_SIZE + index + 1;
    const feedback = getPromptFeedback(prompt.id);
    const card = document.createElement("article");
    card.className = `card tone-${index % 4}`;
    card.innerHTML = `
      <div class="meta-row">
        <span class="badge">${escapeHtml(prompt.category)}</span>
        <span class="card-index">${String(itemNumber).padStart(2, "0")}</span>
      </div>
      <div>
        <h3>${escapeHtml(prompt.title)}</h3>
        <p>${escapeHtml(prompt.description)}</p>
      </div>
      <div class="prompt-preview">${escapeHtml(prompt.body)}</div>
      <div class="prompt-feedback">
        <div class="rating-row" aria-label="${escapeHtml(prompt.title)} prompti uchun yulduzli baholash">
          <span class="rating-label">Baholash</span>
          <div class="stars" role="group" aria-label="1 dan 5 gacha baholang">
            ${renderStars(prompt.id, feedback.average)}
          </div>
          <span class="rating-summary">${feedback.average ? `${feedback.average.toFixed(1)} / 5` : "Hali baholanmagan"} · ${feedback.count} ovoz</span>
        </div>
        <details class="comments-box">
          <summary>Izohlar (${feedback.comments.length})</summary>
          ${renderComments(feedback.comments)}
          <form class="comment-form" data-id="${prompt.id}">
            <input name="author" type="text" placeholder="Ismingiz" aria-label="Ismingiz" />
            <textarea name="comment" rows="2" placeholder="Promptni qanday yaxshilash mumkin?" required></textarea>
            <button class="secondary-action" type="submit">Izoh qoldirish</button>
          </form>
        </details>
      </div>
      <div class="card-actions">
        <button class="copy-action" type="button" data-action="copy" data-id="${prompt.id}">
          ${icon("copy")}
          Nusxa olish
        </button>
        <button class="ghost-action admin-only" type="button" data-action="edit" data-id="${prompt.id}">
          ${icon("edit")}
          Tahrirlash
        </button>
        <button class="danger-action admin-only" type="button" data-action="delete" data-id="${prompt.id}" aria-label="${escapeHtml(prompt.title)} promptini o'chirish">
          ${icon("trash")}
        </button>
      </div>
    `;
    promptList.append(card);
  });

  renderPagination(promptPagination, promptPage, totalPages, (page) => {
    promptPage = page;
    renderPrompts();
  });
}

function renderInsights() {
  const query = insightSearch.value.trim().toLowerCase();
  const filtered = insights.filter((insight) => {
    const text = `${insight.name} ${insight.status} ${insight.usage} ${insight.bestFor} ${insight.notes}`.toLowerCase();
    return !query || text.includes(query);
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  insightPage = Math.min(insightPage, totalPages);
  const paginated = paginate(filtered, insightPage);

  insightCount.textContent = `${filtered.length} ma'lumot`;
  insightList.innerHTML = "";

  if (!filtered.length) {
    insightList.innerHTML = '<div class="empty-state">Mos ma\'lumot topilmadi.</div>';
    renderPagination(insightPagination, 1, 1, () => {});
    return;
  }

  paginated.forEach((insight, index) => {
    const itemNumber = (insightPage - 1) * PAGE_SIZE + index + 1;
    const card = document.createElement("article");
    card.className = `card tone-${index % 4}`;
    card.innerHTML = `
      <div class="meta-row">
        <span class="badge">${escapeHtml(insight.status)}</span>
        <span class="card-index">${String(itemNumber).padStart(2, "0")}</span>
      </div>
      <div>
        <h3>${escapeHtml(insight.name)}</h3>
      </div>
      <div class="insight-block"><strong>Qanday ishlatiladi</strong><span>${escapeHtml(insight.usage)}</span></div>
      <div class="insight-block"><strong>Nimaga yaxshi</strong><span>${escapeHtml(insight.bestFor)}</span></div>
      <div class="insight-block"><strong>Bizning xulosa</strong><span>${escapeHtml(insight.notes)}</span></div>
      <div class="card-actions">
        <button class="ghost-action admin-only" type="button" data-action="edit-insight" data-id="${insight.id}">
          ${icon("edit")}
          Tahrirlash
        </button>
        <button class="danger-action admin-only" type="button" data-action="delete-insight" data-id="${insight.id}" aria-label="${escapeHtml(insight.name)} ma'lumotini o'chirish">
          ${icon("trash")}
        </button>
      </div>
    `;
    insightList.append(card);
  });

  renderPagination(insightPagination, insightPage, totalPages, (page) => {
    insightPage = page;
    renderInsights();
  });
}

promptList.addEventListener("click", async (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const prompt = prompts.find((item) => item.id === button.dataset.id);
  if (!prompt) return;

  if (button.dataset.action === "copy") {
    await copyText(prompt.body);
    copyStatus.textContent = "Nusxa olindi";
    window.setTimeout(() => {
      copyStatus.textContent = "";
    }, 1800);
  }

  if (button.dataset.action === "rate-star") {
    const feedback = getPromptFeedback(prompt.id);
    feedback.ratings.push(Number(button.dataset.value));
    promptFeedback[prompt.id] = feedback;
    saveFeedback();
    renderPrompts();
  }

  if (button.dataset.action === "edit") {
    if (currentRole !== "admin") return;
    editingPromptId = prompt.id;
    promptFields.title.value = prompt.title;
    syncPromptCategorySelect(prompt.category);
    promptFields.description.value = prompt.description;
    promptFields.body.value = prompt.body;
    formTitle.textContent = "Promptni tahrirlash";
    openPromptDialog();
    promptFields.title.focus();
  }

  if (button.dataset.action === "delete") {
    if (currentRole !== "admin") return;
    prompts = prompts.filter((item) => item.id !== prompt.id);
    delete promptFeedback[prompt.id];
    saveCollection(STORAGE_KEYS.prompts, prompts);
    saveFeedback();
    if (editingPromptId === prompt.id) resetPromptForm();
    renderPrompts();
  }
});

promptList.addEventListener("submit", (event) => {
  const form = event.target.closest(".comment-form");
  if (!form) return;
  event.preventDefault();

  const promptId = form.dataset.id;
  const feedback = getPromptFeedback(promptId);
  const formData = new FormData(form);
  const text = String(formData.get("comment") || "").trim();
  const author = String(formData.get("author") || "").trim() || "Foydalanuvchi";

  if (!text) return;

  feedback.comments.unshift({
    id: crypto.randomUUID(),
    author,
    text,
    createdAt: new Date().toISOString(),
  });
  promptFeedback[promptId] = feedback;
  saveFeedback();
  renderPrompts();
});

insightList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const insight = insights.find((item) => item.id === button.dataset.id);
  if (!insight) return;

  if (button.dataset.action === "edit-insight") {
    if (currentRole !== "admin") return;
    editingInsightId = insight.id;
    insightFields.name.value = insight.name;
    insightFields.status.value = insight.status;
    insightFields.usage.value = insight.usage;
    insightFields.bestFor.value = insight.bestFor;
    insightFields.notes.value = insight.notes;
    insightFormTitle.textContent = "Ma'lumotni tahrirlash";
    openInsightDialog();
    insightFields.name.focus();
  }

  if (button.dataset.action === "delete-insight") {
    if (currentRole !== "admin") return;
    insights = insights.filter((item) => item.id !== insight.id);
    saveCollection(STORAGE_KEYS.insights, insights);
    if (editingInsightId === insight.id) resetInsightForm();
    renderInsights();
  }
});

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeKey(value) {
  return String(value || "").trim().toLowerCase();
}

function getPromptFeedback(promptId) {
  const feedback = promptFeedback[promptId] || {};
  let ratings = Array.isArray(feedback.ratings) ? feedback.ratings.map(Number).filter(Boolean) : [];

  if (!ratings.length && (feedback.helpful || feedback.notHelpful)) {
    const helpful = Number(feedback.helpful || 0);
    const notHelpful = Number(feedback.notHelpful || 0);
    ratings = [...Array(helpful).fill(5), ...Array(notHelpful).fill(1)];
  }

  const count = ratings.length;
  const average = count ? ratings.reduce((sum, rating) => sum + rating, 0) / count : 0;

  return {
    ratings,
    count,
    average,
    comments: Array.isArray(feedback.comments) ? feedback.comments : [],
  };
}

function renderStars(promptId, average) {
  return [1, 2, 3, 4, 5]
    .map((value) => {
      const active = average >= value - 0.25;
      return `
        <button class="star-action${active ? " active" : ""}" type="button" data-action="rate-star" data-id="${promptId}" data-value="${value}" aria-label="${value} yulduz">
          ★
        </button>
      `;
    })
    .join("");
}

function renderComments(comments) {
  if (!comments.length) {
    return '<p class="empty-comments">Hali izoh yo\'q.</p>';
  }

  return `
    <div class="comment-list">
      ${comments
        .map(
          (comment) => `
            <div class="comment-item">
              <strong>${escapeHtml(comment.author)}</strong>
              <p>${escapeHtml(comment.text)}</p>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function getPromptCategories() {
  return [...new Set(prompts.map((prompt) => prompt.category).filter(Boolean))].sort();
}

function syncPromptCategorySelect(selectedCategory = promptFields.category.value) {
  const categories = getPromptCategories();
  const previous = selectedCategory || categories[0] || "";

  promptFields.category.innerHTML = "";
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    promptFields.category.append(option);
  });

  if (categories.includes(previous)) {
    promptFields.category.value = previous;
    setCategoryCreationMode(false);
    return;
  }

  if (previous) {
    setCategoryCreationMode(true);
    promptFields.newCategory.value = previous;
    return;
  }

  setCategoryCreationMode(!categories.length);
}

function setCategoryCreationMode(enabled) {
  isCreatingCategory = enabled;
  newCategoryField.classList.toggle("hidden", !enabled);
  promptFields.newCategory.required = enabled;
  newCategoryBtn.textContent = enabled ? "Mavjuddan tanlash" : "Yangi kategoriya";
  promptFields.category.disabled = enabled;
  if (enabled) {
    promptFields.newCategory.focus();
  } else {
    promptFields.newCategory.value = "";
  }
}

function getPromptCategoryValue() {
  return isCreatingCategory ? promptFields.newCategory.value.trim() : promptFields.category.value.trim();
}

function paginate(items, page) {
  const start = (page - 1) * PAGE_SIZE;
  return items.slice(start, start + PAGE_SIZE);
}

function renderPagination(container, currentPage, totalPages, onChange) {
  container.innerHTML = "";
  if (totalPages <= 1) return;

  const previous = createPageButton("Oldingi", currentPage - 1, currentPage === 1, onChange);
  const next = createPageButton("Keyingi", currentPage + 1, currentPage === totalPages, onChange);
  const label = document.createElement("span");
  label.className = "page-indicator";
  label.textContent = `${currentPage} / ${totalPages}`;

  container.append(previous, label, next);
}

function createPageButton(label, page, disabled, onChange) {
  const button = document.createElement("button");
  button.className = "page-button";
  button.type = "button";
  button.textContent = label;
  button.disabled = disabled;
  button.addEventListener("click", () => onChange(page));
  return button;
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

renderPrompts();
renderInsights();
setRole(currentRole);
