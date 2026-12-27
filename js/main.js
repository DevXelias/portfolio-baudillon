(() => {
  const grid = document.getElementById("projects-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalAward = document.getElementById("modal-award");
  const modalStage = document.getElementById("modal-stage");
  const modalCaption = document.getElementById("modal-caption");
  const modalThumbs = document.getElementById("modal-thumbs");
  const modalMeta = document.getElementById("modal-meta");
  const modalDescription = document.getElementById("modal-description");
  const modalTech = document.getElementById("modal-tech");
  const modalActions = document.getElementById("modal-actions");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");

  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  let activeFilter = "all";
  let currentProjectIndex = -1;

  function safeUrl(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return encodeURI(path).replace(/'/g, "%27");
  }

  function hasVideo(project) {
    return Array.isArray(project.media) && project.media.some((m) => m.type === "video");
  }

  function createFallbackBox(title, path) {
    const div = document.createElement("div");
    div.className = "media-fallback";
    div.innerHTML = `<strong>${title}</strong><span>Placez le média dans :<br>${path}</span>`;
    return div;
  }

  function renderCards() {
    if (!grid) return;
    grid.innerHTML = "";

    const filtered = PROJECTS.filter((p) => {
      if (activeFilter === "all") return true;
      return Array.isArray(p.categories) && p.categories.includes(activeFilter);
    });

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Voir le projet ${project.title}`);

      const mediaDiv = document.createElement("div");
      mediaDiv.className = "card-media";

      const img = document.createElement("img");
      img.src = safeUrl(project.cover);
      img.alt = project.title;
      img.loading = "lazy";
      img.onerror = () => {
        img.replaceWith(createFallbackBox(project.title, project.cover));
      };
      mediaDiv.appendChild(img);

      if (hasVideo(project)) {
        const vidPill = document.createElement("span");
        vidPill.className = "card-video-pill";
        vidPill.textContent = "▶ Vidéo";
        mediaDiv.appendChild(vidPill);
      }

      const yearSpan = document.createElement("span");
      yearSpan.className = "card-year";
      yearSpan.textContent = project.year;
      mediaDiv.appendChild(yearSpan);

      if (project.award) {
        const awardSpan = document.createElement("span");
        awardSpan.className = "card-award";
        awardSpan.textContent = `★ ${project.award}`;
        mediaDiv.appendChild(awardSpan);
      }

      const body = document.createElement("div");
      body.className = "card-body";
      body.innerHTML = `
        <div class="card-meta">${project.type} · ${project.platform}</div>
        <h3 class="card-title">${project.title}</h3>
        <p class="card-role">${project.role}</p>
        <p class="card-excerpt">${project.summary}</p>
        <div class="tag-list">
          ${project.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      `;

      card.appendChild(mediaDiv);
      card.appendChild(body);

      const openHandler = () => openModalById(project.id);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      grid.appendChild(card);
    });
  }

  function renderStageItem(project, mediaItem) {
    modalStage.innerHTML = "";
    if (!mediaItem) return;

    if (mediaItem.type === "video") {
      const video = document.createElement("video");
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      if (project.cover) {
        video.poster = safeUrl(project.cover);
      }
      const source = document.createElement("source");
      source.src = safeUrl(mediaItem.src);
      source.type = "video/mp4";
      video.appendChild(source);
      video.onerror = () => {
        modalStage.innerHTML = "";
        modalStage.appendChild(createFallbackBox(mediaItem.label || project.title, mediaItem.src));
      };
      modalStage.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = safeUrl(mediaItem.src);
      img.alt = mediaItem.alt || project.title;
      img.onerror = () => {
        img.replaceWith(createFallbackBox(project.title, mediaItem.src));
      };
      modalStage.appendChild(img);
    }
  }

  function renderModal(index) {
    const project = PROJECTS[index];
    if (!project) return;
    currentProjectIndex = index;

    modalTitle.textContent = project.title;
    modalSubtitle.textContent = `${project.role} · ${project.year}`;

    if (project.award) {
      modalAward.textContent = `★ ${project.award}`;
      modalAward.hidden = false;
    } else {
      modalAward.hidden = true;
    }

    const mediaList = Array.isArray(project.media) ? project.media : [];
    if (mediaList.length > 0) {
      renderStageItem(project, mediaList[0]);
    } else {
      modalStage.innerHTML = "";
    }

    if (project.caption) {
      modalCaption.textContent = project.caption;
      modalCaption.hidden = false;
    } else {
      modalCaption.hidden = true;
    }

    modalThumbs.innerHTML = "";
    if (mediaList.length > 1) {
      mediaList.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `thumb-btn${idx === 0 ? " is-active" : ""}`;
        btn.setAttribute("aria-label", item.label || `Aperçu ${idx + 1}`);

        if (item.type === "video") {
          btn.innerHTML = `<span class="thumb-video-badge">▶ VIDÉO</span>`;
        } else {
          const thumbImg = document.createElement("img");
          thumbImg.src = safeUrl(item.src);
          thumbImg.alt = item.alt || "";
          btn.appendChild(thumbImg);
        }

        btn.addEventListener("click", () => {
          modalThumbs.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          renderStageItem(project, item);
        });

        modalThumbs.appendChild(btn);
      });
      modalThumbs.hidden = false;
    } else {
      modalThumbs.hidden = true;
    }

    modalMeta.innerHTML = `
      <div class="meta-cell"><span>Rôle</span><strong>${project.role}</strong></div>
      <div class="meta-cell"><span>Année</span><strong>${project.year}</strong></div>
      <div class="meta-cell"><span>Type</span><strong>${project.type}</strong></div>
      <div class="meta-cell"><span>Plateforme</span><strong>${project.platform}</strong></div>
    `;

    modalDescription.textContent = project.description;

    modalTech.innerHTML = project.tech.map((t) => `<span class="tag">${t}</span>`).join("");

    modalActions.innerHTML = "";
    if (Array.isArray(project.links) && project.links.length > 0) {
      project.links.forEach((lnk) => {
        const a = document.createElement("a");
        a.href = safeUrl(lnk.url);
        a.className = `btn ${lnk.primary ? "btn-primary" : "btn-secondary"}`;
        a.textContent = lnk.label;
        if (lnk.download) {
          a.setAttribute("download", "");
        } else {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        modalActions.appendChild(a);
      });
      modalActions.hidden = false;
    } else {
      modalActions.hidden = true;
    }

    const prevIndex = (index - 1 + PROJECTS.length) % PROJECTS.length;
    const nextIndex = (index + 1) % PROJECTS.length;
    prevBtn.textContent = `← ${PROJECTS[prevIndex].title}`;
    nextBtn.textContent = `${PROJECTS[nextIndex].title} →`;

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    history.replaceState(null, "", `#projet/${project.id}`);
  }

  function openModalById(id) {
    const idx = PROJECTS.findIndex((p) => p.id === id);
    if (idx !== -1) {
      renderModal(idx);
    }
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    // Pause any playing video when closing
    modalStage.querySelectorAll("video").forEach((v) => v.pause());
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (location.hash.startsWith("#projet/")) {
      history.replaceState(null, "", "#projets");
    }
  }

  // Filter buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFilter = btn.dataset.filter || "all";
      renderCards();
    });
  });

  // Modal controls
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const prevIndex = (currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      renderModal(prevIndex);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const nextIndex = (currentProjectIndex + 1) % PROJECTS.length;
      renderModal(nextIndex);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
  });

  // Mobile nav toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(expanded));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Contact form fallback via mailto (works without backend or cookies)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      // If you configure a Formspree endpoint in action="", remove this block or let it submit natively.
      if (!contactForm.dataset.endpoint) {
        e.preventDefault();
        const emailTarget = contactForm.dataset.email || "votre.email@exemple.com";
        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const senderEmail = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim() || "Contact via Portfolio";
        const message = document.getElementById("message").value.trim();

        const body = `Bonjour Alexis,\n\n${message}\n\n---\nDe : ${firstName} ${lastName} (${senderEmail})`;
        window.location.href = `mailto:${encodeURIComponent(emailTarget)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
    });
  }

  // Initial render + deep link support (#projet/slug)
  renderCards();
  if (location.hash.startsWith("#projet/")) {
    const slug = location.hash.replace("#projet/", "");
    openModalById(slug);
  }
})();
