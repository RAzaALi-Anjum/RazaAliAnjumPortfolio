/* ==========================================================================
   Raza Ali Anjum — Portfolio Configuration & Interactive Features
   Edit PORTFOLIO_PROJECTS and UI_CONCEPT_DEMOS below to add GitHub or Live URLs.
   ========================================================================== */

const PROFILE_CONFIG = {
  fullName: "Raza Ali Anjum",
  email: "razaanjum2345@gmail.com",
  phone: "+92 343 6454217",
  location: "Sialkot, Pakistan",
  github: "https://github.com/RAzaALi-Anjum",
  linkedin: "https://www.linkedin.com/in/raza-ali-anjum-246789245/",
  cvPath: "assets/cv/Raza_Ali_Anjum_CV.pdf"
};

/**
 * Easy-to-maintain Project Repository & Demo Configuration
 * Leave repoUrl or liveUrl as "" until public links are ready; buttons hide automatically.
 */
const PORTFOLIO_PROJECTS = [
  {
    id: "smart-committee",
    title: "Smart Committee Management App",
    categoryLabel: "Mobile App Development / Full-Stack",
    filterTags: ["all", "full-stack", "mobile"],
    thumbnail: "assets/images/projects/project-committee.svg",
    highlights: [
      "Independently built, tested, and deployed a mobile application to digitize committee operations and transactions.",
      "Developed a React Native client and Node.js/Express backend with real-time Firebase synchronization.",
      "Implemented role-based access for Admin, Initiator, and Client/Participant users.",
      "Integrated OCR and GPT-based models for data extraction, address translation, and bank-statement risk analysis.",
      "Built contribution tracking, payment detection, and an admin wallet with transaction history."
    ],
    technologies: ["React Native (Expo)", "Node.js", "Express.js", "Firebase Realtime Database", "OCR", "GPT-based Models"],
    repoUrl: "",
    liveUrl: "",
    note: ""
  },
  {
    id: "slo-school-platform",
    title: "SLO-Based School Management Platform",
    categoryLabel: "Full-Stack / Education Technology",
    filterTags: ["all", "web", "full-stack", "edtech"],
    thumbnail: "assets/images/projects/project-slo.svg",
    highlights: [
      "Designed an end-to-end web and mobile platform supporting four user roles with role-based authentication.",
      "Integrated an LLM-powered worksheet generator using encrypted API calls.",
      "Implemented assessment mapping, progress tracking, real-time chat, and document sharing."
    ],
    technologies: ["MERN Stack", "React Native", "LLM API Integration"],
    repoUrl: "",
    liveUrl: "",
    note: ""
  },
  {
    id: "quizify-ai",
    title: "Quizify: AI-Powered Quiz Generator",
    categoryLabel: "AI/ML / Full-Stack / Education Technology",
    filterTags: ["all", "web", "full-stack", "ai-ml", "edtech"],
    thumbnail: "assets/images/projects/project-quizify.svg",
    highlights: [
      "Developed an AI-powered quiz generation application.",
      "Implemented AI-assisted quiz creation and question generation.",
      "Built quiz-taking and answer-checking functionality.",
      "Evaluated submitted answers and presented quiz results.",
      "Designed an assessment workflow intended to make quiz creation and evaluation more efficient."
    ],
    technologies: ["AI Quiz Generation", "Full-Stack Web", "Automated Assessment Workflow"],
    repoUrl: "",
    liveUrl: "",
    note: ""
  },
  {
    id: "mobile-pos",
    title: "Mobile POS (Point of Sale) System",
    categoryLabel: "Mobile App Development / Business Software",
    filterTags: ["all", "mobile"],
    thumbnail: "assets/images/projects/project-pos.svg",
    highlights: [
      "Developed a POS application for mobile devices.",
      "Designed an interface for supporting point-of-sale workflows and day-to-day business operations."
    ],
    technologies: ["Mobile App Development", "POS Workflow UI", "JavaScript"],
    repoUrl: "",
    liveUrl: "",
    note: ""
  },
  {
    id: "cancer-disease-dl",
    title: "Cancer and Disease Detection Using Deep Learning",
    categoryLabel: "AI/ML / Medical Image Classification",
    filterTags: ["all", "ai-ml"],
    thumbnail: "assets/images/projects/project-cancer.svg",
    highlights: [
      "Developed a deep learning model to classify medical images and identify cancer-related conditions or diseases.",
      "Built workflows for image preprocessing, model training, evaluation, and prediction using a Kaggle image dataset.",
      "Explored disease classification and prediction based on available dataset labels."
    ],
    technologies: ["Python", "Deep Learning", "Image Classification"],
    repoUrl: "",
    liveUrl: "",
    note: "Experimental machine learning research project — not a clinically validated diagnostic system."
  },
  {
    id: "fish-yolo",
    title: "Fish Detection and Breed Classification Using YOLO",
    categoryLabel: "Computer Vision / Object Detection",
    filterTags: ["all", "ai-ml", "computer-vision"],
    thumbnail: "assets/images/projects/project-yolo-fish.svg",
    highlights: [
      "Developed a computer vision workflow to detect fish and classify dataset-defined species or categories.",
      "Trained and compared YOLOv8, YOLOv9, YOLOv10, and YOLOv11 on a fish dataset.",
      "YOLOv11 performed best in the reported comparison."
    ],
    technologies: ["Python", "YOLOv8", "YOLOv9", "YOLOv10", "YOLOv11"],
    repoUrl: "",
    liveUrl: "",
    note: ""
  },
  {
    id: "animal-breed-similarity",
    title: "Animal Breed Similarity Detection Using Deep Learning",
    categoryLabel: "Computer Vision / Image Similarity",
    filterTags: ["all", "ai-ml", "computer-vision"],
    thumbnail: "assets/images/projects/project-breed.svg",
    highlights: [
      "Developed an image-based system to predict whether two animal images show the same breed.",
      "Designed an image analysis workflow to identify breed-related visual similarities between input images."
    ],
    technologies: ["Python", "YOLO", "Deep Learning"],
    repoUrl: "",
    liveUrl: "",
    note: ""
  },
  {
    id: "blood-donation-system",
    title: "Blood Donation Management System",
    categoryLabel: "Web Development / Database Logic",
    filterTags: ["all", "web"],
    thumbnail: "assets/images/projects/project-blood.svg",
    highlights: [
      "Built a CRUD donor-patient management system with blood-type matching.",
      "Optimized data handling using queues, hash maps, and hash tables."
    ],
    technologies: ["Data Structures", "HTML", "CSS", "Backend Logic"],
    repoUrl: "",
    liveUrl: "",
    note: ""
  }
];

