/**
 * Interactive Bilingual Web Resume — Core Application Logic
 * Fixed 2-Column A4 Layout (col-span-7 left / col-span-5 right)
 * 5 Core Functions: initApp, updateDocumentMeta, renderResume, toggleLanguage, exportToPDF
 */

let currentLang = "en";

// Inline SVG Icon Library (crisp vector icons for Profile Info & every Tech Stack item)
const ICONS = {
  // Profile Info
  mail: '<path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="m22 7-10 6L2 7"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  location: '<path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  available: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>',
  language: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',

  // Programming Languages
  php: '<ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M7.5 14v-4h2a1.3 1.3 0 0 1 0 2.6h-2M13.5 14v-4h2a1.3 1.3 0 0 1 0 2.6h-2"/>',
  javascript: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M10.5 8v6.2a1.6 1.6 0 0 1-1.6 1.6H7.8M16.5 10.2c-.3-.7-1-1-1.9-1-1 0-1.7.5-1.7 1.3 0 1.8 3.8 1 3.8 3.1 0 1-.8 1.6-2 1.6-1 0-1.8-.4-2.1-1.2"/>',
  html5: '<path d="M4 3l1.6 16.5L12 21l6.4-1.5L20 3H4z"/><path d="M8.2 7.8h7.6l-.4 3.8H8.8l.3 3.4L12 16l2.9-1 .2-2"/>',
  css3: '<path d="M4 3l1.6 16.5L12 21l6.4-1.5L20 3H4z"/><path d="M8.2 8h7.6l-.9 7.5L12 16.5l-2.9-1-.2-2"/>',
  python: '<path d="M12 3c-3 0-4 1.4-4 3v2h4v1H6c-1.5 0-3 1-3 3.2S4.4 15.5 6 15.5h2v-2c0-1.4 1-2.5 2.5-2.5h4c1.4 0 2.5-1 2.5-2.5V6c0-1.6-1.5-3-5-3z"/><path d="M12 21c3 0 4-1.4 4-3v-2h-4v-1h6c1.5 0 3-1 3-3.2S19.6 8.5 18 8.5h-2v2c0 1.4-1 2.5-2.5 2.5h-4c-1.4 0-2.5 1-2.5 2.5V18c0 1.6 1.5 3 5 3z"/>',
  sql: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
  appsscript: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M10 13l-2 2 2 2M14 13l2 2-2 2"/>',
  c: '<path d="M12 2 20 6.5v11L12 22l-8-4.5v-11L12 2z"/><path d="M15.2 9.4a4.2 4.2 0 1 0 0 5.2"/>',
  cpp: '<path d="M12 2 20 6.5v11L12 22l-8-4.5v-11L12 2z"/><path d="M11.6 9.5a3 3 0 1 0 0 5M14.2 10.5v3M12.7 12h3M18.2 10.5v3M16.7 12h3"/>',

  // Databases
  mysql: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
  mariadb: '<path d="M3 16c2.5-6 6-9 11-9 2.5 0 4.5 1 6 2.5-1.5 1-2.5 2-3.5 4.5 1.5 0 3 .5 4.5 1.5-2.5 2-5.5 3-9.5 3C7.5 18.5 5 17.5 3 16z"/><circle cx="15" cy="11" r=".8" fill="currentColor" stroke="none"/>',
  supabase: '<path d="M13 2L4 14h7l-1 8 10-12h-7l1-8z"/>',
  firebase: '<path d="M6 17 8.5 4l3.5 6 2-3 4 10-6 4-6-4z"/>',
  cloudflare: '<path d="M6.5 17h11.2a3.3 3.3 0 0 0 .5-6.5A5.5 5.5 0 0 0 7.6 9.3 3.9 3.9 0 0 0 6.5 17z"/>',
  sheets: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 14h16M10 9v12"/>',

  // Tools & Frameworks
  react: '<circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>',
  tailwind: '<path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"/>',
  bootstrap: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 8h3.8a2 2 0 0 1 0 4H9V8zm0 4h4.2a2 2 0 0 1 0 4H9v-4z"/>',
  wordpress: '<circle cx="12" cy="12" r="9.5"/><path d="M5.3 9.2 8.8 19M12 10.5l3 8.5M18.6 9.6c.4 1.8-.3 4.3-1.6 7.4M4 9.2h3.5M10.2 10.5h3.6"/>',
  ionic: '<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="9"/><circle cx="18.3" cy="5.7" r="1.7" fill="currentColor" stroke="none"/>',
  chartjs: '<path d="M4 20h16M7 16v-4M12 16V8M17 16v-7"/>',
  websocket: '<path d="M17 7h3v3M20 7l-6 6M7 17H4v-3M4 17l6-6M8 7l8 10"/>',
  oauth: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  facebook: '<circle cx="12" cy="12" r="9.5"/><path d="M13 21.5v-8h2.6l.4-3h-3V8.7c0-.9.3-1.5 1.5-1.5h1.5V4.5h-2.3c-2.2 0-3.7 1.3-3.7 3.8v2.2H7.5v3H10v8"/>',
  lineoa: '<path d="M20.5 11.2c0-4.2-3.8-7.7-8.5-7.7S3.5 7 3.5 11.2c0 3.8 3.1 6.9 7.3 7.6.3.1.6.2.7.5.1.2.1.6 0 .9l-.2 1.2c-.1.3-.2 1.1 1 .6 1.3-.6 6.8-4 8.2-7.3.4-.9.5-1.7.5-2.5z"/><path d="M8.2 9.8v3.4h2M11.8 9.8v3.4M13.6 13.2V9.8l2.2 3.4V9.8"/>',
  arduino: '<circle cx="8" cy="12" r="4.5"/><circle cx="16" cy="12" r="4.5"/><path d="M6.5 12h3M14.5 12h3M16 10.5v3"/>',
  kicad: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8v8M8 12l4-4M10 10l3.5 6M16 10v6"/><circle cx="16" cy="7.5" r=".8" fill="currentColor" stroke="none"/>',
  easyeda: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><circle cx="12" cy="12" r="2"/>',
  git: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><path d="M6 8.2v7.6M18 8.2c0 4-12 2-12 7.6"/>',
  docker: '<rect x="3" y="10" width="3.5" height="3.2"/><rect x="7.5" y="10" width="3.5" height="3.2"/><rect x="12" y="10" width="3.5" height="3.2"/><rect x="7.5" y="6" width="3.5" height="3.2"/><rect x="12" y="6" width="3.5" height="3.2"/><path d="M2 14.8h18.5c-.9 3.8-3.8 5.2-8.8 5.2-4.8 0-8.6-1.5-9.7-5.2z"/>',
  linux: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  postman: '<circle cx="12" cy="12" r="9"/><path d="M7.5 12h9M12 7.5l4.5 4.5-4.5 4.5"/>',
  ngrok: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a12 12 0 0 1 0 18M12 3a12 12 0 0 0 0 18"/>',
  colab: '<path d="M7 8a4 4 0 1 0 0 8M17 8a4 4 0 1 1 0 8M9.5 12h5"/>',
  appsheet: '<path d="M12 3L3 8l9 5 9-5-9-5z"/><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5"/>',
  certificate: '<circle cx="12" cy="8" r="5.5"/><path d="M8.5 13 7 22l5-2.6L17 22l-1.5-9"/>',

  // Fallback
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
};

