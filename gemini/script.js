// =========================================================================
// CONFIGURAÇÃO INICIAL E VERSIONAMENTO DO RODAPÉ ESTÁTICO
// =========================================================================
const DEFAULT_VERSION = "1.0";
const DEFAULT_DATETIME = "06/12/2026 20:26";
const ADM_PASSCODE = "2103";

// Gera banners SVG embutidos elegantes para funcionamento 100% offline/online sem links quebrados
function createSlideSVG(title, subtitle, color1, color2, icon) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="420" viewBox="0 0 1200 420">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color1}"/>
          <stop offset="100%" stop-color="${color2}"/>
        </linearGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="1200" height="420" fill="url(#g)"/>
      <rect width="1200" height="420" fill="url(#grid)"/>
      <circle cx="1020" cy="210" r="170" fill="rgba(255,255,255,0.05)"/>
      <text x="960" y="235" font-size="120" text-anchor="middle">${icon}</text>
      <text x="75" y="185" fill="#ffffff" font-family="Arial, sans-serif" font-size="44" font-weight="bold">${title}</text>
      <text x="75" y="235" fill="rgba(255,255,255,0.82)" font-family="Arial, sans-serif" font-size="24">${subtitle}</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Banco de imagens por seção (cada visualização embaralha aleatoriamente a ordem)
