/* =====================================================================
   AUTO SOLAR PHYSICS — YOUR PDF LIST
   Put your PDFs inside the "pdfs/" folder and update the filenames here.
   ===================================================================== */
const CURRICULUM = [
  {
    id: "mechanics",
    number: "01",
    title: "Mechanics",
    summary: "How objects move, why they speed up or slow down, and how forces and energy work.",
    handouts: [
      {
        code: "M1",
        title: "Motion, Speed & Distance–Time Graphs",
        desc: "Distance vs. displacement, average speed, and reading motion graphs.",
        grade: "7",
        pages: "PDF",
        pdf: "pdfs/M1-motion.pdf",
        solutionsPdf: ""
      },
      {
        code: "M2",
        title: "Forces & Newton’s Three Laws",
        desc: "Free-body diagrams, inertia, balanced forces, and everyday examples.",
        grade: "7",
        pages: "PDF",
        pdf: "pdfs/M2-forces.pdf",
        solutionsPdf: ""
      },
      {
        code: "M3",
        title: "Energy, Work & Simple Machines",
        desc: "Kinetic and potential energy, levers, pulleys, and energy conservation.",
        grade: "8",
        pages: "PDF",
        pdf: "pdfs/M3-energy.pdf",
        solutionsPdf: ""
      },
      {
        code: "M4",
        title: "Pressure, Density & Floating",
        desc: "Why heavy ships float, atmospheric pressure, and fluid basics.",
        grade: "8",
        pages: "PDF",
        pdf: "pdfs/M4-pressure.pdf",
        solutionsPdf: ""
      }
    ]
  },
  {
    id: "thermodynamics",
    number: "02",
    title: "Heat & Matter",
    summary: "Atoms, temperature, and how thermal energy moves through the world.",
    handouts: [
      {
        code: "T1",
        title: "Atoms, Temperature & States of Matter",
        desc: "Particle motion in solids, liquids, and gases; thermal expansion.",
        grade: "7",
        pages: "PDF",
        pdf: "pdfs/T1-matter.pdf",
        solutionsPdf: ""
      },
      {
        code: "T2",
        title: "Conduction, Convection & Radiation",
        desc: "How heat travels through metals, air currents, and sunlight.",
        grade: "8",
        pages: "PDF",
        pdf: "pdfs/T2-heat-transfer.pdf",
        solutionsPdf: ""
      }
    ]
  },
  {
    id: "waves-optics",
    number: "03",
    title: "Waves, Sound & Optics",
    summary: "Vibrations, sound waves, light rays, mirrors, and lenses.",
    handouts: [
      {
        code: "W1",
        title: "Waves & Sound",
        desc: "Wavelength, frequency, amplitude, echoes, and musical pitch.",
        grade: "7",
        pages: "PDF",
        pdf: "pdfs/W1-waves-sound.pdf",
        solutionsPdf: ""
      },
      {
        code: "W2",
        title: "Light, Mirrors & Lenses",
        desc: "Reflection, refraction in water, and ray diagrams for lenses.",
        grade: "8",
        pages: "PDF",
        pdf: "pdfs/W2-optics.pdf",
        solutionsPdf: ""
      }
    ]
  },
  {
    id: "electromagnetism",
    number: "04",
    title: "Electricity & Magnetism",
    summary: "Electric charge, circuits, magnets, and electromagnets.",
    handouts: [
      {
        code: "EM1",
        title: "Static Electricity & Electric Charge",
        desc: "Protons, electrons, attraction/repulsion, and lightning.",
        grade: "7",
        pages: "PDF",
        pdf: "pdfs/EM1-static.pdf",
        solutionsPdf: ""
      },
      {
        code: "EM2",
        title: "Current, Voltage & Circuits",
        desc: "Series vs. parallel circuits, circuit symbols, and Ohm’s Law intuition.",
        grade: "8",
        pages: "PDF",
        pdf: "pdfs/EM2-circuits.pdf",
        solutionsPdf: ""
      },
      {
        code: "EM3",
        title: "Magnets & Electromagnets",
        desc: "Magnetic field lines, Earth’s magnetism, and simple electric motors.",
        grade: "8",
        pages: "PDF",
        pdf: "pdfs/EM3-magnetism.pdf",
        solutionsPdf: ""
      }
    ]
  },
  {
    id: "solar-space",
    number: "05",
    title: "Solar & Space Physics",
    summary: "Gravity in the solar system, sunlight, and how solar panels produce power.",
    handouts: [
      {
        code: "S1",
        title: "Gravity, Orbits & Seasons",
        desc: "Why planets orbit the Sun, Moon phases, and Earth's tilt.",
        grade: "7",
        pages: "PDF",
        pdf: "pdfs/S1-orbits.pdf",
        solutionsPdf: ""
      },
      {
        code: "S2",
        title: "Solar Energy & Solar Panels",
        desc: "Turning sunlight into electricity and understanding solar power.",
        grade: "8",
        pages: "PDF",
        pdf: "pdfs/S2-solar-energy.pdf",
        solutionsPdf: ""
      }
    ]
  }
];

