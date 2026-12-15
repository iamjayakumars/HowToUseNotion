/* ==========================================================================
   How to Use Notion — Interactive Role Explorer & UI Logic
   ========================================================================== */

const GUMROAD_URL = 'https://howtousenotion.gumroad.com/';

const ROLES = {
  students: {
    emoji: '🎓',
    label: 'Students',
    badge: 'Academic OS',
    heading: 'Notion for Students',
    summary:
      'Replace scattered folders and forgotten syllabi with one calm academic hub—connecting lecture notes, exam spaced repetition, and assignment deadlines.',
    ctaLabel: 'Get Student System on Gumroad ↗',
    workflows: [
      { title: 'Cornell Lecture Notes', text: 'Toggleable active-recall prompts built directly inside each class page.' },
      { title: 'Spaced-Repetition Exam Tracker', text: 'Confidence ratings auto-calculate your next review date before finals.' },
      { title: 'Master Assignment Calendar', text: 'Filter by course, weight, and due date so nothing slips.' },
      { title: 'GPA & Credit Calculator', text: 'Track semester grades and cumulative standing automatically.' }
    ],
    blocks: ['Linked Databases', 'Toggle Recall', 'Rollup Formulas', 'Calendar View'],
    schema: [
      ['Course', 'Relation'],
      ['Confidence', 'Select'],
      ['Last Reviewed', 'Date'],
      ['Next Review', 'Formula']
    ],
    snippet: {
      label: 'Spaced-Repetition Formula (Notion 2.0)',
      code: 'let(days, prop("Confidence") == "Hard" ? 1 : prop("Confidence") == "Medium" ? 3 : 7, dateAdd(prop("Last Reviewed"), days, "days"))'
    },
    preview: {
      breadcrumb: 'Workspace / Academic Hub',
      title: 'Fall Semester Command',
      props: [
        ['System', 'Academic OS v2'],
        ['Cadence', 'Daily review · Weekly plan'],
        ['Core Views', 'Today, Exams, Syllabus']
      ],
      callout: 'Tip: Rate every lecture topic Red / Amber / Green right after class to schedule your next active-recall session.',
      dbTitle: 'Upcoming Assessments',
      headers: ['Course', 'Deliverable', 'Status'],
      rows: [
        ['CS 301', 'Algorithms Midterm', { text: 'In Review', cls: 'status-progress' }],
        ['BIO 210', 'Lab Report #4', { text: 'Submitted', cls: 'status-done' }],
        ['HIST 104', 'Primary Source Essay', { text: 'Up Next', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Review 15 spaced-repetition flashcards', done: true },
        { text: 'Summarize Week 6 Algorithms lecture', done: false },
        { text: 'Submit BIO 210 lab dataset', done: true }
      ]
    }
  },

  professionals: {
    emoji: '💼',
    label: 'Professionals',
    badge: 'Executive Clarity',
    heading: 'Notion for Professionals',
    summary:
      'Turn chaotic calendars, scattered meeting notes, and annual reviews into a repeatable weekly operating system.',
    ctaLabel: 'Get Professional System on Gumroad ↗',
    workflows: [
      { title: 'Weekly Execution OS', text: 'Plan top 3 weekly outcomes and link daily tasks directly to them.' },
      { title: 'Meeting Notes & Action CRM', text: 'Tag stakeholders and surface open action items in one unified view.' },
      { title: 'Career Brag-Doc', text: 'Log wins, metrics, and feedback all year for effortless performance reviews.' },
      { title: 'Quarterly OKR Tracker', text: 'Connect daily execution directly to measurable quarterly goals.' }
    ],
    blocks: ['Relations', 'Recurring Templates', 'Filtered Views', 'People Tags'],
    schema: [
      ['Goal / OKR', 'Relation'],
      ['Meeting Date', 'Date'],
      ['Owner', 'Person'],
      ['Action Status', 'Status']
    ],
    snippet: {
      label: '/template — Weekly 1:1 & Action Log',
      code: '## Wins & Progress\n- [ ] ...\n## Blockers / Decisions Needed\n- ...\n## Action Items (Tagged @Owner)'
    },
    preview: {
      breadcrumb: 'Workspace / Career & Ops',
      title: 'Weekly Executive Brief',
      props: [
        ['System', 'Pro Weekly OS'],
        ['Cadence', 'Monday plan · Friday retro'],
        ['Core Views', 'Focus, 1:1s, Brag-Doc']
      ],
      callout: 'Rule of 3: Never schedule more than three high-leverage outcomes per week. Everything else is secondary.',
      dbTitle: 'Active Outcomes & 1:1s',
      headers: ['Area', 'Item', 'Status'],
      rows: [
        ['Q4 Ops', 'Vendor renewal negotiation', { text: 'In Progress', cls: 'status-progress' }],
        ['Leadership', 'Director 1:1 prep notes', { text: 'Ready', cls: 'status-done' }],
        ['Growth', 'Log Q4 impact metrics', { text: 'Queued', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Clear inbox & triage 4 meeting actions', done: true },
        { text: 'Draft Q4 stakeholder summary', done: false },
        { text: 'Update Brag-Doc with client launch win', done: false }
      ]
    }
  },

  medical: {
    emoji: '🩺',
    label: 'Medical',
    badge: 'Clinical & Boards',
    heading: 'Notion for Medical',
    summary:
      'Built for med students, residents, and clinicians—organize clinical rotations, board question banks, and high-yield pharmacology in one structured wiki.',
    ctaLabel: 'Get Medical System on Gumroad ↗',
    workflows: [
      { title: 'Clinical Rotation Log', text: 'Track de-identified cases, differentials, and attending pearls by specialty.' },
      { title: 'USMLE / Board Q-Bank Tracker', text: 'Log missed concepts by organ system to eliminate weak spots fast.' },
      { title: 'Pharmacology & Pathology Wiki', text: 'Compare drug mechanisms, side effects, and contraindications side-by-side.' },
      { title: 'Shift & Call Schedule', text: 'Keep rotation blocks, duty hours, and evaluations cleanly organized.' }
    ],
    blocks: ['Organ-System Tags', 'Toggle Flashcards', 'Gallery Cards', 'Filtered Q-Bank'],
    schema: [
      ['Organ System', 'Multi-select'],
      ['Rotation', 'Select'],
      ['Mastery', 'Status'],
      ['Q-Bank ID', 'Text']
    ],
    snippet: {
      label: '/template — High-Yield Clinical Pearl',
      code: '### Presentation\n- Chief complaint & key vitals\n### Differential & Workup\n> Confirm with ...\n### First-Line Management\n- Drug / Dose / Contraindication'
    },
    preview: {
      breadcrumb: 'Workspace / Clinical Hub',
      title: 'Internal Medicine Rotation',
      props: [
        ['System', 'MedWiki & Rounds'],
        ['Cadence', 'Pre-rounds · Post-shift'],
        ['Core Views', 'Pearls, Q-Bank, Pharm']
      ],
      callout: 'High-Yield Habit: Log 2 clinical pearls after every shift and tag by organ system for rapid shelf-exam review.',
      dbTitle: 'Missed Concepts & Pearls',
      headers: ['System', 'Topic', 'Mastery'],
      rows: [
        ['Cardio', 'HFpEF vs HFrEF management', { text: 'Mastered', cls: 'status-done' }],
        ['Renal', 'Hyponatremia workup algorithm', { text: 'Reviewing', cls: 'status-progress' }],
        ['ID', 'Empiric sepsis coverage', { text: 'To Drill', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Complete 40 UWorld Medicine blocks', done: true },
        { text: 'Review antibiotic spectrum table', done: false },
        { text: 'Update de-identified case presentation', done: true }
      ]
    }
  },

  pm: {
    emoji: '🧭',
    label: 'Product Managers',
    badge: 'Product OS',
    heading: 'Notion for Product Managers',
    summary:
      'Align discovery, prioritization, and delivery without drowning in spreadsheets—connecting user insights directly to PRDs and sprint roadmaps.',
    ctaLabel: 'Get Product System on Gumroad ↗',
    workflows: [
      { title: 'PRD & Spec Repository', text: 'Standardized problem, hypothesis, scope, and success-metric templates.' },
      { title: 'RICE Prioritization Matrix', text: 'Formula-driven Reach × Impact × Confidence / Effort scoring.' },
      { title: 'Sprint & Release Roadmap', text: 'Timeline and Kanban views synced to engineering milestones.' },
      { title: 'User Research Synthesis', text: 'Tag interview snippets and link customer pain points to roadmap bets.' }
    ],
    blocks: ['RICE Formulas', 'Timeline View', 'PRD Templates', 'Synced Blocks'],
    schema: [
      ['Reach', 'Number'],
      ['Impact', 'Number'],
      ['Confidence %', 'Number'],
      ['RICE Score', 'Formula']
    ],
    snippet: {
      label: 'RICE Prioritization Formula',
      code: 'round((prop("Reach") * prop("Impact") * (prop("Confidence %") / 100)) / max(prop("Effort"), 1))'
    },
    preview: {
      breadcrumb: 'Workspace / Product HQ',
      title: 'Q1 Product Roadmap & PRDs',
      props: [
        ['System', 'Product Discovery OS'],
        ['Cadence', 'Bi-weekly sprints'],
        ['Core Views', 'RICE, Timeline, Specs']
      ],
      callout: 'Alignment Rule: Every feature card must link to at least two user research notes before entering engineering scoping.',
      dbTitle: 'Prioritized Initiatives',
      headers: ['Initiative', 'RICE', 'Stage'],
      rows: [
        ['Self-Serve Onboarding v2', '84.0', { text: 'In Sprint', cls: 'status-progress' }],
        ['SSO / SAML Enterprise', '62.5', { text: 'Shipped', cls: 'status-done' }],
        ['Usage Export API', '48.0', { text: 'Discovery', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Finalize Onboarding v2 success metrics', done: true },
        { text: 'Synthesize 5 enterprise user interviews', done: false },
        { text: 'Sign off QA checklist with engineering', done: false }
      ]
    }
  },

  swe: {
    emoji: '⚙️',
    label: 'Software Engineers',
    badge: 'Engineering Wiki',
    heading: 'Notion for Software Engineers',
    summary:
      'Keep architecture decisions, RFCs, and incident postmortems searchable and actionable—built for individual engineers and scaling teams.',
    ctaLabel: 'Get Engineering System on Gumroad ↗',
    workflows: [
      { title: 'Architecture Decision Records (ADRs)', text: 'Capture context, trade-offs, and consequences before writing code.' },
      { title: 'RFC & Design Doc Pipeline', text: 'Track proposal reviews from Draft → Approved → Implemented.' },
      { title: 'Blameless Incident Postmortems', text: 'Timeline, root cause, and tracked remediation tasks in one place.' },
      { title: 'Code Review & System Checklists', text: 'Repeatable pre-merge and production-readiness gates.' }
    ],
    blocks: ['Code Blocks', 'ADR Templates', 'Status Properties', 'Relations'],
    schema: [
      ['ADR ID', 'Unique ID'],
      ['Service', 'Relation'],
      ['Decision State', 'Status'],
      ['Reviewers', 'Person']
    ],
    snippet: {
      label: '/template — Architecture Decision Record (ADR)',
      code: '## Context\nWhat technical constraint are we solving?\n## Decision\nWe chose [Option A] over [Option B] because...\n## Consequences & Rollback\n- Trade-offs & migration plan'
    },
    preview: {
      breadcrumb: 'Workspace / Engineering',
      title: 'Architecture & Reliability Hub',
      props: [
        ['System', 'Eng Docs & ADRs'],
        ['Cadence', 'Per RFC · Post-incident'],
        ['Core Views', 'ADRs, Incidents, On-Call']
      ],
      callout: 'ADR Principle: Future teammates need to know *why* we rejected Option B, not just why we chose Option A.',
      dbTitle: 'Recent ADRs & RFCs',
      headers: ['ID', 'Title', 'Status'],
      rows: [
        ['ADR-014', 'Migrate queue to Redis Streams', { text: 'Accepted', cls: 'status-done' }],
        ['RFC-029', 'Zero-downtime schema migration', { text: 'In Review', cls: 'status-progress' }],
        ['INC-008', 'Webhook retry storm postmortem', { text: 'Actions Open', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Add rollback plan to RFC-029', done: false },
        { text: 'Close 2 P1 remediation items from INC-008', done: true },
        { text: 'Update service ownership matrix', done: false }
      ]
    }
  },

  developers: {
    emoji: '⌨️',
    label: 'Developers & Builders',
    badge: 'Builder Vault',
    heading: 'Notion for Developers & Builders',
    summary:
      'Your personal engineering second brain—store reusable code snippets, manage side-project launches, and maintain crisp deployment runbooks.',
    ctaLabel: 'Get Developer System on Gumroad ↗',
    workflows: [
      { title: 'Code Snippet & API Vault', text: 'Language-tagged bash, SQL, regex, and config recipes you actually reuse.' },
      { title: 'Indie / Side-Project Ship Tracker', text: 'Move projects from Idea → MVP → Launch with built-in checklists.' },
      { title: 'Bug Triage & Changelog', text: 'Track reproducible steps, severity, and public release notes.' },
      { title: 'Deployment & CLI Runbooks', text: 'Step-by-step server, DNS, and CI/CD recovery procedures.' }
    ],
    blocks: ['Syntax Code Blocks', 'Kanban Board', 'Tag Filters', 'Callout Warnings'],
    schema: [
      ['Language', 'Select'],
      ['Project', 'Relation'],
      ['Environment', 'Select'],
      ['Shipped', 'Checkbox']
    ],
    snippet: {
      label: '/template — 14-Day Indie Ship Checklist',
      code: '- [ ] Core user flow working end-to-end\n- [ ] Error states & responsive layout tested\n- [ ] Custom domain / GitHub Pages verified\n- [ ] Changelog & Gumroad link live'
    },
    preview: {
      breadcrumb: 'Workspace / Dev Vault',
      title: 'Builder & Snippet Command',
      props: [
        ['System', 'Dev Second Brain'],
        ['Cadence', 'Ship weekly'],
        ['Core Views', 'Snippets, Launches, Bugs']
      ],
      callout: 'Ship Rule: Every side project gets a 1-page scope doc. Cut features until it ships in 14 days.',
      dbTitle: 'Active Projects & Runbooks',
      headers: ['Project', 'Milestone', 'State'],
      rows: [
        ['CLI Formatter', 'v1.2 Homebrew release', { text: 'Shipped', cls: 'status-done' }],
        ['Auth Microservice', 'Rate-limit middleware', { text: 'Building', cls: 'status-progress' }],
        ['Postgres Backup', 'Automated S3 restore test', { text: 'Scheduled', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Save Docker multi-stage snippet to vault', done: true },
        { text: 'Verify GitHub Pages CNAME & SSL', done: true },
        { text: 'Write v1.2 changelog notes', done: false }
      ]
    }
  },

  researchers: {
    emoji: '🔬',
    label: 'Researchers & Academics',
    badge: 'Research OS',
    heading: 'Notion for Researchers',
    summary:
      'Synthesize hundreds of papers, track lab protocols, and manage grant and manuscript pipelines without losing citations.',
    ctaLabel: 'Get Research System on Gumroad ↗',
    workflows: [
      { title: 'Literature Review Matrix', text: 'Compare methodology, sample size, limitations, and key findings across papers.' },
      { title: 'Manuscript & Grant Pipeline', text: 'Track drafts from Outline → Co-author Review → Submitted.' },
      { title: 'Reproducible Lab Protocols', text: 'Versioned step-by-step procedures and reagent checklists.' },
      { title: 'Conference & Peer-Review Log', text: 'Deadlines, abstracts, and reviewer response trackers.' }
    ],
    blocks: ['Comparison Tables', 'Relation Links', 'Status Pipelines', 'PDF Embeds'],
    schema: [
      ['DOI / URL', 'URL'],
      ['Methodology', 'Select'],
      ['Sample Size', 'Number'],
      ['Manuscript', 'Relation']
    ],
    snippet: {
      label: '/template — 3-Sentence Paper Synthesis',
      code: '1. Research Question: ...\n2. Core Method & Sample (n=...): ...\n3. Key Finding & Limitation: ...'
    },
    preview: {
      breadcrumb: 'Workspace / Research Lab',
      title: 'Literature & Manuscript Hub',
      props: [
        ['System', 'Academic Research OS'],
        ['Cadence', 'Daily reading · Weekly write'],
        ['Core Views', 'Lit Matrix, Papers, Grants']
      ],
      callout: 'Synthesis Habit: Never just highlight a PDF—write a 3-sentence takeaway in your own words in the Literature Matrix.',
      dbTitle: 'Manuscript Pipeline',
      headers: ['Manuscript', 'Target Journal', 'Stage'],
      rows: [
        ['Transformer Pruning', 'NeurIPS Workshop', { text: 'Submitted', cls: 'status-done' }],
        ['Clinical NLP Benchmark', 'JAMIA', { text: 'Drafting', cls: 'status-progress' }],
        ['NIH R21 Proposal', 'October Cycle', { text: 'Outlining', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Add 4 new citations to Lit Matrix', done: true },
        { text: 'Export Figure 2 from analysis notebook', done: false },
        { text: 'Send draft to co-authors for review', done: false }
      ]
    }
  },

  creators: {
    emoji: '✍️',
    label: 'Creators & Freelancers',
    badge: 'Creator Studio',
    heading: 'Notion for Creators & Freelancers',
    summary:
      'Run your solo business in one calm workspace—manage content calendars, client portals, deliverables, and invoices without messy spreadsheets.',
    ctaLabel: 'Get Creator System on Gumroad ↗',
    workflows: [
      { title: 'Multi-Channel Content Calendar', text: 'Move posts from Idea → Drafting → Scheduled → Published across platforms.' },
      { title: 'Client Portal & Deliverables', text: 'Share clean, read-only project status pages and feedback logs with clients.' },
      { title: 'Pitch & Sponsorship CRM', text: 'Track outreach, rates, follow-up dates, and active contracts.' },
      { title: 'Invoice & Revenue Tracker', text: 'Roll up paid vs pending invoices per client and quarter.' }
    ],
    blocks: ['Calendar View', 'Shared Pages', 'Rollup Totals', 'Kanban Pipeline'],
    schema: [
      ['Client', 'Relation'],
      ['Publish Date', 'Date'],
      ['Channel', 'Select'],
      ['Invoice Amount', 'Number']
    ],
    snippet: {
      label: 'Overdue Invoice Alert Formula',
      code: 'if(prop("Paid") == false and dateBetween(now(), prop("Due Date"), "days") > 0, "Overdue", "On Track")'
    },
    preview: {
      breadcrumb: 'Workspace / Creator Studio',
      title: 'Content & Client Hub',
      props: [
        ['System', 'Solo Studio OS'],
        ['Cadence', 'Weekly publish · Monthly billing'],
        ['Core Views', 'Pipeline, Clients, Invoices']
      ],
      callout: 'Creator Rule: Batch ideas in one inbox database and only promote 2 pieces per week into active drafting.',
      dbTitle: 'Publishing & Client Pipeline',
      headers: ['Item', 'Channel / Client', 'Status'],
      rows: [
        ['Notion Formulas Guide', 'YouTube · Newsletter', { text: 'Published', cls: 'status-done' }],
        ['Design System Audit', 'Acme Client', { text: 'In Review', cls: 'status-progress' }],
        ['Q1 Sponsorship Deck', 'Outreach CRM', { text: 'Drafting', cls: 'status-next' }]
      ],
      checklist: [
        { text: 'Send Q4 invoice to Acme Client', done: true },
        { text: 'Schedule Thursday newsletter draft', done: false },
        { text: 'Archive completed client deliverables', done: false }
      ]
    }
  }
};

// DOM Elements
const roleTabs = document.querySelectorAll('.role-tab');
const heroSlashItems = document.querySelectorAll('.slash-item');
const directoryGrid = document.getElementById('directory-grid');

const roleBadgeEl = document.getElementById('role-badge');
const roleHeadingEl = document.getElementById('role-heading');
const roleSummaryEl = document.getElementById('role-summary');
const roleWorkflowsEl = document.getElementById('role-workflows');
const roleBlocksEl = document.getElementById('role-blocks');
const roleSchemaEl = document.getElementById('role-schema');
const roleSnippetLabelEl = document.getElementById('role-snippet-label');
const roleSnippetCodeEl = document.getElementById('role-snippet-code');
const copySnippetBtn = document.getElementById('copy-snippet-btn');
const roleCtaEl = document.getElementById('role-cta');

const previewBreadcrumbEl = document.getElementById('preview-breadcrumb');
const previewIconEl = document.getElementById('preview-icon');
const previewTitleEl = document.getElementById('preview-title');
const previewPropsEl = document.getElementById('preview-props');
const previewCalloutEl = document.getElementById('preview-callout');
const previewDbTitleEl = document.getElementById('preview-db-title');
const previewTableHeadEl = document.getElementById('preview-table-head');
const previewTableBodyEl = document.getElementById('preview-table-body');
const previewChecklistEl = document.getElementById('preview-checklist');

let activeRoleKey = 'students';

/**
 * Render all 7 roles in the quick directory grid below the explorer.
 */
function renderDirectory() {
  directoryGrid.innerHTML = Object.entries(ROLES)
    .map(([key, role]) => {
      const isActive = key === activeRoleKey ? 'is-active' : '';
      return `
        <button type="button" class="directory-card ${isActive}" data-role="${key}">
          <div class="directory-card-top">
            <span class="directory-emoji">${role.emoji}</span>
            <span class="directory-arrow">Inspect →</span>
          </div>
          <h3>${role.label}</h3>
          <p>${role.summary}</p>
        </button>
      `;
    })
    .join('');

  directoryGrid.querySelectorAll('.directory-card').forEach((card) => {
    card.addEventListener('click', () => {
      setActiveRole(card.dataset.role, true);
      document.getElementById('roles').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/**
 * Render the active role's detail panel and live Notion workspace preview.
 */
function setActiveRole(roleKey, updateHash = false) {
  if (!roleHeadingEl || !directoryGrid) return;
  const role = ROLES[roleKey];
  if (!role) return;
  activeRoleKey = roleKey;

  if (updateHash) {
    history.replaceState(null, '', `#role=${roleKey}`);
  }

  // Update tab states
  roleTabs.forEach((tab) => {
    const selected = tab.dataset.role === roleKey;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
  });

  // Update hero slash highlight
  heroSlashItems.forEach((item) => {
    item.classList.toggle('is-highlighted', item.dataset.role === roleKey);
  });

  // Left panel
  roleBadgeEl.textContent = role.badge;
  roleHeadingEl.textContent = role.heading;
  roleSummaryEl.textContent = role.summary;
  roleCtaEl.textContent = role.ctaLabel;
  roleCtaEl.href = GUMROAD_URL;

  roleWorkflowsEl.innerHTML = role.workflows
    .map(
      (wf) => `
      <li class="workflow-item">
        <span class="workflow-bullet">→</span>
        <div><strong>${wf.title}:</strong> <span>${wf.text}</span></div>
      </li>
    `
    )
    .join('');

  roleBlocksEl.innerHTML = role.blocks
    .map((block) => `<span class="block-chip">${block}</span>`)
    .join('');

  if (roleSchemaEl && role.schema) {
    roleSchemaEl.innerHTML = role.schema
      .map(([name, type]) => `<span class="schema-pill">${name}<span>${type}</span></span>`)
      .join('');
  }

  if (roleSnippetLabelEl && roleSnippetCodeEl && role.snippet) {
    roleSnippetLabelEl.textContent = role.snippet.label;
    roleSnippetCodeEl.textContent = role.snippet.code;
    if (copySnippetBtn) copySnippetBtn.textContent = 'Copy';
  }

  // Right Notion preview
  const p = role.preview;
  const parts = p.breadcrumb.split(' / ');
  previewBreadcrumbEl.innerHTML = `<span>${parts[0]}</span><span>/</span><span>${parts[1]}</span>`;
  previewIconEl.textContent = role.emoji;
  previewTitleEl.textContent = p.title;

  previewPropsEl.innerHTML = p.props
    .map(
      ([k, v]) => `
      <div class="prop-key">${k}</div>
      <div class="prop-val">${v}</div>
    `
    )
    .join('');

  previewCalloutEl.textContent = p.callout;
  previewDbTitleEl.textContent = p.dbTitle;

  previewTableHeadEl.innerHTML = `
    <tr>${p.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
  `;

  previewTableBodyEl.innerHTML = p.rows
    .map(
      ([c1, c2, status]) => `
      <tr>
        <td>${c1}</td>
        <td>${c2}</td>
        <td><span class="status-pill ${status.cls}">${status.text}</span></td>
      </tr>
    `
    )
    .join('');

  previewChecklistEl.innerHTML = p.checklist
    .map(
      (item) => `
      <div class="check-row ${item.done ? 'is-checked' : ''}" role="checkbox" aria-checked="${item.done}" tabindex="0">
        <span class="check-box">${item.done ? '✓' : ''}</span>
        <span>${item.text}</span>
      </div>
    `
    )
    .join('');

  // Make preview checklist interactive
  previewChecklistEl.querySelectorAll('.check-row').forEach((row) => {
    const toggleCheck = () => {
      const checked = row.classList.toggle('is-checked');
      row.setAttribute('aria-checked', String(checked));
      row.querySelector('.check-box').textContent = checked ? '✓' : '';
    };
    row.addEventListener('click', toggleCheck);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCheck();
      }
    });
  });

  renderDirectory();
}

// Copy snippet button
if (copySnippetBtn && roleSnippetCodeEl) {
  copySnippetBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(roleSnippetCodeEl.textContent);
      copySnippetBtn.textContent = 'Copied ✓';
      setTimeout(() => {
        copySnippetBtn.textContent = 'Copy';
      }, 1800);
    } catch {
      copySnippetBtn.textContent = 'Select & Copy';
    }
  });
}

// Role Tab listeners
roleTabs.forEach((tab) => {
  tab.addEventListener('click', () => setActiveRole(tab.dataset.role, true));
});

// Hero Slash Command listeners
heroSlashItems.forEach((item) => {
  item.addEventListener('click', () => {
    setActiveRole(item.dataset.role, true);
    document.getElementById('roles').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Keyboard '/' shortcut to jump to Role Explorer
document.addEventListener('keydown', (e) => {
  const rolesSection = document.getElementById('roles');
  if (rolesSection && e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    rolesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Interactive Notion Database View Switcher (Table / Board / Calendar / Gallery)
const DEMO_ITEMS = [
  { icon: '🎓', title: 'Algorithms Midterm Prep', role: 'Students', date: 'Dec 16', status: 'In Progress', cls: 'status-progress' },
  { icon: '🩺', title: 'Cardio Shelf Q-Bank', role: 'Medical', date: 'Dec 17', status: 'Up Next', cls: 'status-next' },
  { icon: '⚙️', title: 'ADR-014 Redis Queue', role: 'Engineers', date: 'Dec 18', status: 'Done', cls: 'status-done' },
  { icon: '🧭', title: 'Onboarding v2 PRD', role: 'Product', date: 'Dec 19', status: 'In Progress', cls: 'status-progress' }
];

const viewTabs = document.querySelectorAll('.view-tab');
const viewDemoBody = document.getElementById('view-demo-body');

function renderDatabaseView(viewType) {
  if (!viewDemoBody) return;

  viewTabs.forEach((tab) => {
    const active = tab.dataset.view === viewType;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (viewType === 'table') {
    viewDemoBody.innerHTML = `
      <table class="notion-table">
        <thead>
          <tr><th>Page</th><th>Discipline</th><th>Due</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${DEMO_ITEMS.map((item) => `
            <tr>
              <td>${item.icon} ${item.title}</td>
              <td>${item.role}</td>
              <td>${item.date}</td>
              <td><span class="status-pill ${item.cls}">${item.status}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (viewType === 'board') {
    const groups = ['Up Next', 'In Progress', 'Done'];
    viewDemoBody.innerHTML = `
      <div class="board-columns">
        ${groups.map((group) => {
          const cards = DEMO_ITEMS.filter((i) => i.status === group);
          return `
            <div class="board-col">
              <div class="board-col-head"><span>${group}</span><span>${cards.length}</span></div>
              ${cards.map((c) => `
                <div class="board-card">
                  <strong>${c.icon} ${c.title}</strong>
                  <span>${c.role} · ${c.date}</span>
                </div>
              `).join('')}
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (viewType === 'calendar') {
    viewDemoBody.innerHTML = `
      <div class="calendar-grid">
        ${DEMO_ITEMS.map((item) => `
          <div class="cal-day">
            <span class="cal-date">${item.date}</span>
            <div class="cal-pill">${item.icon} ${item.title}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (viewType === 'gallery') {
    viewDemoBody.innerHTML = `
      <div class="gallery-grid">
        ${DEMO_ITEMS.map((item) => `
          <div class="gallery-card">
            <div class="gallery-cover">${item.icon}</div>
            <strong>${item.title}</strong>
            <span>${item.role} · ${item.status}</span>
          </div>
        `).join('')}
      </div>
    `;
  }
}

viewTabs.forEach((tab) => {
  tab.addEventListener('click', () => renderDatabaseView(tab.dataset.view));
});
renderDatabaseView('table');

// FAQ Accordion
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-question');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Initialize default role (or from URL hash #role=...)
const hashMatch = window.location.hash.match(/^#role=([a-z]+)$/);
const initialRole = hashMatch && ROLES[hashMatch[1]] ? hashMatch[1] : 'students';
setActiveRole(initialRole);
