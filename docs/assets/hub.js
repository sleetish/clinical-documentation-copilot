const INTAKE_DATA_URL = "data/LP-AI-2026-0142.json";

const CAPABILITIES = [
  {
    icon: "📋",
    title: "Intake record in repo",
    description: "Signed acceptance JSON validated on every change.",
    path: "intake/records/LP-AI-2026-0142.json",
  },
  {
    icon: "✅",
    title: "CI validation",
    description: "GitHub Actions enforces schema before merge.",
    path: "actions/workflows/validate-intake.yml",
  },
  {
    icon: "📝",
    title: "Issue templates",
    description: "Bugs, features, governance, and milestone work.",
    path: "issues/new/choose",
  },
  {
    icon: "🔀",
    title: "Pull requests",
    description: "PR template ties changes to intake ID and milestones.",
    path: "compare",
  },
  {
    icon: "👥",
    title: "CODEOWNERS",
    description: "Routes reviews to Enterprise AI and Clinical Informatics.",
    path: "blob/main/CODEOWNERS",
  },
  {
    icon: "📖",
    title: "ADRs & docs",
    description: "Architecture decisions live beside the code.",
    path: "tree/main/docs",
  },
  {
    icon: "🌐",
    title: "GitHub Pages",
    description: "This hub site for sponsors and leadership.",
    path: "",
    pages: true,
  },
  {
    icon: "🔒",
    title: "Security policy",
    description: "Private disclosure path for vulnerabilities.",
    path: "security/policy",
  },
];

function resolveRepoBase(record) {
  const { organization, repository } = record.github;
  const meta = document.querySelector('meta[name="github-repo"]');
  if (meta?.content) {
    return `https://github.com/${meta.content}`;
  }
  if (organization && repository) {
    return `https://github.com/${organization}/${repository}`;
  }
  return null;
}

function repoUrl(base, path, { pages = false } = {}) {
  if (!base) return "#";
  if (pages) {
    const slug = base.split("/").pop();
    const host = base.includes("github.com")
      ? `https://${base.split("/")[3]}.github.io/${slug}`
      : "#";
    return host;
  }
  if (path.startsWith("actions/")) {
    return `${base}/${path}`;
  }
  if (path === "issues/new/choose") {
    return `${base}/issues/new/choose`;
  }
  if (path === "compare") {
    return `${base}/compare`;
  }
  if (path === "security/policy") {
    return `${base}/security/policy`;
  }
  if (path === "") {
    return window.location.href;
  }
  return `${base}/${path}`;
}

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: undefined,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function renderError(message) {
  const main = document.getElementById("main");
  const banner = document.createElement("div");
  banner.className = "error-banner";
  banner.setAttribute("role", "alert");
  banner.textContent = message;
  main.prepend(banner);
}

function render(record) {
  const base = resolveRepoBase(record);

  document.getElementById("project-name").textContent = record.project.name;
  document.getElementById("project-summary").textContent = record.project.summary;
  document.getElementById("intake-id").textContent = record.intakeId;
  document.getElementById("accepted-at").textContent = formatDate(record.acceptedAt);
  document.getElementById("target-quarter").textContent = record.project.targetQuarter;

  const govMeta = document.getElementById("governance-meta");
  govMeta.innerHTML = [
    `Data: ${record.governance.dataClassification}`,
    `HIPAA: ${record.governance.hipaaReview || "pending"}`,
    `AI risk: ${record.governance.aiRiskTier}`,
    `Priority: ${record.project.priority}`,
  ]
    .map((t) => `<li>${t}</li>`)
    .join("");

  const approved = document.getElementById("approved-use-cases");
  approved.innerHTML = record.governance.approvedUseCases
    .map((u) => `<li>${u}</li>`)
    .join("");

  const prohibited = document.getElementById("prohibited-use-cases");
  prohibited.innerHTML = (record.governance.prohibitedUseCases || [])
    .map((u) => `<li>${u}</li>`)
    .join("");

  const milestones = document.getElementById("milestone-cards");
  milestones.innerHTML = record.milestones
    .map(
      (m) => `
    <article class="milestone-card">
      <header>
        <h3><span>${m.id}</span> — ${m.title}</h3>
        <time datetime="${m.due}">Due ${m.due}</time>
      </header>
      <ul>${m.exitCriteria.map((c) => `<li>${c}</li>`).join("")}</ul>
    </article>`
    )
    .join("");

  const grid = document.getElementById("capability-grid");
  grid.innerHTML = CAPABILITIES.map((cap) => {
    const href = repoUrl(base, cap.path, { pages: cap.pages });
    return `
      <article class="cap-card">
        <span class="icon" aria-hidden="true">${cap.icon}</span>
        <h3>${cap.title}</h3>
        <p>${cap.description}</p>
        <a href="${href}" ${href === "#" ? "" : 'target="_blank" rel="noopener"'}>
          ${cap.pages ? "View hub" : "Open on GitHub"} →
        </a>
      </article>`;
  }).join("");

  const links = document.getElementById("repo-links");
  if (base) {
    document.getElementById("repo-base-hint").textContent =
      `Repository: ${base.replace("https://github.com/", "")}`;
    links.innerHTML = [
      ["Repository", base],
      ["Issues", `${base}/issues`],
      ["Actions", `${base}/actions`],
      ["Pull requests", `${base}/pulls`],
      ["Intake JSON", `${base}/blob/main/intake/records/${record.intakeId}.json`],
      ["Contributing", `${base}/blob/main/CONTRIBUTING.md`],
    ]
      .map(
        ([label, url]) =>
          `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
      )
      .join("");
  } else {
    links.innerHTML =
      '<a href="../intake/records/LP-AI-2026-0142.json">View intake record (local)</a>';
  }

  document.title = `${record.project.name} — Project Hub`;
}

async function loadIntake() {
  try {
    const res = await fetch(INTAKE_DATA_URL);
    if (!res.ok) {
      throw new Error(`Could not load intake data (${res.status})`);
    }
    const record = await res.json();
    render(record);
  } catch (err) {
    renderError(
      `${err.message}. Ensure docs/data contains the intake record (see README).`
    );
  }
}

loadIntake();
