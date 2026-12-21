const projects = [
  {
    title: "EVRSHS Learning Management System",
    description: "A school-focused platform for organizing courses and learning activities.",
    year: "2026",
    role: "Web Application",
    image: "image7.jpg",
    label: "LEARNING PLATFORM",
    overview: "A web-based learning management system designed around the needs of a school environment, with separate areas for administrators, teachers, and students.",
    problem: "Learning materials, class activities, and student information become difficult to organize when handled across separate tools.",
    solution: "Built a centralized platform with role-based access, course pages, learning activities, and structured workflows.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    demo: "",
    github: ""
  },
  {
    title: "Research & Prototype Development",
    description: "Designing, building, and testing functional hardware and software research prototypes.",
    year: "2026",
    role: "Research & Prototyping",
    image: "image2.jpg",
    label: "RESEARCH & PROTOTYPES",
    overview: "Hands-on research and prototyping focused on turning technical concepts into working, testable models using microcontrollers, sensors, and custom code.",
    problem: "Moving from an idea or research paper to a working system requires iterative testing, circuit integration, and real-world validation.",
    solution: "Developed proof-of-concept prototypes by combining hardware assembly, embedded programming, data collection, and iterative refinement.",
    tech: ["Prototyping", "Research", "Arduino", "Sensors", "C++"],
    demo: "",
    github: ""
  },
  {
    title: "Robotics & Automation Activities",
    description: "Hands-on electronics and programming activities for learning.",
    year: "2025–2026",
    role: "Teaching & Prototyping",
    image: "image3.jpg",
    label: "ROBOTICS",
    overview: "A collection of classroom and prototype activities involving microcontrollers, electronic components, sensors, and basic automation logic.",
    problem: "Students benefit from seeing how programming concepts connect directly to physical components and real input/output behavior.",
    solution: "Created practical exercises that connect code, circuit assembly, testing, and clear system explanation.",
    tech: ["Arduino", "ESP32", "C++", "Electronics", "Sensors"],
    demo: "",
    github: ""
  },
  {
    title: "Web Development Exercises",
    description: "Responsive websites and small applications built for practice.",
    year: "2025–2026",
    role: "Frontend Development",
    image: "image6.jpg",
    label: "WEB DEVELOPMENT",
    overview: "A set of web development exercises focused on page structure, responsive layouts, user interaction, and clean presentation.",
    problem: "A useful interface must remain clear and usable on both desktop and mobile devices.",
    solution: "Built responsive pages with semantic HTML, reusable CSS patterns, and lightweight JavaScript.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
    demo: "",
    github: ""
  }
];

const grid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[ch]);
}

function renderProjects() {
  grid.innerHTML = projects.map((p, i) => `
    <article class="project-card" data-index="${i}" tabindex="0" role="button">
      <div class="project-thumb">
        <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" loading="lazy"
          onerror="this.outerHTML='<span class=\\'thumb-label\\'>${escapeHTML(p.label)}</span>'">
      </div>
      <div class="project-body">
        <div class="project-top">
          <span>${escapeHTML(p.role)}</span>
          <span>${escapeHTML(p.year)}</span>
        </div>
        <h3>${escapeHTML(p.title)}</h3>
        <p>${escapeHTML(p.description)}</p>
        <div class="tag-list">
          ${p.tech.slice(0, 4).map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

function openModal(index) {
  const p = projects[index];
  if (!p) return;
  document.getElementById("modalMeta").textContent = `${p.year} · ${p.role}`;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalOverview").textContent = p.overview;
  document.getElementById("modalProblem").textContent = p.problem;
  document.getElementById("modalSolution").textContent = p.solution;
  document.getElementById("modalTech").innerHTML = p.tech
    .map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("");

  const links = [];
  if (p.demo) links.push(`<a class="modal-link" href="${escapeHTML(p.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);
  if (p.github) links.push(`<a class="modal-link" href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`);
  document.getElementById("modalLinks").innerHTML = links.join("") || `<span class="modal-meta" style="margin:0">Links coming soon</span>`;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

grid.addEventListener("click", e => {
  const card = e.target.closest("[data-index]");
  if (card) openModal(Number(card.dataset.index));
});
grid.addEventListener("keydown", e => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const card = e.target.closest("[data-index]");
  if (card) { e.preventDefault(); openModal(Number(card.dataset.index)); }
});
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// Mobile menu toggle
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});
mainNav.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Copy emaild
document.getElementById("copyEmail").addEventListener("click", async e => {
  const email = e.currentTarget.dataset.email;
  const status = document.getElementById("copyStatus");
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "Email copied to clipboard!";
  } catch {
    status.textContent = "Copy unavailable — please select the email directly.";
  }
  setTimeout(() => { status.textContent = ""; }, 2400);
});

// Active nav highlight on scroll
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-40% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

document.getElementById("currentYear").textContent = new Date().getFullYear();
renderProjects();
