/* -------------------------------------------------------
   Project data: edit this array to add, remove, or update
   the portfolio project cards and their modal content.
   Replace demo/GitHub URLs with your real project links.
   ------------------------------------------------------- */

const projects = [
  {
    id: "lms",
    title: "EVRSHS Learning Management System",
    description: "A school-focused platform for organizing courses and learning activities.",
    year: "2026",
    role: "Web application",
    imageLabel: "LEARNING PLATFORM",
    overview: "A web-based learning management system concept designed around the needs of a school environment, with separate areas for administrators, teachers, and students.",
    problem: "Learning materials, class activities, and student information can become difficult to organize when they are handled across separate tools.",
    solution: "Build a centralized platform with role-based access, course pages, learning activities, and structured student and teacher workflows.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    demo: "",
    github: ""
  },
  {
    id: "iot-monitor",
    title: "ESP32 Monitoring Prototype",
    description: "A microcontroller-based prototype for sensor monitoring and alerts.",
    year: "2026",
    role: "Embedded systems",
    imageLabel: "IOT MONITORING",
    overview: "An embedded systems prototype exploring how sensor readings can be collected and presented for monitoring, with notification features as part of the system design.",
    problem: "Manual monitoring can delay awareness of changing environmental or equipment conditions.",
    solution: "Use a microcontroller and connected sensors to read system conditions and provide a clear local or remote alert when a defined threshold is reached.",
    tech: ["ESP32", "Sensors", "Arduino IDE", "C++", "IoT"],
    demo: "",
    github: ""
  },
  {
    id: "robotics",
    title: "Robotics & Automation Activities",
    description: "Hands-on electronics and programming activities for learning.",
    year: "2025–2026",
    role: "Teaching & prototyping",
    imageLabel: "ROBOTICS",
    overview: "A collection of classroom and prototype activities involving microcontrollers, electronic components, sensors, and basic automation logic.",
    problem: "Students benefit from seeing how programming concepts connect to physical components and real input/output behavior.",
    solution: "Create practical exercises that connect code, circuit assembly, testing, and explanation of how each system works.",
    tech: ["Arduino", "ESP32", "C++", "Electronics", "Sensors"],
    demo: "",
    github: ""
  },
  {
    id: "web-projects",
    title: "Web Development Exercises",
    description: "Responsive websites and small applications built for practice.",
    year: "2025–2026",
    role: "Frontend development",
    imageLabel: "WEB DEVELOPMENT",
    overview: "A set of web development exercises focused on page structure, responsive layouts, user interaction, and clear presentation of information.",
    problem: "A useful interface should be understandable and usable on both desktop and mobile devices.",
    solution: "Build responsive pages with semantic HTML, reusable CSS patterns, and JavaScript interactions without unnecessary visual effects.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
    demo: "",
    github: ""
  }
];

const projectGrid = document.getElementById("projectGrid");
const projectModalElement = document.getElementById("projectModal");
const projectModal = bootstrap.Modal.getOrCreateInstance(projectModalElement);

// Create one card for every project in the data array.
function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => `
    <div class="col-md-6">
      <article class="project-card">
        <div class="project-image" role="img" aria-label="${escapeHTML(project.imageLabel)} project placeholder">
          <span class="image-mark">${escapeHTML(project.imageLabel)}</span>
        </div>
        <div class="project-card-body">
          <h3 class="project-title">${escapeHTML(project.title)}</h3>
          <p class="project-description">${escapeHTML(project.description)}</p>
          <div class="project-meta">
            <span>${escapeHTML(project.year)}</span>
            <span>${escapeHTML(project.role)}</span>
          </div>
          <div class="tag-list">
            ${project.tech.slice(0, 4).map(tag => `<span class="tech-tag">${escapeHTML(tag)}</span>`).join("")}
          </div>
          <button class="project-open" type="button" data-project-index="${index}">
            View case study <span aria-hidden="true">↗</span>
          </button>
        </div>
      </article>
    </div>
  `).join("");
}

// Escape project text before inserting it into the page.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Populate and show the Bootstrap modal for the selected project.
function openProject(project) {
  document.getElementById("modalMeta").textContent = `${project.year} / ${project.role}`;
  document.getElementById("projectModalTitle").textContent = project.title;
  document.getElementById("modalOverview").textContent = project.overview;
  document.getElementById("modalProblem").textContent = project.problem;
  document.getElementById("modalSolution").textContent = project.solution;
  document.getElementById("modalTech").innerHTML = project.tech
    .map(tag => `<span class="tech-tag">${escapeHTML(tag)}</span>`).join("");

  setOptionalLink("modalDemo", project.demo, "Live Demo ↗");
  setOptionalLink("modalGithub", project.github, "GitHub ↗");
  projectModal.show();
}

// Hide a project link if no real URL has been added yet.
function setOptionalLink(elementId, url, label) {
  const link = document.getElementById(elementId);
  link.textContent = label;
  if (url && url.trim()) {
    link.href = url;
    link.classList.remove("d-none");
  } else {
    link.removeAttribute("href");
    link.classList.add("d-none");
  }
}

projectGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-project-index]");
  if (!button) return;
  const project = projects[Number(button.dataset.projectIndex)];
  if (project) openProject(project);
});

// Copy the email address using the Clipboard API, with a fallback.
document.getElementById("copyEmail").addEventListener("click", async event => {
  const button = event.currentTarget;
  const email = button.dataset.email;
  const status = document.getElementById("copyStatus");

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = email;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "absolute";
      temporaryInput.style.left = "-9999px";
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      document.execCommand("copy");
      temporaryInput.remove();
    }
    status.textContent = "Copied!";
  } catch (error) {
    status.textContent = "Copy unavailable";
  }

  window.setTimeout(() => { status.textContent = ""; }, 2200);
});

// Close the mobile navigation after a navigation link is selected.
document.querySelectorAll("#mainNav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    if (nav.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});

// Set the current year in the footer.
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Render the initial project grid.
renderProjects();
