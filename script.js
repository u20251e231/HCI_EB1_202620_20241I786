document.addEventListener("DOMContentLoaded", () => {
  const statusBar = document.getElementById("statusBar");

  function setStatus(message) {
    statusBar.textContent = `Estado: ${message}`;
  }

  /* ========================================================================
     1. NAVEGACIÓN ENTRE LAS TRES INTERFACES (Buscar | Orientar | Recomendación)
     ======================================================================== */
  const segmentNames = {
    buscar: "Segmento 1 (Practicante · Buscar)",
    orientar: "Segmento 2 (Con experiencia · Orientar)",
    recomendacion: "Segmento 3 (Tecnología · Recomendación)"
  };

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".segment-section");

  function switchSegment(targetId) {
    if (!segmentNames[targetId]) return;

    navLinks.forEach((btn) => {
      const active = btn.dataset.segment === targetId;
      btn.classList.toggle("active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    sections.forEach((sec) => {
      const match = sec.id === targetId;
      sec.hidden = !match;
      sec.classList.toggle("active", match);
    });

    closeDropdowns();
    setStatus(`Navegando en ${segmentNames[targetId]}.`);
  }

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => switchSegment(btn.dataset.segment));
  });

  document.getElementById("brandLink").addEventListener("click", (e) => {
    e.preventDefault();
    switchSegment("buscar");
  });

  /* ========================================================================
     2. MENÚ HAMBURGUESA, PERFIL Y ACCESIBILIDAD HCI
     ======================================================================== */
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const hamburgerMenu = document.getElementById("hamburgerMenu");
  const profileBtn = document.getElementById("profileBtn");
  const profileMenu = document.getElementById("profileMenu");

  function closeDropdowns() {
    hamburgerMenu.hidden = true;
    hamburgerBtn.setAttribute("aria-expanded", "false");
    profileMenu.hidden = true;
    profileBtn.setAttribute("aria-expanded", "false");
  }

  hamburgerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = hamburgerMenu.hidden;
    closeDropdowns();
    hamburgerMenu.hidden = !open;
    hamburgerBtn.setAttribute("aria-expanded", String(open));
  });

  profileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = profileMenu.hidden;
    closeDropdowns();
    profileMenu.hidden = !open;
    profileBtn.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".dropdown-item").forEach((item) => {
    item.addEventListener("click", () => switchSegment(item.dataset.nav));
  });

  document.getElementById("largeTextCheck").addEventListener("change", (e) => {
    document.documentElement.classList.toggle("large-text", e.target.checked);
    setStatus(e.target.checked ? "Texto ampliado activado." : "Tamaño de texto estándar.");
  });

  document.addEventListener("click", (e) => {
    if (!hamburgerMenu.contains(e.target) && !profileMenu.contains(e.target)) {
      closeDropdowns();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDropdowns();
  });

  /* ========================================================================
     3. SIMULACIÓN DE IA CON CONTROL DEL USUARIO
        (Activar, Desactivar, Modificar, Guardar y Rechazar/Cancelar)
     ======================================================================== */
  const initialAiTexts = {};

  document.querySelectorAll("[data-ai-card]").forEach((card) => {
    const id = card.dataset.aiCard;
    const badge = card.querySelector("[data-ai-badge]");
    const textEl = card.querySelector("[data-ai-text]");
    const editor = card.querySelector("[data-ai-editor]");
    const input = card.querySelector(".ai-input");

    initialAiTexts[id] = textEl.textContent.trim();
    let isActive = true;

    // Activar / Desactivar
    card.querySelector("[data-ai-toggle]").addEventListener("click", () => {
      isActive = !isActive;
      editor.hidden = true;
      textEl.classList.toggle("is-muted", !isActive);
      badge.textContent = isActive ? "Activa" : "Desactivada";
      badge.className = isActive ? "ai-badge badge-active" : "ai-badge badge-inactive";
      setStatus(isActive ? "Asistente IA activado." : "Asistente IA desactivado por el usuario.");
    });

    // Modificar (abrir editor)
    card.querySelector("[data-ai-edit]").addEventListener("click", () => {
      input.value = textEl.textContent.trim();
      editor.hidden = false;
      input.focus();
    });

    // Guardar edición
    card.querySelector("[data-ai-save]").addEventListener("click", () => {
      const value = input.value.trim();
      if (!value) {
        setStatus("Ingresa una recomendación válida antes de guardar.");
        return;
      }
      isActive = true;
      textEl.textContent = value;
      textEl.classList.remove("is-muted");
      editor.hidden = true;
      badge.textContent = "Modificada";
      badge.className = "ai-badge badge-modified";
      setStatus("Recomendación de IA modificada y guardada.");
    });

    // Cancelar edición
    card.querySelector("[data-ai-cancel-edit]").addEventListener("click", () => {
      editor.hidden = true;
    });

    // Guardar material / aceptar sugerencia
    card.querySelector("[data-ai-accept]").addEventListener("click", () => {
      if (!isActive) {
        setStatus("Activa el asistente IA primero para guardar la sugerencia.");
        return;
      }
      badge.textContent = "Guardada";
      badge.className = "ai-badge badge-active";
      setStatus("Sugerencia de IA guardada en tu perfil.");
    });

    // Rechazar / Cancelar sugerencia
    card.querySelector("[data-ai-reject]").addEventListener("click", () => {
      isActive = false;
      editor.hidden = true;
      textEl.classList.add("is-muted");
      badge.textContent = "Rechazada";
      badge.className = "ai-badge badge-rejected";
      setStatus("Sugerencia de IA cancelada y rechazada por el usuario.");
    });
  });

  // Restablecer todos los asistentes IA desde menú hamburguesa
  document.getElementById("resetAllBtn").addEventListener("click", () => {
    document.querySelectorAll("[data-ai-card]").forEach((card) => {
      const id = card.dataset.aiCard;
      card.querySelector("[data-ai-text]").textContent = initialAiTexts[id];
      card.querySelector("[data-ai-text]").classList.remove("is-muted");
      card.querySelector("[data-ai-editor]").hidden = true;
      const badge = card.querySelector("[data-ai-badge]");
      badge.textContent = "Activa";
      badge.className = "ai-badge badge-active";
    });
    closeDropdowns();
    setStatus("Todos los asistentes IA fueron restablecidos.");
  });

  /* ========================================================================
     4. SEGMENTO 1: PRACTICANTE (Búsqueda, Orientación y Requisitos)
     ======================================================================== */
  const materialSearch = document.getElementById("materialSearch");
  const materialItems = document.querySelectorAll(".material-item");
  const materialDetailBox = document.getElementById("materialDetailBox");

  materialSearch.addEventListener("input", () => {
    const query = materialSearch.value.trim().toLowerCase();
    materialItems.forEach((item) => {
      const matches = item.dataset.name.includes(query) || item.textContent.toLowerCase().includes(query);
      item.style.display = matches ? "" : "none";
    });
  });

  document.querySelectorAll(".detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      materialDetailBox.textContent = btn.dataset.detail;
      materialDetailBox.hidden = false;
      setStatus("Mostrando detalle comprensible del material.");
    });
  });

  let guideStep = 0;
  const guideMessages = [
    "Paso 1: Verifica que tu pieza esté fija con prensas antes de usar herramientas.",
    "Paso 2: Lija siempre en dirección de la veta de la madera para un acabado suave.",
    "Paso 3: Limpia el polvo del banco y guarda tus herramientas al finalizar."
  ];
  document.getElementById("startGuideBtn").addEventListener("click", () => {
    document.getElementById("guideText").textContent = guideMessages[guideStep];
    guideStep = (guideStep + 1) % guideMessages.length;
    setStatus("Orientación y acompañamiento actualizados según tu perfil.");
  });

  document.getElementById("confirmReqBtn").addEventListener("click", (e) => {
    e.target.textContent = "Requisitos confirmados ✓";
    setStatus("Requisitos de seguridad confirmados por el practicante.");
  });

  /* ========================================================================
     5. SEGMENTO 2: CON EXPERIENCIA (Equipos libres, Comparador y Progreso)
     ======================================================================== */
  let onlyFree = false;
  const filterFreeBtn = document.getElementById("filterFreeBtn");
  filterFreeBtn.addEventListener("click", () => {
    onlyFree = !onlyFree;
    document.querySelectorAll(".equip-item").forEach((item) => {
      const hide = onlyFree && item.dataset.status !== "libre";
      item.style.display = hide ? "none" : "";
    });
    filterFreeBtn.textContent = onlyFree ? "Mostrar todos" : "Mostrar solo libres";
    setStatus(onlyFree ? "Filtro activo: solo equipos disponibles." : "Mostrando todos los equipos.");
  });

  const materialSpecs = {
    pino: "Madera Pino (ligera, fácil de trabajar, costo moderado)",
    mdf: "Tablero MDF (superficie lisa, uniforme, ideal para interiores)",
    roble: "Madera Roble (alta resistencia, duradera, acabado profesional)"
  };

  document.getElementById("compareBtn").addEventListener("click", () => {
    const a = document.getElementById("matA").value;
    const b = document.getElementById("matB").value;
    const result = document.getElementById("compareResult");
    if (a === b) {
      result.textContent = `Seleccionaste el mismo material: ${materialSpecs[a]}. Elige otro para comparar.`;
    } else {
      result.textContent = `${materialSpecs[a]}  VS  ${materialSpecs[b]}.`;
    }
    setStatus("Comparación de materiales actualizada.");
  });

  let progress = 50;
  const progressStages = {
    0: "Etapa: Preparación de materiales.",
    25: "Etapa: Trazado y medición.",
    50: "Etapa: Corte y ensamblaje de estructura.",
    75: "Etapa: Lijado y revisión de ajustes.",
    100: "Etapa: Trabajo finalizado y verificado."
  };

  function renderProgress() {
    document.getElementById("progressPercent").textContent = `${progress}%`;
    document.getElementById("progressBar").style.width = `${progress}%`;
    document.getElementById("progressStage").textContent = progressStages[progress];
  }

  document.getElementById("advanceWorkBtn").addEventListener("click", () => {
    progress = Math.min(100, progress + 25);
    renderProgress();
    setStatus(`Progreso del trabajo actualizado al ${progress}%.`);
  });

  document.getElementById("resetWorkBtn").addEventListener("click", () => {
    progress = 0;
    renderProgress();
    setStatus("Progreso del trabajo reiniciado a 0%.");
  });

  /* ========================================================================
     6. SEGMENTO 3: TECNOLOGÍA (Tutoriales, Sectores y Voz Clara)
     ======================================================================== */
  const tutorialSteps = [
    "Paso 1 de 3: Enciende el equipo y verifica la base despejada.",
    "Paso 2 de 3: Selecciona una plantilla guiada en la pantalla táctil.",
    "Paso 3 de 3: Presiona Iniciar y observa el indicador verde de avance."
  ];
  let currentTut = 0;
  document.getElementById("nextTutorialBtn").addEventListener("click", () => {
    currentTut = (currentTut + 1) % tutorialSteps.length;
    document.getElementById("tutorialText").textContent = tutorialSteps[currentTut];
    setStatus(`Tutorial didáctico: mostrando paso ${currentTut + 1} de 3.`);
  });

  const sectorInfoBox = document.getElementById("sectorInfoBox");
  document.querySelectorAll(".sector-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sectorInfoBox.textContent = btn.dataset.sectorInfo;
      sectorInfoBox.hidden = false;
      setStatus("Explorando recomendación de sector desconocido.");
    });
  });

  // Síntesis de voz clara nativa (Web Speech API)
  const voiceText = document.getElementById("voiceInstructionText").textContent.trim();

  document.getElementById("speakBtn").addEventListener("click", () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(voiceText);
      utterance.lang = "es-ES";
      utterance.rate = 0.92; // Ritmo pausado y claro (HCI)
      window.speechSynthesis.speak(utterance);
      setStatus("Reproduciendo instrucciones didácticas con voz clara.");
    } else {
      setStatus("Tu navegador no soporta síntesis de voz; sigue las instrucciones en pantalla.");
    }
  });

  document.getElementById("stopSpeakBtn").addEventListener("click", () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("Lectura por voz detenida.");
  });
});