/* =====================================================================
   APPLICATION LOGIC
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("handouts-container");
  const sectionNav = document.getElementById("section-nav");
  const searchInput = document.getElementById("search-input");
  const gradeChips = document.querySelectorAll(".filter-chip");
  const totalCountEl = document.getElementById("total-count");

  const modal = document.getElementById("pdf-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const pdfFrame = document.getElementById("pdf-frame");
  const modalNewTab = document.getElementById("modal-newtab");
  const modalDownload = document.getElementById("modal-download");

  let activeGrade = "all";
  let searchQuery = "";

  // Dark Mode
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  if (localStorage.getItem("asp-theme") === "dark") {
    document.body.classList.add("dark");
    themeIcon.textContent = "☀";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("asp-theme", isDark ? "dark" : "light");
    themeIcon.textContent = isDark ? "☀" : "☾";
  });

  // Total Handout Count
  const totalHandouts = CURRICULUM.reduce((sum, sec) => sum + sec.handouts.length, 0);
  totalCountEl.textContent = `${totalHandouts} Handouts`;

  // Sidebar
  function renderSidebar() {
    sectionNav.innerHTML = CURRICULUM.map(
      (sec) => `
      <a class="section-link" href="#${sec.id}">
        <span>${sec.number}. ${sec.title}</span>
        <span class="section-count">${sec.handouts.length}</span>
      </a>`
    ).join("");
  }

  // Handouts List
  function renderHandouts() {
    const q = searchQuery.trim().toLowerCase();
    let html = "";
    let visibleTotal = 0;

    CURRICULUM.forEach((sec) => {
      const filtered = sec.handouts.filter((h) => {
        const matchesGrade = activeGrade === "all" || h.grade === activeGrade;
        const text = `${h.code} ${h.title} ${h.desc} ${sec.title}`.toLowerCase();
        const matchesSearch = !q || text.includes(q);
        return matchesGrade && matchesSearch;
      });

      if (filtered.length === 0) return;
      visibleTotal += filtered.length;

      const rows = filtered
        .map((h) => {
          const pdfPath = encodeURI(h.pdf);
          const solPath = h.solutionsPdf ? encodeURI(h.solutionsPdf) : "";
          return `
          <div class="handout-row">
            <span class="code-pill">${h.code}</span>
            <div>
              <h3 class="handout-title">${h.title}</h3>
              <p class="handout-desc">${h.desc}</p>
              <div class="handout-meta">
                <span>Grade ${h.grade}</span>
                ${h.pages ? `<span>• ${h.pages}</span>` : ""}
              </div>
            </div>
            <div class="handout-actions">
              <button class="btn btn-primary view-pdf-btn"
                data-code="${h.code}"
                data-title="${h.title}"
                data-pdf="${pdfPath}">
                View PDF
              </button>
              <a class="btn btn-secondary" href="${pdfPath}" download>
                Download
              </a>
              ${
                solPath
                  ? `<button class="btn btn-secondary view-pdf-btn"
                      data-code="${h.code} Sol"
                      data-title="${h.title} — Solutions"
                      data-pdf="${solPath}">
                      Solutions
                    </button>`
                  : ""
              }
            </div>
          </div>`;
        })
        .join("");

      html += `
      <section class="section-block" id="${sec.id}">
        <div class="section-header">
          <h2><span class="section-num">${sec.number}</span> ${sec.title}</h2>
        </div>
        <p class="section-summary">${sec.summary}</p>
        <div class="handout-table">${rows}</div>
      </section>`;
    });

    if (visibleTotal === 0) {
      html = `
      <div class="empty-state">
        <p><strong>No handouts match "${searchQuery}"</strong></p>
        <p>Try clearing your search or switching back to "All Grades".</p>
      </div>`;
    }

    container.innerHTML = html;

    document.querySelectorAll(".view-pdf-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPdfModal(btn.dataset.code, btn.dataset.title, btn.dataset.pdf);
      });
    });
  }

  // Modal Controls
  function openPdfModal(code, title, pdfUrl) {
    modalCode.textContent = code;
    modalTitle.textContent = title;
    pdfFrame.src = pdfUrl;
    modalNewTab.href = pdfUrl;
    modalDownload.href = pdfUrl;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closePdfModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    pdfFrame.src = "";
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closePdfModal);
  modalBackdrop.addEventListener("click", closePdfModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closePdfModal();
    }
  });

  // Search & Filters
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderHandouts();
  });

  gradeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      gradeChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeGrade = chip.dataset.grade;
      renderHandouts();
    });
  });

  renderSidebar();
  renderHandouts();
});