(() => {
  const galleryImages = {
    games: ["arcade-retro","pixel-game","game-controller","retro-console"],
    galeria: ["urban-night","mountain-landscape","abstract-art","city-lights"],
    timao: ["football-stadium","black-white-football","stadium-lights","football-crowd"],
    trabalho: ["technology-workspace","computer-desk","network-cables","modern-office"],
    download: ["digital-files","computer-setup","abstract-gradient","tech-devices"],
    links: ["internet-network","connected-world","coding-screen","digital-grid"]
  };

  // O parâmetro aleatório muda a seleção de imagem a cada carregamento da página.
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const key = carousel.dataset.carousel;
    const seeds = galleryImages[key] || galleryImages.galeria;
    const shuffled = [...seeds].sort(() => Math.random() - 0.5);
    let index = Math.floor(Math.random() * shuffled.length);
    const img = carousel.querySelector("img");
    const count = carousel.querySelector("[data-count]");
    const render = () => {
      const seed = shuffled[index] + "-" + Math.random().toString(36).slice(2, 7);
      img.src = `https://picsum.photos/seed/${encodeURIComponent(seed)}/1000/560`;
      count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(shuffled.length).padStart(2, "0")}`;
    };
    carousel.querySelector("[data-prev]").addEventListener("click", () => { index = (index - 1 + shuffled.length) % shuffled.length; render(); });
    carousel.querySelector("[data-next]").addEventListener("click", () => { index = (index + 1) % shuffled.length; render(); });
    render();
  });

  const nav = document.getElementById("mainNav");
  document.getElementById("menuToggle").addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  const modal = document.getElementById("adminModal");
  const password = document.getElementById("adminPassword");
  const panel = document.getElementById("adminPanel");
  const gate = document.querySelector(".admin-gate");
  const error = document.getElementById("loginError");
  const openModal = () => { modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); password.value = ""; error.textContent = ""; setTimeout(() => password.focus(), 50); };
  const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
  document.getElementById("openAdmin").addEventListener("click", openModal);
  document.getElementById("closeModal").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  document.getElementById("adminForm").addEventListener("submit", e => {
    e.preventDefault();
    if (password.value === "2103") {
      closeModal();
      gate.hidden = true;
      panel.hidden = false;
      document.getElementById("adminFeedback").textContent = "Você entrou com sucesso.";
    } else {
      error.textContent = "Senha incorreta. Tente novamente.";
      password.select();
    }
  });
  document.getElementById("logoutAdmin").addEventListener("click", () => {
    panel.hidden = true; gate.hidden = false; password.value = "";
  });
  document.getElementById("showVersion").addEventListener("click", () => {
    document.getElementById("adminFeedback").textContent = "Fernando Sato — Versão 1.0 — 06/12/2026 20:47";
  });

  const toast = document.getElementById("toast");
  document.querySelectorAll(".subcard").forEach(card => card.addEventListener("click", e => {
    e.preventDefault();
    toast.textContent = `${card.dataset.note} — espaço reservado para adicionar conteúdo.`;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2300);
  }));
})();