const CAROUSEL_DATA = {
  games: [
    { title: "Arcade Clássicos", subtitle: "Fliperamas lendários direto na sua tela", img: createSlideSVG("ARCADE CLASSICS", "Street Fighter, KOF, Metal Slug & MAME", "#1e1b4b", "#312e81", "🕹️") },
    { title: "Nintendo & Super Nes", subtitle: "A era dourada 8-Bit e 16-Bit", img: createSlideSVG("NINTENDO & SUPER NES", "Mario, Zelda, Donkey Kong & Chrono Trigger", "#7f1d1d", "#991b1b", "🍄") },
    { title: "Mega Drive & Emuladores", subtitle: "16-Bit SEGA, ROMs e pacotes prontos", img: createSlideSVG("MEGA DRIVE & ROMS", "Sonic, Streets of Rage & Multi-Emuladores", "#0f172a", "#1d4ed8", "🦔") }
  ],
  galeria: [
    { title: "Coleção Retrô", subtitle: "Consoles, cartuchos e controles clássicos", img: createSlideSVG("GALERIA RETRÔ", "Hardware clássico e setups nostálgicos", "#064e3b", "#047857", "📸") },
    { title: "Artes & Capas", subtitle: "Ilustrações e box arts restauradas", img: createSlideSVG("ARTES & BOX ARTS", "Acervo visual em alta definição", "#3b0764", "#6b21a8", "🎨") },
    { title: "Registros Especiais", subtitle: "Momentos marcantes e eventos", img: createSlideSVG("REGISTROS ESPECIAIS", "Destaques fotográficos do portal", "#1e293b", "#334155", "🖼️") }
  ],
  timao: [
    { title: "Sport Club Corinthians Paulista", subtitle: "Desde 1910 — O Time do Povo", img: createSlideSVG("TODO PODEROSO TIMÃO", "Tradição, Raça e Fiel Torcida desde 1910", "#09090b", "#27272a", "🦅") },
    { title: "Conquistas Mundiais", subtitle: "Bicampeão Mundial FIFA 2000 & 2012", img: createSlideSVG("GALERIA DE TÍTULOS", "Mundial, Libertadores, Brasileirão e Paulistão", "#18181b", "#3f3f46", "🏆") },
    { title: "Neo Química Arena & Wallpapers", subtitle: "A casa da Fiel em alta resolução", img: createSlideSVG("FOTOS & WALLPAPERS", "Imagens históricas e papéis de parede 4K", "#000000", "#1f2937", "⚽") }
  ],
  trabalho: [
    { title: "Claro Estoque 1 & 2", subtitle: "Gestão inteligente de inventário e materiais", img: createSlideSVG("CLARO ESTOQUE", "Controle operacional e rastreamento em tempo real", "#7f1d1d", "#b91c1c", "📦") },
    { title: "Gestão de Equipamentos", subtitle: "Controle técnico de ativos e dispositivos", img: createSlideSVG("EQUIPAMENTOS", "Inventário técnico e manutenção preventiva", "#0c4a6e", "#0369a1", "🛠️") },
    { title: "Operações Tivit", subtitle: "Fluxos corporativos e suporte integrado", img: createSlideSVG("PORTAL TIVIT", "Processos, relatórios e produtividade", "#1e1b4b", "#4338ca", "🏢") }
  ],
  download: [
    { title: "Pacotes Games", subtitle: "Emuladores configurados e ROMs organizadas", img: createSlideSVG("DOWNLOAD: GAMES", "Emuladores, BIOS e coleções retrô", "#14532d", "#15803d", "🎮") },
    { title: "Arquivos de Trabalho", subtitle: "Planilhas, ferramentas e documentação", img: createSlideSVG("DOWNLOAD: TRABALHO", "Modelos e utilitários corporativos", "#1e3a8a", "#2563eb", "💼") },
    { title: "Fotos & Wallpapers", subtitle: "Pacotes em Full HD e 4K prontos para baixar", img: createSlideSVG("DOWNLOAD: WALLPAPERS", "Fundos de tela Games e Corinthians", "#4c1d95", "#6d28d9", "⬇️") }
  ],
  links: [
    { title: "Hub Central de Projetos", subtitle: "GitHub Pages, Vercel e Cloudflare Workers", img: createSlideSVG("CENTRAL DE LINKS", "Acesso rápido a todos os 13 portais", "#0f172a", "#0284c7", "🔗") },
    { title: "Sistemas em Nuvem", subtitle: "Aplicações hospedadas na Vercel e Workers", img: createSlideSVG("VERCEL & WORKERS", "Infraestrutura rápida e disponível 24/7", "#111827", "#0d9488", "☁️") },
    { title: "Sato Gamer & Repositórios", subtitle: "Portais pessoais e código-fonte aberto", img: createSlideSVG("SATO GAMER & GITHUB", "Projetos web e experimentos técnicos", "#1e1b4b", "#4f46e5", "🚀") }
  ],
  adm: [
    { title: "Painel Administrativo", subtitle: "Acesso protegido por credencial numérica", img: createSlideSVG("ÁREA RESTRITA ADM", "Controle de versão e manutenção do sistema", "#451a03", "#92400e", "🔐") },
    { title: "Versionamento Dinâmico", subtitle: "Atualização instantânea de versão e timestamp", img: createSlideSVG("CONTROLE DE VERSÃO", "Registro preciso de atualizações no rodapé", "#78350f", "#b45309", "⚙️") }
  ],
  contato: [
    { title: "Canais de Atendimento", subtitle: "Conecte-se via GitHub ou formulário direto", img: createSlideSVG("ENTRE EM CONTATO", "Dúvidas, sugestões e suporte técnico", "#064e3b", "#0f766e", "📬") },
    { title: "Comunidade & Suporte", subtitle: "Feedback contínuo para evolução do portal", img: createSlideSVG("FALE COM FERNANDO SATO", "Canal direto para projetos e parcerias", "#1e293b", "#0284c7", "💬") }
  ]
};