/**
 * Original Frontend UI Concepts & Interactive Web Demos
 * Each demo points to its local working static page inside projects/<slug>/index.html
 */
const UI_CONCEPT_DEMOS = [
  {
    title: "CloudPulse — SaaS Product Landing Page",
    badge: "Concept Project · Frontend Demo",
    description: "Modern SaaS product landing page featuring value proposition hero, feature matrix, interactive product preview, tiered pricing layout, FAQ accordion, and contact CTA.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    previewUrl: "projects/saas-landing-page/index.html"
  },
  {
    title: "Vanguard Studio — Creative Digital Agency",
    badge: "Concept Project · Frontend Demo",
    description: "Digital agency showcase with editorial hero, capability cards, portfolio showcase grid, studio story, 4-stage delivery timeline, and interactive inquiry form.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    previewUrl: "projects/agency-website/index.html"
  },
  {
    title: "NovaGear — Modern E-Commerce Storefront",
    badge: "Concept Project · Frontend Demo",
    description: "Interactive storefront with live search, category filtering, responsive product grid, slide-out shopping cart drawer with quantity controls, and clear demo checkout notice.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "Vanilla JS"],
    previewUrl: "projects/ecommerce-demo/index.html"
  },
  {
    title: "SynthFlow AI — AI SaaS Landing Page",
    badge: "Concept Project · Frontend Demo",
    description: "AI platform concept featuring custom SVG neural workflow illustration, interactive dashboard mockup tabs, pipeline steps, pricing plans, and FAQ.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    previewUrl: "projects/ai-saas-landing/index.html"
  },
  {
    title: "DevGrid — Developer Portfolio Template",
    badge: "Concept Project · Frontend Demo",
    description: "Clean, reusable static developer portfolio template with animated hero header, structured skills matrix, project cards, experience timeline, and contact block.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    previewUrl: "projects/developer-portfolio/index.html"
  },
  {
    title: "AegisSec — Cybersecurity Services Website",
    badge: "Concept Project · Frontend Demo",
    description: "Enterprise security concept featuring threat-defense hero, penetration testing & SOC service cards, 4-phase assessment workflow, and consultation request form.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    previewUrl: "projects/cybersecurity-website/index.html"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initTypingEffect();
  renderProjects("all");
  renderConceptDemos();
  initProjectFilters();
  initSkillFilters();
  initNavbarScroll();
  initBackToTop();
  initContactForm();
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 650,
      once: true,
      offset: 60,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  }
});

/* 1. Hero Typing Animation */
function initTypingEffect() {
  const target = document.getElementById("typing-role");
  if (!target) return;

  const roles = [
    "Full-Stack Developer",
    "MERN Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React Native Developer",
    "AI/ML Engineer",
    "Computer Vision Developer",
    "Network Security Professional"
  ];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function tick() {
    const currentRole = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
      target.textContent = currentRole.substring(0, charIdx);
    } else {
      charIdx++;
      target.textContent = currentRole.substring(0, charIdx);
    }

    let delay = isDeleting ? 42 : 82;

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 1750;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  }

  tick();
}