function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHref(url) {
  const trimmed = String(url ?? "").trim();
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) {
    return escapeHTML(trimmed);
  }
  return "";
}

function renderIcon(name, className = "w-3.5 h-3.5 text-light-primary shrink-0") {
  const path = ICONS[name] || ICONS.code;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function buildSectionHeading(title, id) {
  return `
    <div class="pb-gutter-xs border-b border-accent">
      <h2 id="${id}" class="font-headline text-title-lg text-light-primary uppercase">
        ${escapeHTML(title)}
      </h2>
    </div>`;
}

// LEFT COLUMN: Identity, Profile Info, Work Experience, Education
function buildLeftColumn(d) {
  const headerHTML = `
    <header class="flex flex-col gap-gutter-xs pb-gutter-md border-b border-accent">
      <h1 class="font-display text-display-lg text-light-primary uppercase text-balance">
        ${escapeHTML(d.name)}
      </h1>
      <p class="font-headline text-headline-md font-bold text-light-secondary uppercase">
        ${escapeHTML(d.headline)}
      </p>
    </header>`;

  const profileRowsHTML = d.profileInfo
    .map((item) => {
      const href = safeHref(item.href);
      const isExternal = /^https?:\/\//i.test(item.href);
      const valueHTML = href
        ? `<a href="${href}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ""} class="font-body text-body-md text-light-on-surface-variant hover:underline min-w-0 break-words">${escapeHTML(item.value)}</a>`
        : `<span class="font-body text-body-md text-light-on-surface-variant text-pretty min-w-0 break-words">${escapeHTML(item.value)}</span>`;

      return `
        <li class="profile-row">
          <span class="text-light-primary inline-flex items-center self-center">${renderIcon(item.icon, "w-3.5 h-3.5 text-light-primary shrink-0")}</span>
          <span class="font-title text-title-md text-light-on-surface">${escapeHTML(item.label)}</span>
          <span class="font-title text-title-md text-light-on-surface">:</span>
          ${valueHTML}
        </li>`;
    })
    .join("");

  const profileSectionHTML = `
    <section aria-labelledby="heading-profile" class="resume-section flex flex-col gap-[10px]">
      ${buildSectionHeading(d.sections.profileInfo, "heading-profile")}
      <ul class="flex flex-col gap-[6px]">
        ${profileRowsHTML}
      </ul>
    </section>`;

  const experienceItemsHTML = d.experience
    .map((job) => {
      const hasPeriod = Boolean(job.period && String(job.period).trim());
      const logoHTML = job.logo
        ? `<div class="w-8 h-8 flex items-center justify-center shrink-0 mt-0.5"><img src="${escapeHTML(job.logo)}" alt="${escapeHTML(job.org)} logo" class="max-w-full max-h-full object-contain block" /></div>`
        : `<span class="mt-[7px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true"></span>`;

      if (hasPeriod) {
        return `
          <article class="resume-item timeline-row">
            <div class="flex items-center gap-gutter-xs">
              <span class="font-label text-label-md text-light-primary tabular-nums whitespace-nowrap">${escapeHTML(job.period.trim())}</span>
              <span class="flex-1 h-px bg-accent" aria-hidden="true"></span>
            </div>
            <div class="flex items-start gap-2.5 min-w-0">
              ${logoHTML}
              <div class="flex flex-col gap-gutter-xs min-w-0">
                <h3 class="font-title text-title-md text-light-on-surface">${escapeHTML(job.org)} (${escapeHTML(job.role)})</h3>
                <p class="font-body text-body-md text-light-on-surface-variant text-pretty">${escapeHTML(job.description)}</p>
              </div>
            </div>
          </article>`;
      }

      return `
        <article class="resume-item flex items-start gap-2.5">
          ${logoHTML}
          <div class="flex flex-col gap-gutter-xs min-w-0">
            <h3 class="font-title text-title-md text-light-on-surface">${escapeHTML(job.org)} (${escapeHTML(job.role)})</h3>
            <p class="font-body text-body-md text-light-on-surface-variant text-pretty">${escapeHTML(job.description)}</p>
          </div>
        </article>`;
    })
    .join("");

  const experienceSectionHTML = `
    <section aria-labelledby="heading-experience" class="resume-section flex flex-col gap-[10px]">
      ${buildSectionHeading(d.sections.experience, "heading-experience")}
      <div class="flex flex-col gap-[16px]">
        ${experienceItemsHTML}
      </div>
    </section>`;

  const eduLogoHTML = d.education.logo
    ? `<div class="w-11 h-11 flex items-center justify-center shrink-0 mt-0.5"><img src="${escapeHTML(d.education.logo)}" alt="${escapeHTML(d.education.institution)} logo" class="max-w-full max-h-full object-contain block" /></div>`
    : "";

  const educationItemsHTML = d.education.degrees
    .map((deg) => {
      const hasPeriod = Boolean(deg.period && String(deg.period).trim());
      if (hasPeriod) {
        return `
          <li class="resume-item flex flex-col gap-0.5">
            <span class="font-title text-title-md text-light-on-surface">${escapeHTML(deg.level)} — ${escapeHTML(deg.major)}</span>
            <span class="font-label text-label-md text-light-secondary tabular-nums">${escapeHTML(deg.period.trim())}</span>
          </li>`;
      }

      return `
        <li class="resume-item flex items-start gap-2">
          <span class="mt-[7px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true"></span>
          <span class="font-title text-title-md text-light-on-surface">${escapeHTML(deg.level)} — ${escapeHTML(deg.major)}</span>
        </li>`;
    })
    .join("");

  const educationSectionHTML = `
    <section aria-labelledby="heading-education" class="resume-section flex flex-col gap-[10px]">
      ${buildSectionHeading(d.sections.education, "heading-education")}
      <div class="resume-item flex items-start gap-3">
        ${eduLogoHTML}
        <div class="flex flex-col gap-1.5 min-w-0">
          <h3 class="font-title text-title-md text-light-primary">${escapeHTML(d.education.institution)}</h3>
          <ul class="flex flex-col gap-1.5">
            ${educationItemsHTML}
          </ul>
        </div>
      </div>
    </section>`;

  const certs = Array.isArray(d.certifications) ? d.certifications : [];
  const certificationsSectionHTML = certs.length
    ? `
    <section aria-labelledby="heading-certifications" class="resume-section flex flex-col gap-[10px]">
      ${buildSectionHeading(d.sections.certifications, "heading-certifications")}
      <ul class="flex flex-col gap-2">
        ${certs
          .map(
            (cert) => `
          <li class="resume-item flex items-start gap-2.5">
            <span class="mt-0.5 text-accent inline-flex items-center shrink-0">${renderIcon("certificate", "w-4 h-4 text-accent shrink-0")}</span>
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="font-title text-title-md text-light-on-surface">${escapeHTML(cert.title)}${cert.period ? ` <span class="font-label text-label-md font-normal text-light-secondary">(${escapeHTML(cert.period)})</span>` : ""}</span>
              <span class="font-body text-body-md text-light-on-surface-variant">${escapeHTML(cert.issuer)}</span>
            </div>
          </li>`
          )
          .join("")}
      </ul>
    </section>`
    : "";

  return `
    <div class="col-span-7 min-w-0 flex flex-col gap-[24px]">
      ${headerHTML}
      ${profileSectionHTML}
      ${experienceSectionHTML}
      ${educationSectionHTML}
      ${certificationsSectionHTML}
    </div>`;
}

// Flatten grouped skill arrays into borderless icon + name items
function buildFlatSkillPillsHTML(groups) {
  const allItems = groups.flatMap((group) => group.items || []);
  return allItems
    .map(
      (skill) => `
      <span class="skill-pill inline-flex items-center gap-1 text-light-on-surface">
        ${renderIcon(skill.icon, "w-3.5 h-3.5 text-light-primary shrink-0")}
        <span class="font-label text-[11.5px] leading-[15px] font-medium text-light-on-surface">${escapeHTML(skill.name)}</span>
      </span>`
    )
    .join("");
}

// RIGHT COLUMN: Portrait Photo, Tech Stack (icon + name), Collection Systems
function buildRightColumn(d) {
  const photoHTML = `
    <div class="border border-accent p-gutter-xs bg-light-surface-container-lowest">
      <img
        src="assets/profile.jpg"
        alt="${escapeHTML(d.photoAlt)}"
        class="w-full h-[270px] object-cover object-[50%_46%] block"
      />
    </div>`;

  const languagesHTML = `
    <section aria-labelledby="heading-languages" class="resume-section flex flex-col gap-[9px]">
      ${buildSectionHeading(d.sections.languages, "heading-languages")}
      <div class="flex flex-wrap gap-x-3.5 gap-y-[8px]">
        ${buildFlatSkillPillsHTML(d.skillGroups.languages)}
      </div>
    </section>`;

  const databasesHTML = `
    <section aria-labelledby="heading-databases" class="resume-section flex flex-col gap-[9px]">
      ${buildSectionHeading(d.sections.databases, "heading-databases")}
      <div class="flex flex-wrap gap-x-3.5 gap-y-[8px]">
        ${buildFlatSkillPillsHTML(d.skillGroups.databases)}
      </div>
    </section>`;

  const toolsHTML = `
    <section aria-labelledby="heading-tools" class="resume-section flex flex-col gap-[9px]">
      ${buildSectionHeading(d.sections.tools, "heading-tools")}
      <div class="flex flex-wrap gap-x-3.5 gap-y-[8px]">
        ${buildFlatSkillPillsHTML(d.skillGroups.tools)}
      </div>
    </section>`;

  const systemsItemsHTML = d.projects
    .map((proj) => {
      const href = safeHref(proj.url);
      const titleHTML = href
        ? `<a href="${href}" target="_blank" rel="noopener noreferrer" class="font-title text-[11.5px] font-bold leading-[14.5px] text-light-on-surface hover:underline">${escapeHTML(proj.title)}</a>`
        : `<span class="font-title text-[11.5px] font-bold leading-[14.5px] text-light-on-surface">${escapeHTML(proj.title)}</span>`;

      return `
      <li class="resume-item flex items-start gap-gutter-sm">
        <span class="mt-[5px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true"></span>
        <div class="flex flex-col gap-0.5 min-w-0">
          ${titleHTML}
          <span class="font-body text-[11px] leading-[15px] text-light-on-surface-variant text-pretty">${escapeHTML(proj.compact || proj.description)}</span>
        </div>
      </li>`;
    })
    .join("");

  const systemsHTML = `
    <section aria-labelledby="heading-systems" class="resume-section flex flex-col gap-[9px]">
      ${buildSectionHeading(d.sections.projects, "heading-systems")}
      <ul class="flex flex-col gap-[8px]">
        ${systemsItemsHTML}
      </ul>
    </section>`;

  return `
    <aside class="col-span-5 min-w-0 flex flex-col gap-[18px]">
      ${photoHTML}
      ${languagesHTML}
      ${databasesHTML}
      ${toolsHTML}
      ${systemsHTML}
    </aside>`;
}

// 1. Initialize app and check ?lang= URL parameter (defaults to "en")
function initApp() {
  const queryParams = new URLSearchParams(window.location.search);
  const paramLang = queryParams.get("lang");
  if (paramLang === "th" || paramLang === "en") {
    currentLang = paramLang;
  } else {
    currentLang = "en";
  }

  updateDocumentMeta(currentLang);
  renderResume(currentLang);
}

// 2. Update <html lang>, page title, and Action Header TH/ENG pill toggle state
function updateDocumentMeta(lang) {
  const selectedData = DATA[lang];
  document.documentElement.lang = lang;
  document.title = selectedData.pageTitle;

  const pillTh = document.getElementById("pill-th");
  const pillEng = document.getElementById("pill-eng");
  if (pillTh && pillEng) {
    if (lang === "th") {
      pillTh.className = "font-header-label text-label-sm px-gutter-xs rounded-full bg-white text-[#001236] font-bold";
      pillEng.className = "font-header-label text-label-sm px-gutter-xs rounded-full text-[#7D8FBC]";
    } else {
      pillEng.className = "font-header-label text-label-sm px-gutter-xs rounded-full bg-white text-[#001236] font-bold";
      pillTh.className = "font-header-label text-label-sm px-gutter-xs rounded-full text-[#7D8FBC]";
    }
  }

  const langBtnLabel = document.getElementById("btn-lang-label");
  if (langBtnLabel) {
    langBtnLabel.textContent = selectedData.buttonLabel;
  }

  const pdfBtnLabel = document.getElementById("btn-pdf-label");
  if (pdfBtnLabel) {
    pdfBtnLabel.textContent = selectedData.pdfButtonLabel;
  }
}

// 3. Render fixed 2-column A4 resume HTML into #resume
function renderResume(lang) {
  const d = DATA[lang];
  const container = document.getElementById("resume");
  if (!container) return;

  container.innerHTML = `
    <div class="grid grid-cols-12 gap-gutter-xl items-start">
      ${buildLeftColumn(d)}
      ${buildRightColumn(d)}
    </div>`;

  updateSheetScale();
}

// Keep fixed 794px A4 sheet centered & proportionally scaled on mobile screens
function updateSheetScale() {
  const stage = document.getElementById("sheet-stage");
  const sheet = document.getElementById("resume");
  if (!stage || !sheet || !sheet.style || !stage.style) return;

  const winW = typeof window.innerWidth === "number" && window.innerWidth > 0 ? window.innerWidth : 1024;
  const docW = document.documentElement?.clientWidth || winW;
  const viewportW = Math.min(winW, docW);
  const avail = Math.max(280, viewportW - 24);
  const baseWidth = 794;
  const scale = avail < baseWidth ? avail / baseWidth : 1;
  const rawHeight = sheet.offsetHeight || 1122;

  sheet.style.transform = scale < 1 ? `scale(${scale})` : "";
  stage.style.width = `${Math.round(baseWidth * scale)}px`;
  stage.style.height = `${Math.ceil(rawHeight * scale)}px`;
}

function resetSheetScaleForPrint() {
  const stage = document.getElementById("sheet-stage");
  const sheet = document.getElementById("resume");
  if (sheet && sheet.style) sheet.style.transform = "";
  if (stage && stage.style) {
    stage.style.width = "";
    stage.style.height = "";
  }
}

// 4. Toggle EN <-> TH, sync ?lang= in URL without reload, and re-render
function toggleLanguage() {
  currentLang = currentLang === "en" ? "th" : "en";

  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLang);
    window.history.replaceState({}, "", url.toString());
  } catch (_) {
    // Ignore history API restrictions on file:// origins
  }

  updateDocumentMeta(currentLang);
  renderResume(currentLang);
}

// 5. Export A4 Vector PDF via browser print dialog with clean automatic filename
function exportToPDF() {
  const originalTitle = document.title;
  let restored = false;

  function restoreTitle() {
    if (restored) return;
    restored = true;
    document.title = originalTitle;
    updateSheetScale();
  }

  resetSheetScaleForPrint();
  document.title = DATA[currentLang].pdfFileName;
  window.addEventListener("afterprint", restoreTitle, { once: true });
  window.print();
  // Fallback restore in case a browser does not fire afterprint
  setTimeout(restoreTitle, 1000);
}

// Event Listeners
document.addEventListener("DOMContentLoaded", initApp);
window.addEventListener?.("resize", updateSheetScale);
window.addEventListener?.("beforeprint", resetSheetScaleForPrint);
window.addEventListener?.("afterprint", updateSheetScale);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(updateSheetScale);
}

document.getElementById("btn-lang")?.addEventListener("click", toggleLanguage);
document.getElementById("btn-pdf")?.addEventListener("click", exportToPDF);