// Algoritmo Fisher-Yates para embaralhamento aleatório real a cada visualização
function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Inicializa todos os carrosséis randomizados
function initAllCarousels() {
  document.querySelectorAll(".carousel-wrapper").forEach((wrapper) => {
    const key = wrapper.dataset.carousel;
    const rawItems = CAROUSEL_DATA[key] || [];
    const items = shuffleArray(rawItems); // Ordem aleatória a cada visualização!

    const track = wrapper.querySelector(".carousel-track");
    const caption = wrapper.querySelector(".carousel-caption");
    const dotsContainer = wrapper.querySelector(".carousel-dots");
    const prevBtn = wrapper.querySelector(".prev");
    const nextBtn = wrapper.querySelector(".next");

    track.innerHTML = "";
    dotsContainer.innerHTML = "";

    let currentIndex = 0;

    items.forEach((item, idx) => {
      const slide = document.createElement("div");
      slide.className = "carousel-slide";
      slide.innerHTML = `<img src="${item.img}" alt="${item.title}" loading="lazy" />`;
      track.appendChild(slide);

      const dot = document.createElement("button");
      dot.className = "carousel-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      if (items[currentIndex]) {
        caption.textContent = `${items[currentIndex].title} — ${items[currentIndex].subtitle}`;
      }
      dotsContainer.querySelectorAll(".carousel-dot").forEach((d, idx) => {
        d.classList.toggle("active", idx === currentIndex);
      });
    }

    function goToSlide(index) {
      currentIndex = (index + items.length) % items.length;
      updateCarousel();
    }

    prevBtn.onclick = () => goToSlide(currentIndex - 1);
    nextBtn.onclick = () => goToSlide(currentIndex + 1);

    // Rotação automática suave
    if (wrapper._intervalId) clearInterval(wrapper._intervalId);
    wrapper._intervalId = setInterval(() => goToSlide(currentIndex + 1), 5500);

    updateCarousel();
  });
}

// =========================================================================
// CONTROLE DO RODAPÉ ESTÁTICO & VERSÃO
// =========================================================================
function formatNowBR() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

function renderFooter() {
  const savedVersion = localStorage.getItem("fs_portal_version") || DEFAULT_VERSION;
  const savedDate = localStorage.getItem("fs_portal_datetime") || DEFAULT_DATETIME;
  const footerEl = document.getElementById("footerText");
  if (footerEl) {
    footerEl.textContent = `Fernando Sato - Versão ${savedVersion} - ${savedDate}`;
  }
}

// =========================================================================
// AUTENTICAÇÃO SEÇÃO ADM (SENHA: 2103)
// =========================================================================
function initAdmSection() {
  const form = document.getElementById("admLoginForm");
  const passInput = document.getElementById("admPassword");
  const errorMsg = document.getElementById("admError");
  const lockBox = document.getElementById("admLockBox");
  const panel = document.getElementById("admPanel");
  const logoutBtn = document.getElementById("admLogoutBtn");
  const bumpBtn = document.getElementById("bumpVersionBtn");
  const resetBtn = document.getElementById("resetVersionBtn");
  const reshuffleBtn = document.getElementById("reshuffleAllBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (passInput.value.trim() === ADM_PASSCODE) {
      errorMsg.textContent = "";
      passInput.value = "";
      lockBox.classList.add("hidden");
      panel.classList.remove("hidden");
    } else {
      errorMsg.textContent = "Senha incorreta! Acesso negado.";
      passInput.value = "";
      passInput.focus();
    }
  });

  logoutBtn.addEventListener("click", () => {
    panel.classList.add("hidden");
    lockBox.classList.remove("hidden");
  });

  bumpBtn.addEventListener("click", () => {
    const current = parseFloat(localStorage.getItem("fs_portal_version") || DEFAULT_VERSION);
    const nextVersion = (current + 0.1).toFixed(1);
    const nowStr = formatNowBR();
    localStorage.setItem("fs_portal_version", nextVersion);
    localStorage.setItem("fs_portal_datetime", nowStr);
    renderFooter();
    alert(`Rodapé atualizado para: Fernando Sato - Versão ${nextVersion} - ${nowStr}`);
  });

  resetBtn.addEventListener("click", () => {
    localStorage.removeItem("fs_portal_version");
    localStorage.removeItem("fs_portal_datetime");
    renderFooter();
    alert(`Rodapé restaurado para: Fernando Sato - Versão ${DEFAULT_VERSION} - ${DEFAULT_DATETIME}`);
  });

  reshuffleBtn.addEventListener("click", () => {
    initAllCarousels();
    alert("Todos os carrosséis foram reembaralhados aleatoriamente!");
  });
}

// =========================================================================
// MENU MOBILE & FORMULÁRIO DE CONTATO
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderFooter();
  initAllCarousels();
  initAdmSection();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    contactFeedback.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato.";
    contactForm.reset();
  });
});