/* 2. Render Personal Projects */
function renderProjects(filter) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const filtered = PORTFOLIO_PROJECTS.filter((proj) =>
    filter === "all" ? true : proj.filterTags.includes(filter)
  );

  grid.innerHTML = filtered
    .map((proj) => {
      const bulletsHtml = proj.highlights.map((item) => `<li>${item}</li>`).join("");
      const techHtml = proj.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join("");
      const noteHtml = proj.note
        ? `<div class="project-disclaimer"><i class="bi bi-info-circle me-1"></i>${proj.note}</div>`
        : "";

      const repoButton = proj.repoUrl
        ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-glow"><i class="bi bi-github me-1"></i>GitHub</a>`
        : `<span class="repo-coming-soon"><i class="bi bi-clock-history"></i>Repository Coming Soon</span>`;

      const liveButton = proj.liveUrl
        ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-brand"><i class="bi bi-box-arrow-up-right me-1"></i>Live Demo</a>`
        : "";

      return `
        <div class="col-12 col-md-6 col-lg-4">
          <article class="glass-card project-card">
            <div class="project-thumb-wrap">
              <img src="${proj.thumbnail}" alt="${proj.title} preview illustration" loading="lazy">
              <span class="project-cat-pill">${proj.categoryLabel}</span>
            </div>
            <div class="project-body">
              <h3 class="h5 fw-bold text-white mb-2">${proj.title}</h3>
              <ul class="project-bullets">${bulletsHtml}</ul>
              ${noteHtml}
              <div class="d-flex flex-wrap gap-1 mb-3">${techHtml}</div>
              <div class="project-footer">
                ${repoButton}
                ${liveButton}
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join("");
}

/* 3. Project Category Filtering */
function initProjectFilters() {
  const buttons = document.querySelectorAll("#project-filters .filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });
}

/* 4. Render UI Concepts & Web Demos */
function renderConceptDemos() {
  const container = document.getElementById("concept-demos-grid");
  if (!container) return;

  container.innerHTML = UI_CONCEPT_DEMOS.map(
    (demo) => `
      <div class="col-12 col-md-6 col-lg-4">
        <article class="glass-card d-flex flex-column">
          <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
            <span class="demo-concept-badge"><i class="bi bi-window-sidebar"></i>${demo.badge}</span>
          </div>
          <h3 class="h5 fw-bold text-white mb-2">${demo.title}</h3>
          <p class="text-secondary small mb-3">${demo.description}</p>
          <div class="d-flex flex-wrap gap-1 mb-4">
            ${demo.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
          </div>
          <div class="mt-auto pt-2 border-top border-secondary border-opacity-25 d-flex justify-content-between align-items-center">
            <a href="${demo.previewUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-glow w-100">
              <i class="bi bi-eye me-1"></i>Open Local Preview
            </a>
          </div>
        </article>
      </div>
    `
  ).join("");
}

/* 5. Skills Category Filter */
function initSkillFilters() {
  const buttons = document.querySelectorAll("#skill-filters .filter-btn");
  const cards = document.querySelectorAll(".skill-category-col");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.skillFilter;

      cards.forEach((card) => {
        if (target === "all" || card.dataset.skillCat === target) {
          card.classList.remove("d-none");
        } else {
          card.classList.add("d-none");
        }
      });
    });
  });
}

/* 6. Sticky Navbar & Active Section Highlighting */
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar-custom");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const sections = document.querySelectorAll("section[id]");

  function updateScrollState() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }

    let currentId = "";
    const scrollPos = window.scrollY + 140;

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // Collapse mobile menu when a link is clicked
  const navCollapse = document.getElementById("mainNav");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show") && typeof bootstrap !== "undefined") {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse);
        bsCollapse.hide();
      }
    });
  });
}

/* 7. Back-to-Top Button */
function initBackToTop() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("visible", window.scrollY > 450);
    },
    { passive: true }
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* 8. Transparent Mailto Contact Form */
/* 8. Transparent Mailto Contact Form */
function initContactForm() {
  const form = document.getElementById("portfolioContactForm");
  const statusEl = document.getElementById("contactFormStatus");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const senderEmail = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !senderEmail || !subject || !message) {
      if (statusEl) {
        statusEl.innerHTML = `<div class="alert alert-warning py-2 px-3 small mb-0">Please fill in all fields before launching your email client.</div>`;
      }
      return;
    }

    const bodyLines = [
      `Name: ${name}`,
      `Reply-To Email: ${senderEmail}`,
      "",
      message
    ].join("\n");

    const mailtoHref = `mailto:${PROFILE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
    if (statusEl) {
      statusEl.innerHTML = `<div class="alert alert-info py-2 px-3 small mb-0">Opening your default email app addressed to <strong>${PROFILE_CONFIG.email}</strong>...</div>`;
    }
    window.location.href = mailtoHref;
  });
}
