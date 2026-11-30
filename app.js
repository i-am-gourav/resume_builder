/* ==========================================================================
   Resume Builder — Client-Side State, Forms, Drag-and-Drop, Preview & Offline
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "resume_builder_state_v1";

  const SECTION_META = {
    summary: "Summary",
    experience: "Experience",
    education: "Education",
    projects: "Projects",
    skills: "Skills",
    achievements: "Achievements",
    certifications: "Certifications",
    positions: "Positions of Responsibility",
  };

  const DEFAULT_SECTION_ORDER = [
    "summary",
    "experience",
    "education",
    "projects",
    "skills",
    "achievements",
    "certifications",
    "positions",
  ];

  const SKILL_CATEGORIES = {
    technical: "Technical Skills",
    languages: "Programming Languages",
    tools: "Tools & Technologies",
    other: "Other Relevant Skills",
  };

  const SECTION_FIELDS = {
    education: {
      singular: "Education",
      fields: [
        { key: "institution", label: "Institution", type: "text", placeholder: "e.g. Stanford University" },
        { key: "degree", label: "Degree", type: "text", placeholder: "e.g. B.S. / B.Tech" },
        { key: "branch", label: "Branch / Specialization", type: "text", placeholder: "e.g. Computer Science" },
        { key: "score", label: "CGPA / Percentage", type: "text", placeholder: "e.g. 3.85 / 4.0 or 89%" },
        { key: "startYear", label: "Start Year", type: "text", placeholder: "e.g. 2019" },
        { key: "endYear", label: "End Year", type: "text", placeholder: "e.g. 2023 or Present" },
        { key: "description", label: "Description", type: "textarea", full: true, placeholder: "Relevant coursework, honors, thesis..." },
      ],
    },
    experience: {
      singular: "Experience",
      fields: [
        { key: "organization", label: "Organization", type: "text", placeholder: "e.g. Acme Corp" },
        { key: "role", label: "Role", type: "text", placeholder: "e.g. Software Engineer" },
        { key: "startDate", label: "Start Date", type: "text", placeholder: "e.g. Jun 2023" },
        { key: "endDate", label: "End Date", type: "text", placeholder: "e.g. Present" },
        { key: "description", label: "Description / Achievements", type: "textarea", full: true, placeholder: "Use new lines or '- ' for bullet points..." },
      ],
    },
    projects: {
      singular: "Project",
      fields: [
        { key: "name", label: "Project Name", type: "text", placeholder: "e.g. Distributed Task Queue" },
        { key: "technologies", label: "Technologies Used", type: "text", placeholder: "e.g. Go, Redis, Docker" },
        { key: "duration", label: "Project Duration", type: "text", placeholder: "e.g. Jan 2024 – Mar 2024" },
        { key: "link", label: "Project Link", type: "url", placeholder: "https://github.com/user/project" },
        { key: "description", label: "Project Description", type: "textarea", full: true, placeholder: "Describe architecture, impact, and key features..." },
      ],
    },
    achievements: {
      singular: "Achievement",
      fields: [
        { key: "title", label: "Achievement Title", type: "text", full: true, placeholder: "e.g. Winner, National Hackathon 2024" },
        { key: "description", label: "Achievement Description", type: "textarea", full: true, placeholder: "Brief context and impact..." },
      ],
    },
    certifications: {
      singular: "Certification",
      fields: [
        { key: "name", label: "Certification Name", type: "text", placeholder: "e.g. AWS Certified Solutions Architect" },
        { key: "issuer", label: "Issuing Organization", type: "text", placeholder: "e.g. Amazon Web Services" },
        { key: "date", label: "Date", type: "text", placeholder: "e.g. Aug 2024" },
      ],
    },
    positions: {
      singular: "Position",
      fields: [
        { key: "position", label: "Position", type: "text", placeholder: "e.g. Technical Lead" },
        { key: "organization", label: "Organization", type: "text", placeholder: "e.g. Open Source Club" },
        { key: "duration", label: "Duration", type: "text", placeholder: "e.g. 2022 – 2023" },
        { key: "description", label: "Description", type: "textarea", full: true, placeholder: "Key responsibilities and initiatives led..." },
      ],
    },
  };

  function createEmptyState() {
    return {
      personal: {
        fullName: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        github: "",
        portfolio: "",
        summary: "",
      },
      education: [],
      experience: [],
      projects: [],
      skills: {
        technical: [],
        languages: [],
        tools: [],
        other: [],
      },
      achievements: [],
      certifications: [],
      positions: [],
      template: "modern",
      sectionOrder: [...DEFAULT_SECTION_ORDER],
    };
  }

  function createSampleState() {
    return {
      personal: {
        fullName: "Alex Morgan",
        title: "Senior Full-Stack Software Engineer",
        email: "alex.morgan@example.com",
        phone: "+1 (415) 555-0192",
        location: "San Francisco, CA",
        linkedin: "https://linkedin.com/in/alexmorgan",
        github: "https://github.com/alexmorgan",
        portfolio: "https://alexmorgan.dev",
        summary:
          "Product-focused software engineer with 5+ years of experience designing resilient web applications and distributed backend services. Passionate about clean architecture, developer tooling, and accessible user interfaces.",
      },
      education: [
        {
          institution: "University of California, Berkeley",
          degree: "Bachelor of Science",
          branch: "Electrical Engineering & Computer Sciences",
          startYear: "2016",
          endYear: "2020",
          score: "3.87 / 4.0",
          description: "Relevant Coursework: Distributed Systems, Operating Systems, Algorithms, Database Internals.",
        },
      ],
      experience: [
        {
          organization: "Northstar Cloud Systems",
          role: "Senior Software Engineer",
          startDate: "Mar 2023",
          endDate: "Present",
          description:
            "- Architected a real-time telemetry ingestion pipeline processing 120k+ events/sec with 99.98% uptime.\n- Reduced dashboard p95 query latency by 48% through query batching and edge caching.\n- Mentored 4 junior engineers and led bi-weekly frontend architecture reviews.",
        },
        {
          organization: "BrightPath Analytics",
          role: "Software Engineer",
          startDate: "Jul 2020",
          endDate: "Feb 2023",
          description:
            "- Built self-serve customer reporting workflows in TypeScript and React serving 15,000+ monthly active users.\n- Automated CI/CD release checks, cutting deployment rollback incidents by 60%.",
        },
      ],
      projects: [
        {
          name: "DocuFlow Offline",
          technologies: "TypeScript, Service Workers, IndexedDB",
          duration: "Jan 2024 – Apr 2024",
          link: "https://github.com/alexmorgan/docuflow",
          description:
            "- Built a zero-backend collaborative markdown editor with conflict-free local storage and instant PDF print export.",
        },
        {
          name: "GoPulse",
          technologies: "Go, PostgreSQL, Docker",
          duration: "Aug 2023 – Nov 2023",
          link: "https://github.com/alexmorgan/gopulse",
          description:
            "- Lightweight uptime and latency monitor with configurable webhook alerts and Prometheus metrics.",
        },
      ],
      skills: {
        technical: ["System Design", "REST & GraphQL APIs", "Microservices", "Web Accessibility (WCAG)"],
        languages: ["TypeScript", "JavaScript", "Python", "Go", "SQL"],
        tools: ["React", "Node.js", "PostgreSQL", "Redis", "Docker", "Git"],
        other: ["Technical Writing", "Agile Delivery", "Mentoring"],
      },
      achievements: [
        {
          title: "1st Place — Cloud Native Hackathon 2023",
          description: "Built an automated Kubernetes cost-anomaly detector in 36 hours among 90+ competing teams.",
        },
      ],
      certifications: [
        {
          name: "AWS Certified Solutions Architect – Associate",
          issuer: "Amazon Web Services",
          date: "Nov 2023",
        },
      ],
      positions: [
        {
          position: "Open Source Maintainer",
          organization: "Bay Area Web Guild",
          duration: "2021 – Present",
          description: "Organize monthly lightning talks and maintain community starter templates for accessible web apps.",
        },
      ],
      template: "modern",
      sectionOrder: [...DEFAULT_SECTION_ORDER],
    };
  }

  let state = loadFromLocalStorage() || createEmptyState();
  let zoomLevel = 1;
  let draggedSectionKey = null;
  let toastTimer = null;

  // DOM References
  const previewEl = document.getElementById("resume-preview");
  const previewViewportEl = document.getElementById("preview-viewport");
  const scaleWrapperEl = document.getElementById("preview-scale-wrapper");
  const zoomLabelEl = document.getElementById("zoom-label");
  const orderListEl = document.getElementById("section-order-list");
  const toastEl = document.getElementById("toast");
  const fileInputEl = document.getElementById("file-load-json");

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^mailto:/i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function displayUrl(url) {
    return String(url || "")
      .trim()
      .replace(/^https?:\/\/(www\.)?/i, "")
      .replace(/\/$/, "");
  }

  function showToast(message, isError = false) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.toggle("toast-error", isError);
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota or private mode errors
    }
  }

  function loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (_) {
      return null;
    }
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      throw new Error("Invalid resume JSON format.");
    }

    const base = createEmptyState();

    // Personal
    if (raw.personal && typeof raw.personal === "object") {
      for (const key of Object.keys(base.personal)) {
        if (typeof raw.personal[key] === "string") {
          base.personal[key] = raw.personal[key];
        }
      }
    }

    // Repeatable array sections
    for (const sec of Object.keys(SECTION_FIELDS)) {
      if (Array.isArray(raw[sec])) {
        const validKeys = SECTION_FIELDS[sec].fields.map((f) => f.key);
        base[sec] = raw[sec]
          .filter((item) => item && typeof item === "object")
          .map((item) => {
            const clean = {};
            for (const k of validKeys) {
              clean[k] = typeof item[k] === "string" ? item[k] : "";
            }
            return clean;
          });
      }
    }

    // Skills
    if (raw.skills && typeof raw.skills === "object") {
      for (const cat of Object.keys(SKILL_CATEGORIES)) {
        if (Array.isArray(raw.skills[cat])) {
          base.skills[cat] = raw.skills[cat]
            .filter((s) => typeof s === "string" && s.trim() !== "")
            .map((s) => s.trim());
        }
      }
    }

    // Template
    if (["modern", "ats", "creative"].includes(raw.template)) {
      base.template = raw.template;
    }

    // Section Order
    if (Array.isArray(raw.sectionOrder)) {
      const seen = new Set();
      const cleanedOrder = [];
      for (const key of raw.sectionOrder) {
        if (DEFAULT_SECTION_ORDER.includes(key) && !seen.has(key)) {
          seen.add(key);
          cleanedOrder.push(key);
        }
      }
      for (const key of DEFAULT_SECTION_ORDER) {
        if (!seen.has(key)) cleanedOrder.push(key);
      }
      base.sectionOrder = cleanedOrder;
    }

    return base;
  }

  /* --------------------------------------------------------------------------
     Form Synchronization & Dynamic Sections
     -------------------------------------------------------------------------- */
  function syncPersonalInputs() {
    document.querySelectorAll("[data-personal]").forEach((el) => {
      const key = el.getAttribute("data-personal");
      el.value = state.personal[key] || "";
    });
  }

  function syncTemplateRadios() {
    document.querySelectorAll('input[name="template"]').forEach((radio) => {
      radio.checked = radio.value === state.template;
    });
  }

  function renderSectionOrderList() {
    orderListEl.innerHTML = "";
    state.sectionOrder.forEach((secKey, idx) => {
      const li = document.createElement("li");
      li.className = "order-item";
      li.draggable = true;
      li.dataset.section = secKey;

      li.innerHTML = `
        <div class="order-item-left">
          <span class="drag-handle" aria-hidden="true">⋮⋮</span>
          <span class="order-label">${escapeHtml(SECTION_META[secKey])}</span>
        </div>
        <div class="order-arrows">
          <button type="button" class="order-arrow-btn" data-move="up" data-index="${idx}" title="Move up" aria-label="Move ${escapeHtml(SECTION_META[secKey])} up" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="order-arrow-btn" data-move="down" data-index="${idx}" title="Move down" aria-label="Move ${escapeHtml(SECTION_META[secKey])} down" ${idx === state.sectionOrder.length - 1 ? "disabled" : ""}>↓</button>
        </div>
      `;

      // Native HTML5 Drag & Drop
      li.addEventListener("dragstart", (e) => {
        draggedSectionKey = secKey;
        li.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", secKey);
        }
      });

      li.addEventListener("dragend", () => {
        draggedSectionKey = null;
        li.classList.remove("dragging");
        orderListEl.querySelectorAll(".order-item").forEach((item) => item.classList.remove("drag-over"));
      });

      li.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (draggedSectionKey && draggedSectionKey !== secKey) {
          li.classList.add("drag-over");
        }
      });

      li.addEventListener("dragleave", () => {
        li.classList.remove("drag-over");
      });

      li.addEventListener("drop", (e) => {
        e.preventDefault();
        li.classList.remove("drag-over");
        const sourceKey = draggedSectionKey || (e.dataTransfer && e.dataTransfer.getData("text/plain"));
        if (!sourceKey || sourceKey === secKey) return;

        const fromIdx = state.sectionOrder.indexOf(sourceKey);
        const toIdx = state.sectionOrder.indexOf(secKey);
        if (fromIdx === -1 || toIdx === -1) return;

        const updated = [...state.sectionOrder];
        const [moved] = updated.splice(fromIdx, 1);
        updated.splice(toIdx, 0, moved);
        state.sectionOrder = updated;

        saveToLocalStorage();
        renderSectionOrderList();
        renderPreview();
      });

      orderListEl.appendChild(li);
    });
  }

  function renderRepeatableSection(sectionKey) {
    const container = document.getElementById(`list-${sectionKey}`);
    const config = SECTION_FIELDS[sectionKey];
    const items = state[sectionKey];

    container.innerHTML = "";

    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "entries-empty";
      empty.textContent = `No ${config.singular.toLowerCase()} entries yet. Click "+ Add ${config.singular}" to add one.`;
      container.appendChild(empty);
      return;
    }

    items.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "entry-card";

      const header = document.createElement("div");
      header.className = "entry-card-header";
      header.innerHTML = `
        <span class="entry-index">${escapeHtml(config.singular)} #${index + 1}</span>
        <button type="button" class="btn btn-xs btn-danger-ghost" data-remove-entry="${sectionKey}" data-index="${index}">Remove</button>
      `;
      card.appendChild(header);

      const grid = document.createElement("div");
      grid.className = "form-grid";

      config.fields.forEach((field) => {
        const fieldWrap = document.createElement("div");
        fieldWrap.className = `form-field${field.full ? " form-field-full" : ""}`;

        const inputId = `${sectionKey}-${index}-${field.key}`;
        const label = document.createElement("label");
        label.setAttribute("for", inputId);
        label.textContent = field.label;

        let input;
        if (field.type === "textarea") {
          input = document.createElement("textarea");
          input.rows = 3;
        } else {
          input = document.createElement("input");
          input.type = field.type;
        }

        input.id = inputId;
        input.placeholder = field.placeholder || "";
        input.value = item[field.key] || "";
        input.addEventListener("input", (e) => {
          state[sectionKey][index][field.key] = e.target.value;
          saveToLocalStorage();
          renderPreview();
        });

        fieldWrap.appendChild(label);
        fieldWrap.appendChild(input);
        grid.appendChild(fieldWrap);
      });

      card.appendChild(grid);
      container.appendChild(card);
    });
  }

  function renderAllRepeatableSections() {
    Object.keys(SECTION_FIELDS).forEach(renderRepeatableSection);
  }

  function renderSkillTags(category) {
    const container = document.getElementById(`skill-tags-${category}`);
    const list = state.skills[category] || [];
    container.innerHTML = "";

    list.forEach((skill, index) => {
      const tag = document.createElement("span");
      tag.className = "skill-tag";
      tag.innerHTML = `
        <span>${escapeHtml(skill)}</span>
        <button type="button" aria-label="Remove ${escapeHtml(skill)}" data-remove-skill="${category}" data-index="${index}">&times;</button>
      `;
      container.appendChild(tag);
    });
  }

  function renderAllSkills() {
    Object.keys(SKILL_CATEGORIES).forEach(renderSkillTags);
  }

  function addSkillsFromInput(category) {
    const input = document.getElementById(`skill-input-${category}`);
    const raw = input.value.trim();
    if (!raw) return;

    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const existingLower = new Set(state.skills[category].map((s) => s.toLowerCase()));
    parts.forEach((p) => {
      if (!existingLower.has(p.toLowerCase())) {
        state.skills[category].push(p);
        existingLower.add(p.toLowerCase());
      }
    });

    input.value = "";
    saveToLocalStorage();
    renderSkillTags(category);
    renderPreview();
  }

  function renderAllForms() {
    syncPersonalInputs();
    syncTemplateRadios();
    renderSectionOrderList();
    renderAllRepeatableSections();
    renderAllSkills();
  }

  /* --------------------------------------------------------------------------
     Live A4 Resume Preview Renderer
     -------------------------------------------------------------------------- */
  function renderDescription(text) {
    const trimmed = String(text || "").trim();
    if (!trimmed) return "";

    const lines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const hasBullets = lines.some((l) => /^[-*•]\s+/.test(l));
    if (hasBullets || lines.length > 1) {
      const itemsHtml = lines
        .map((line) => `<li>${escapeHtml(line.replace(/^[-*•]\s+/, ""))}</li>`)
        .join("");
      return `<ul class="res-bullets">${itemsHtml}</ul>`;
    }

    return `<p class="res-entry-desc">${escapeHtml(trimmed)}</p>`;
  }

  function formatRange(start, end) {
    const s = String(start || "").trim();
    const e = String(end || "").trim();
    if (s && e) return `${s} – ${e}`;
    return s || e;
  }

  function hasAnyEntryContent(obj) {
    return Object.values(obj).some((v) => String(v || "").trim() !== "");
  }

  function renderHeaderHtml() {
    const p = state.personal;
    const contactItems = [];

    if (p.email.trim()) {
      const email = p.email.trim();
      contactItems.push(`<span class="res-contact-item"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></span>`);
    }
    if (p.phone.trim()) {
      contactItems.push(`<span class="res-contact-item">${escapeHtml(p.phone.trim())}</span>`);
    }
    if (p.location.trim()) {
      contactItems.push(`<span class="res-contact-item">${escapeHtml(p.location.trim())}</span>`);
    }
    if (p.linkedin.trim()) {
      const href = sanitizeUrl(p.linkedin);
      contactItems.push(`<span class="res-contact-item"><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(displayUrl(p.linkedin))}</a></span>`);
    }
    if (p.github.trim()) {
      const href = sanitizeUrl(p.github);
      contactItems.push(`<span class="res-contact-item"><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(displayUrl(p.github))}</a></span>`);
    }
    if (p.portfolio.trim()) {
      const href = sanitizeUrl(p.portfolio);
      contactItems.push(`<span class="res-contact-item"><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(displayUrl(p.portfolio))}</a></span>`);
    }

    const hasHeader = p.fullName.trim() || p.title.trim() || contactItems.length > 0;
    if (!hasHeader) return "";

    return `
      <header class="res-header">
        ${p.fullName.trim() ? `<h1 class="res-name">${escapeHtml(p.fullName.trim())}</h1>` : ""}
        ${p.title.trim() ? `<p class="res-title">${escapeHtml(p.title.trim())}</p>` : ""}
        ${contactItems.length ? `<div class="res-contact">${contactItems.join("")}</div>` : ""}
      </header>
    `;
  }

  function renderSectionHtml(sectionKey) {
    switch (sectionKey) {
      case "summary": {
        const text = state.personal.summary.trim();
        if (!text) return "";
        return `
          <section class="res-section">
            <h2 class="res-section-title">Professional Summary</h2>
            <p class="res-summary">${escapeHtml(text)}</p>
          </section>
        `;
      }

      case "education": {
        const items = state.education.filter(hasAnyEntryContent);
        if (!items.length) return "";
        const html = items
          .map((ed) => {
            const degreeLine = [ed.degree.trim(), ed.branch.trim()].filter(Boolean).join(" — ");
            const dateRange = formatRange(ed.startYear, ed.endYear);
            const score = ed.score.trim();
            return `
              <div class="res-entry">
                <div class="res-entry-top">
                  <span class="res-entry-heading">${escapeHtml(ed.institution.trim() || degreeLine)}</span>
                  ${dateRange ? `<span class="res-entry-date">${escapeHtml(dateRange)}</span>` : ""}
                </div>
                ${
                  (ed.institution.trim() && degreeLine) || score
                    ? `<div class="res-entry-sub">
                        <span class="res-entry-org">${ed.institution.trim() ? escapeHtml(degreeLine) : ""}</span>
                        ${score ? `<span class="res-entry-meta">${escapeHtml(score)}</span>` : ""}
                      </div>`
                    : ""
                }
                ${renderDescription(ed.description)}
              </div>
            `;
          })
          .join("");
        return `
          <section class="res-section">
            <h2 class="res-section-title">Education</h2>
            ${html}
          </section>
        `;
      }

      case "experience": {
        const items = state.experience.filter(hasAnyEntryContent);
        if (!items.length) return "";
        const html = items
          .map((exp) => {
            const dateRange = formatRange(exp.startDate, exp.endDate);
            return `
              <div class="res-entry">
                <div class="res-entry-top">
                  <span class="res-entry-heading">${escapeHtml(exp.role.trim() || exp.organization.trim())}</span>
                  ${dateRange ? `<span class="res-entry-date">${escapeHtml(dateRange)}</span>` : ""}
                </div>
                ${
                  exp.role.trim() && exp.organization.trim()
                    ? `<div class="res-entry-sub"><span class="res-entry-org">${escapeHtml(exp.organization.trim())}</span></div>`
                    : ""
                }
                ${renderDescription(exp.description)}
              </div>
            `;
          })
          .join("");
        return `
          <section class="res-section">
            <h2 class="res-section-title">Experience</h2>
            ${html}
          </section>
        `;
      }

      case "projects": {
        const items = state.projects.filter(hasAnyEntryContent);
        if (!items.length) return "";
        const html = items
          .map((proj) => {
            const linkHref = sanitizeUrl(proj.link);
            return `
              <div class="res-entry">
                <div class="res-entry-top">
                  <span class="res-entry-heading">${escapeHtml(proj.name.trim() || "Project")}</span>
                  ${proj.duration.trim() ? `<span class="res-entry-date">${escapeHtml(proj.duration.trim())}</span>` : ""}
                </div>
                ${
                  proj.technologies.trim() || linkHref
                    ? `<div class="res-entry-sub">
                        <span class="res-entry-org">${escapeHtml(proj.technologies.trim())}</span>
                        ${
                          linkHref
                            ? `<a class="res-entry-link" href="${escapeHtml(linkHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(displayUrl(proj.link))}</a>`
                            : ""
                        }
                      </div>`
                    : ""
                }
                ${renderDescription(proj.description)}
              </div>
            `;
          })
          .join("");
        return `
          <section class="res-section">
            <h2 class="res-section-title">Projects</h2>
            ${html}
          </section>
        `;
      }

      case "skills": {
        const rows = Object.entries(SKILL_CATEGORIES)
          .filter(([cat]) => (state.skills[cat] || []).length > 0)
          .map(
            ([cat, label]) => `
              <div class="res-skill-row">
                <span class="res-skill-cat">${escapeHtml(label)}:</span>
                <span>${escapeHtml(state.skills[cat].join(", "))}</span>
              </div>
            `
          );
        if (!rows.length) return "";
        return `
          <section class="res-section">
            <h2 class="res-section-title">Skills</h2>
            <div class="res-skills-list">${rows.join("")}</div>
          </section>
        `;
      }

      case "achievements": {
        const items = state.achievements.filter(hasAnyEntryContent);
        if (!items.length) return "";
        const html = items
          .map(
            (ach) => `
              <div class="res-entry">
                ${ach.title.trim() ? `<div class="res-entry-top"><span class="res-entry-heading">${escapeHtml(ach.title.trim())}</span></div>` : ""}
                ${renderDescription(ach.description)}
              </div>
            `
          )
          .join("");
        return `
          <section class="res-section">
            <h2 class="res-section-title">Achievements</h2>
            ${html}
          </section>
        `;
      }

      case "certifications": {
        const items = state.certifications.filter(hasAnyEntryContent);
        if (!items.length) return "";
        const html = items
          .map(
            (cert) => `
              <div class="res-entry">
                <div class="res-entry-top">
                  <span class="res-entry-heading">${escapeHtml(cert.name.trim() || cert.issuer.trim())}</span>
                  ${cert.date.trim() ? `<span class="res-entry-date">${escapeHtml(cert.date.trim())}</span>` : ""}
                </div>
                ${
                  cert.name.trim() && cert.issuer.trim()
                    ? `<div class="res-entry-sub"><span class="res-entry-org">${escapeHtml(cert.issuer.trim())}</span></div>`
                    : ""
                }
              </div>
            `
          )
          .join("");
        return `
          <section class="res-section">
            <h2 class="res-section-title">Certifications</h2>
            ${html}
          </section>
        `;
      }

      case "positions": {
        const items = state.positions.filter(hasAnyEntryContent);
        if (!items.length) return "";
        const html = items
          .map(
            (pos) => `
              <div class="res-entry">
                <div class="res-entry-top">
                  <span class="res-entry-heading">${escapeHtml(pos.position.trim() || pos.organization.trim())}</span>
                  ${pos.duration.trim() ? `<span class="res-entry-date">${escapeHtml(pos.duration.trim())}</span>` : ""}
                </div>
                ${
                  pos.position.trim() && pos.organization.trim()
                    ? `<div class="res-entry-sub"><span class="res-entry-org">${escapeHtml(pos.organization.trim())}</span></div>`
                    : ""
                }
                ${renderDescription(pos.description)}
              </div>
            `
          )
          .join("");
        return `
          <section class="res-section">
            <h2 class="res-section-title">Positions of Responsibility</h2>
            ${html}
          </section>
        `;
      }

      default:
        return "";
    }
  }

  function renderPreview() {
    previewEl.className = `resume-sheet template-${state.template}`;

    const headerHtml = renderHeaderHtml();
    const sectionsHtml = state.sectionOrder.map(renderSectionHtml).filter(Boolean).join("");

    if (!headerHtml && !sectionsHtml) {
      previewEl.innerHTML = `
        <div class="resume-empty-state">
          <h3>Your Live A4 Resume Preview</h3>
          <p>Start typing in the form on the left—or click <strong>Load Sample</strong> in the header—to see your resume take shape.</p>
        </div>
      `;
      return;
    }

    previewEl.innerHTML = headerHtml + sectionsHtml;
  }

  /* --------------------------------------------------------------------------
     Preview Zoom Controls
     -------------------------------------------------------------------------- */
  function applyZoom(newZoom) {
    zoomLevel = Math.max(0.45, Math.min(1.3, Number(newZoom.toFixed(2))));
    scaleWrapperEl.style.transform = `scale(${zoomLevel})`;
    // Adjust wrapper height so scrolling stays accurate when scaled down
    const rect = previewEl.getBoundingClientRect();
    if (rect.height > 0) {
      scaleWrapperEl.style.marginBottom = `${(zoomLevel - 1) * previewEl.offsetHeight}px`;
    }
    zoomLabelEl.textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  function fitPreviewToViewport() {
    const availableWidth = previewViewportEl.clientWidth - 48;
    const sheetWidth = previewEl.offsetWidth;
    if (sheetWidth > 0 && availableWidth > 0) {
      const fitScale = Math.min(1, availableWidth / sheetWidth);
      applyZoom(fitScale);
    }
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */
  // Personal inputs
  document.querySelectorAll("[data-personal]").forEach((el) => {
    el.addEventListener("input", (e) => {
      const key = e.target.getAttribute("data-personal");
      state.personal[key] = e.target.value;
      saveToLocalStorage();
      renderPreview();
    });
  });

  // Template radios
  document.querySelectorAll('input[name="template"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.template = e.target.value;
      saveToLocalStorage();
      renderPreview();
    });
  });

  // Add entry buttons
  document.querySelectorAll("[data-add-section]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sectionKey = btn.getAttribute("data-add-section");
      const emptyEntry = {};
      SECTION_FIELDS[sectionKey].fields.forEach((f) => {
        emptyEntry[f.key] = "";
      });
      state[sectionKey].push(emptyEntry);
      saveToLocalStorage();
      renderRepeatableSection(sectionKey);
      renderPreview();
    });
  });

  // Remove entry & skill tag delegation
  document.addEventListener("click", (e) => {
    const removeEntryBtn = e.target.closest("[data-remove-entry]");
    if (removeEntryBtn) {
      const sectionKey = removeEntryBtn.getAttribute("data-remove-entry");
      const idx = Number(removeEntryBtn.getAttribute("data-index"));
      state[sectionKey].splice(idx, 1);
      saveToLocalStorage();
      renderRepeatableSection(sectionKey);
      renderPreview();
      return;
    }

    const addSkillBtn = e.target.closest("[data-add-skill]");
    if (addSkillBtn) {
      addSkillsFromInput(addSkillBtn.getAttribute("data-add-skill"));
      return;
    }

    const removeSkillBtn = e.target.closest("[data-remove-skill]");
    if (removeSkillBtn) {
      const cat = removeSkillBtn.getAttribute("data-remove-skill");
      const idx = Number(removeSkillBtn.getAttribute("data-index"));
      state.skills[cat].splice(idx, 1);
      saveToLocalStorage();
      renderSkillTags(cat);
      renderPreview();
      return;
    }

    const moveBtn = e.target.closest("[data-move]");
    if (moveBtn) {
      const dir = moveBtn.getAttribute("data-move");
      const idx = Number(moveBtn.getAttribute("data-index"));
      const targetIdx = dir === "up" ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= state.sectionOrder.length) return;
      const updated = [...state.sectionOrder];
      [updated[idx], updated[targetIdx]] = [updated[targetIdx], updated[idx]];
      state.sectionOrder = updated;
      saveToLocalStorage();
      renderSectionOrderList();
      renderPreview();
    }
  });

  // Skill inputs Enter key
  Object.keys(SKILL_CATEGORIES).forEach((cat) => {
    const input = document.getElementById(`skill-input-${cat}`);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addSkillsFromInput(cat);
      }
    });
  });

  // Save JSON
  document.getElementById("btn-save-json").addEventListener("click", () => {
    const jsonStr = JSON.stringify(state, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const safeName = (state.personal.fullName.trim() || "resume")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeName || "resume"}-data.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Resume saved as JSON file.");
  });

  // Load JSON
  document.getElementById("btn-load-json").addEventListener("click", () => {
    fileInputEl.value = "";
    fileInputEl.click();
  });

  fileInputEl.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = normalizeState(parsed);
        saveToLocalStorage();
        renderAllForms();
        renderPreview();
        showToast("Resume loaded from JSON.");
      } catch (err) {
        showToast("Invalid JSON file. Please select a valid resume JSON export.", true);
      }
    };
    reader.onerror = () => {
      showToast("Could not read the selected file.", true);
    };
    reader.readAsText(file);
  });

  // Export PDF (Native Browser Print)
  document.getElementById("btn-export-pdf").addEventListener("click", () => {
    const originalTitle = document.title;
    const name = state.personal.fullName.trim();
    if (name) {
      document.title = `${name} - Resume`;
    }
    window.print();
    setTimeout(() => {
      document.title = originalTitle;
    }, 500);
  });

  // Load Sample Data
  document.getElementById("btn-sample").addEventListener("click", () => {
    state = createSampleState();
    saveToLocalStorage();
    renderAllForms();
    renderPreview();
    showToast("Sample resume loaded.");
  });

  // Reset Resume
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!window.confirm("Clear all resume fields and reset to a blank resume?")) return;
    state = createEmptyState();
    saveToLocalStorage();
    renderAllForms();
    renderPreview();
    showToast("Resume reset.");
  });

  // Zoom controls
  document.getElementById("btn-zoom-in").addEventListener("click", () => applyZoom(zoomLevel + 0.1));
  document.getElementById("btn-zoom-out").addEventListener("click", () => applyZoom(zoomLevel - 0.1));
  document.getElementById("btn-zoom-fit").addEventListener("click", fitPreviewToViewport);
  window.addEventListener("resize", () => {
    if (previewViewportEl.clientWidth < previewEl.offsetWidth + 48) {
      fitPreviewToViewport();
    }
  });

  // Register Offline Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Service worker registration requires http/https/localhost; ignore on file://
      });
    });
  }

  // Initial Render
  renderAllForms();
  renderPreview();
  fitPreviewToViewport();
})();
