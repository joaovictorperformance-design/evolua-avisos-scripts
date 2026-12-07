
/*
 * =========================================================
 * EVOLUA EDUCACAO - CAFE-TECH | EVOLUA EMPREGOS
 * VERSAO 1.0 - DEZEMBRO 2026
 * =========================================================
 *
 * EVENTO:
 * 09/12/2026 - 15h (Brasilia)
 *
 * FUNCIONALIDADES:
 * - Utiliza a imagem cadastrada no ENTER
 * - Banner inteiro clicavel para o grupo
 * - Cronometro regressivo real
 * - Design responsivo e animado
 * - Botao do WhatsApp antes da live
 * - Redirecionamento automatico ao Teams
 * - Redirecionamento unico por navegador
 * - Botao para retornar a transmissao
 * - Preserva o botao X nativo do ENTER
 * - Oculta "Nao mostrar novamente"
 *
 * MARCADOR HTML:
 * <span id="evolua-cafe-tech" style="display:none"></span>
 * =========================================================
 */

(() => {
  "use strict";

  const PATH = location.pathname
    .replace(/\/+$/, "")
    .toLowerCase();

  if (PATH !== "/inicio/painel") return;

  if (window.__evoluaCafeTechEmpregos) return;
  window.__evoluaCafeTechEmpregos = true;

  // =====================================================
  // CONFIGURACOES
  // =====================================================

  const CONFIG = {
    marker: "evolua-cafe-tech",

    title: "Cafe-Tech - Evolua Empregos",

    start: "2026-12-09T15:00:00-03:00",

    // Horario tecnico para parar o redirecionamento.
    end: "2026-12-09T17:00:00-03:00",

    group:
      "https://chat.whatsapp.com/CJ2BA22DwgYAGoPL5J3hKw",

    live:
      "https://teams.microsoft.com/meet/2530657683816232?p=7JbZU96dlzzXmWgh9L",

    storageKey:
      "evolua:cafetech-empregos:2026-12-09:redirected",

    maxWidth: 1300
  };

  const START = Date.parse(CONFIG.start);
  const END = Date.parse(CONFIG.end);

  let redirectedInMemory = false;
  let autoRedirectTimer = null;
  let displayTimer = null;

  // =====================================================
  // UTILITARIOS
  // =====================================================

  function create(tag, className = "", text = "") {
    const el = document.createElement(tag);

    if (className) el.className = className;
    if (text) el.textContent = text;

    return el;
  }

  function setStyles(el, styles) {
    if (!el) return;

    Object.entries(styles).forEach(([key, value]) => {
      el.style.setProperty(
        key,
        String(value),
        "important"
      );
    });
  }

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  // =====================================================
  // REDIRECIONAMENTO UNICO
  // =====================================================

  function wasRedirected() {
    if (redirectedInMemory) return true;

    try {
      if (
        localStorage.getItem(CONFIG.storageKey) === "1"
      ) {
        return true;
      }
    } catch (error) {}

    try {
      return (
        sessionStorage.getItem(CONFIG.storageKey) === "1"
      );
    } catch (error) {
      return false;
    }
  }

  function markRedirected() {
    redirectedInMemory = true;

    try {
      localStorage.setItem(CONFIG.storageKey, "1");
    } catch (error) {}

    try {
      sessionStorage.setItem(CONFIG.storageKey, "1");
    } catch (error) {}
  }

  function checkAutomaticRedirect() {
    if (wasRedirected()) return;

    const now = Date.now();

    if (now < START || now >= END) return;

    // Evita o redirecionamento em loop.
    markRedirected();

    console.info(
      "[Cafe-Tech] Redirecionando para o Teams."
    );

    window.location.assign(CONFIG.live);
  }

  // =====================================================
  // ESTILOS E ANIMACOES
  // =====================================================

  function injectStyles() {
    if (
      document.getElementById(
        "evolua-cafetech-styles"
      )
    ) return;

    const style = create("style");

    style.id = "evolua-cafetech-styles";

    style.textContent = `
      .ect-root,
      .ect-root * {
        box-sizing: border-box;
      }

      .ect-root {
        width: 100%;
        font-family: Arial, Helvetica, sans-serif;
      }

      .ect-banner-link {
        display: block;
        width: 100%;
        cursor: pointer;
        text-decoration: none !important;
      }

      .ect-banner {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 12px 12px 0 0;
      }

      .ect-banner-link:hover .ect-banner {
        filter: brightness(1.055);
      }

      .ect-panel {
        position: relative;
        overflow: hidden;
        padding: 19px 24px 21px;
        border: 1px solid #21638c;
        border-radius: 0 0 14px 14px;
        background:
          radial-gradient(
            ellipse at 50% 0%,
            rgba(12,156,207,.24),
            transparent 65%
          ),
          linear-gradient(
            125deg,
            #061b35 0%,
            #093654 52%,
            #061b35 100%
          );
        color: #ffffff;
        text-align: center;
      }

      .ect-panel::before {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(
          110deg,
          transparent 35%,
          rgba(255,204,53,.07) 50%,
          transparent 65%
        );
        transform: translateX(-120%);
        animation: ect-shine 8s linear infinite;
        pointer-events: none;
      }

      .ect-overline {
        position: relative;
        color: #ffcf42 !important;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin: 0 0 8px;
      }

      .ect-panel h2.ect-heading {
        position: relative;
        color: #ffffff !important;
        opacity: 1 !important;
        visibility: visible !important;
        text-align: center;
        font-family: Arial, Helvetica, sans-serif;
        font-size: clamp(18px,2.4vw,26px);
        font-weight: 900;
        line-height: 1.25;
        margin: 0 0 7px;
        text-shadow: 0 2px 8px rgba(0,0,0,.35);
      }

      .ect-gold {
        color: #ffd04c !important;
      }

      .ect-description {
        position: relative;
        color: #d6e7f4 !important;
        font-size: clamp(12px,1.25vw,15px);
        line-height: 1.45;
        margin: 0 0 13px;
      }

      .ect-clock {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: nowrap;
        gap: 7px;
        margin: 13px auto;
      }

      .ect-timebox {
        width: 78px;
        min-width: 0;
        padding: 10px 5px;
        border-radius: 11px;
        background: rgba(255,255,255,.075);
        border: 1px solid rgba(255,211,74,.45);
        box-shadow: 0 0 14px rgba(0,178,240,.10);
      }

      .ect-value {
        display: block;
        color: #ffffff !important;
        font-size: clamp(23px,3vw,35px);
        font-weight: 900;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }

      .ect-unit {
        display: block;
        margin-top: 5px;
        color: #c7d8e8 !important;
        font-size: 10px;
        letter-spacing: .8px;
      }

      .ect-colon {
        color: #ffd04c !important;
        font-size: 23px;
        font-weight: 900;
      }

      .ect-live {
        display: none;
        position: relative;
        justify-content: center;
        align-items: center;
        gap: 10px;
        margin: 14px auto;
        color: #ffffff !important;
        font-size: clamp(21px,3vw,33px);
        font-weight: 900;
      }

      .ect-dot {
        width: 13px;
        height: 13px;
        background: #ff435f;
        box-shadow: 0 0 15px #ff435f;
        border-radius: 50%;
        animation: ect-pulse 1.3s infinite;
      }

      .ect-message {
        position: relative;
        margin: 10px 0 13px;
        color: #d0e1ee !important;
        font-size: 13px;
        line-height: 1.4;
      }

      .ect-action {
        position: relative;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        min-height: 47px;
        padding: 12px 30px;
        border-radius: 10px;
        background: linear-gradient(
          135deg,
          #ffe05e,
          #f4a918
        );
        color: #082039 !important;
        font-size: 14px;
        font-weight: 900;
        text-decoration: none !important;
        box-shadow: 0 5px 24px rgba(255,191,35,.27);
        transition: filter .2s, transform .2s;
        animation: ect-button 2.8s infinite;
      }

      .ect-action:hover {
        color: #082039 !important;
        filter: brightness(1.08);
        transform: translateY(-2px);
      }

      .ect-note {
        position: relative;
        color: #a9c6dc !important;
        margin: 11px 0 0;
        font-size: 11px;
      }

      @keyframes ect-shine {
        to {transform: translateX(120%)}
      }

      @keyframes ect-pulse {
        0%,100% {opacity:1;transform:scale(1)}
        50% {opacity:.45;transform:scale(.8)}
      }

      @keyframes ect-button {
        0%,100% {
          box-shadow: 0 5px 20px rgba(255,191,35,.22);
        }
        50% {
          box-shadow: 0 5px 30px rgba(255,191,35,.52);
        }
      }

      @media(max-width:600px) {
        .ect-panel {
          padding: 15px 10px;
        }

        .ect-clock {
          gap: 3px;
        }

        .ect-timebox {
          width: 57px;
          padding: 9px 3px;
        }

        .ect-value {
          font-size: 23px;
        }

        .ect-unit {
          font-size: 8px;
        }

        .ect-colon {
          font-size: 15px;
        }

        .ect-action {
          width: 100%;
          max-width: 350px;
        }
      }

      @media(prefers-reduced-motion:reduce) {
        .ect-panel::before,
        .ect-dot,
        .ect-action {
          animation: none !important;
          transition: none !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  // =====================================================
  // CRONOMETRO
  // =====================================================

  function createTimebox(label, key) {
    const box = create("div", "ect-timebox");

    const number = create(
      "span",
      "ect-value",
      "00"
    );

    number.dataset.ectTime = key;

    const unit = create(
      "span",
      "ect-unit",
      label
    );

    box.append(number, unit);

    return box;
  }

  function createClock() {
    const clock = create("div", "ect-clock");

    clock.append(
      createTimebox("DIAS", "days"),
      create("span", "ect-colon", ":"),
      createTimebox("HORAS", "hours"),
      create("span", "ect-colon", ":"),
      createTimebox("MIN", "minutes"),
      create("span", "ect-colon", ":"),
      createTimebox("SEG", "seconds")
    );

    const wrapper = create("div");

    wrapper.dataset.ectCountdown = "1";
    wrapper.appendChild(clock);

    return wrapper;
  }

  function updateTime(root, ms) {
    const total = Math.max(
      0,
      Math.ceil(ms / 1000)
    );

    const values = {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60
    };

    Object.entries(values).forEach(([key, value]) => {
      const el = root.querySelector(
        `[data-ect-time="${key}"]`
      );

      if (!el) return;

      const formatted = String(value).padStart(2, "0");

      if (el.textContent !== formatted) {
        el.textContent = formatted;
      }
    });
  }

  // =====================================================
  // CONSTRUIR PAINEL
  // =====================================================

  function buildPanel() {
    const panel = create(
      "section",
      "ect-panel"
    );

    const overline = create(
      "div",
      "ect-overline",
      "QUARTA-FEIRA • 09/12 • 15H"
    );

    const heading = create(
      "h2",
      "ect-heading"
    );

    heading.dataset.ectHeading = "1";

    const description = create(
      "p",
      "ect-description"
    );

    description.dataset.ectDescription = "1";

    const countdown = createClock();

    const live = create(
      "div",
      "ect-live"
    );

    live.dataset.ectLive = "1";

    live.append(
      create("span", "ect-dot"),
      document.createTextNode("ESTAMOS AO VIVO!")
    );

    const message = create(
      "p",
      "ect-message"
    );

    message.dataset.ectMessage = "1";

    const action = create(
      "a",
      "ect-action"
    );

    action.dataset.ectAction = "1";
    action.target = "_blank";
    action.rel = "noopener noreferrer";

    const note = create(
      "p",
      "ect-note"
    );

    note.dataset.ectNote = "1";

    panel.append(
      overline,
      heading,
      description,
      countdown,
      live,
      message,
      action,
      note
    );

    return panel;
  }

  // =====================================================
  // TITULO COM DESTAQUE DOURADO
  // =====================================================

  function setHeading(el, normal, gold) {
    const key = normal + "|" + gold;

    if (el.dataset.ectHeadingKey === key) return;

    const first = create(
      "span",
      "",
      normal
    );

    const second = create(
      "span",
      "ect-gold",
      gold
    );

    setStyles(first, { color: "#ffffff" });
    setStyles(second, { color: "#ffd04c" });

    el.replaceChildren(
      first,
      document.createTextNode(" "),
      second
    );

    el.dataset.ectHeadingKey = key;
  }

  // =====================================================
  // ATUALIZAR ESTADO DO AVISO
  // =====================================================

  function updateDisplay(modal) {
    const root = modal.querySelector(
      '[data-ect-root="1"]'
    );

    if (!root) return;

    const heading = root.querySelector(
      '[data-ect-heading="1"]'
    );

    const description = root.querySelector(
      '[data-ect-description="1"]'
    );

    const countdown = root.querySelector(
      '[data-ect-countdown="1"]'
    );

    const live = root.querySelector(
      '[data-ect-live="1"]'
    );

    const message = root.querySelector(
      '[data-ect-message="1"]'
    );

    const action = root.querySelector(
      '[data-ect-action="1"]'
    );

    const note = root.querySelector(
      '[data-ect-note="1"]'
    );

    if (
      !heading ||
      !description ||
      !countdown ||
      !live ||
      !message ||
      !action ||
      !note
    ) return;

    const now = Date.now();

    if (now < START) {
      // ANTES DA LIVE

      countdown.style.display = "";
      live.style.display = "none";

      setHeading(
        heading,
        "O FUTURO DAS OPORTUNIDADES",
        "COMEÇA AQUI!"
      );

      description.textContent =
        "Conheça o Evolua Empregos: " +
        "uma nova conexão entre empresas, " +
        "candidatos e escolas parceiras.";

      updateTime(root, START - now);

      message.textContent =
        "Participe do grupo e receba " +
        "o link da transmissão no dia.";

      action.textContent =
        "ENTRAR NO GRUPO DO CAFÉ-TECH";

      action.href = CONFIG.group;

      note.textContent =
        "O link da live será enviado no WhatsApp.";

    } else if (now < END) {
      // LIVE EM ANDAMENTO

      countdown.style.display = "none";
      live.style.display = "flex";

      setHeading(
        heading,
        "CAFÉ-TECH",
        "EVOLUA EMPREGOS"
      );

      description.textContent =
        "A apresentação da nova ferramenta " +
        "já começou!";

      message.textContent =
        "Acompanhe as novidades e " +
        "os benefícios para sua escola.";

      action.textContent =
        "▶ VOLTAR PARA A LIVE";

      action.href = CONFIG.live;

      note.textContent =
        "Você pode acessar o administrativo " +
        "e retornar à transmissão quando quiser.";

    } else {
      // APOS O HORARIO PREVISTO

      countdown.style.display = "none";
      live.style.display = "none";

      setHeading(
        heading,
        "CAFÉ-TECH",
        "EVOLUA EMPREGOS"
      );

      description.textContent =
        "O horário previsto da live terminou.";

      message.textContent =
        "Continue acompanhando as novidades " +
        "no grupo dos parceiros.";

      action.textContent =
        "ACESSAR GRUPO DO CAFÉ-TECH";

      action.href = CONFIG.group;

      note.textContent =
        "Consulte o grupo para mais informações.";
    }
  }

  // =====================================================
  // OCULTAR BOTAO "NAO MOSTRAR NOVAMENTE"
  // =====================================================

  function hideNativeButton(modal) {
    if (modal.dataset.ectReady !== "1") return;

    const elements = modal.querySelectorAll(
      "button,a,input[type='button']," +
      "input[type='submit'],[role='button']"
    );

    elements.forEach(el => {
      const label = normalize(
        el.innerText ||
        el.value ||
        el.textContent ||
        el.getAttribute("aria-label")
      );

      if (label.includes("nao mostrar novamente")) {
        if (
          el.style.getPropertyValue("display") !==
          "none"
        ) {
          setStyles(el, {
            display: "none"
          });

          el.setAttribute("aria-hidden", "true");
        }
      }
    });
  }

  // =====================================================
  // MODAL RESPONSIVO
  // =====================================================

  function resizeModal(modal) {
    if (modal.dataset.ectReady !== "1") return;

    const dialog = modal.querySelector(
      ".modal-dialog"
    );

    const content = modal.querySelector(
      ".modal-content"
    );

    const body = modal.querySelector(
      ".modal-body"
    );

    if (!dialog || !content || !body) return;

    const mobile = window.innerWidth < 700;

    // Reserva espaco para o cronometro e CTA.
    const availableHeight = Math.max(
      220,
      window.innerHeight - 330
    );

    const width = Math.min(
      CONFIG.maxWidth,
      window.innerWidth * (mobile ? .96 : .94),
      Math.max(320, availableHeight * 16 / 9)
    );

    setStyles(dialog, {
      width: `${Math.floor(width)}px`,
      "max-width": "96vw",
      margin: mobile ? "8px auto" : "12px auto"
    });

    setStyles(content, {
      height: "auto",
      "min-height": "0",
      "max-height": "calc(100vh - 20px)",
      overflow: "auto"
    });

    setStyles(body, {
      height: "auto",
      "min-height": "0",
      "max-height": "none",
      overflow: "visible",
      padding: mobile ? "8px" : "10px 12px",
      margin: "0"
    });
  }

  // =====================================================
  // RECONSTRUIR APENAS O AVISO CAFE-TECH
  // =====================================================

  function initialize(marker) {
    if (!marker || !marker.isConnected) return;

    const modal = marker.closest(".modal");

    const content = marker.closest(
      ".modal-content"
    );

    const body = marker.closest(
      ".modal-body"
    );

    if (!modal || !content || !body) return;

    if (modal.dataset.ectReady === "1") return;

    // A imagem continua cadastrada no ENTER.
    const originalImage = body.querySelector("img");

    if (!originalImage) return;

    const imageSource =
      originalImage.currentSrc ||
      originalImage.getAttribute("src") ||
      originalImage.src;

    if (!imageSource) return;

    injectStyles();

    const root = create(
      "section",
      "ect-root"
    );

    root.dataset.ectRoot = "1";

    // IMAGEM INTEIRA CLICAVEL
    const imageLink = create(
      "a",
      "ect-banner-link"
    );

    imageLink.href = CONFIG.group;
    imageLink.target = "_blank";
    imageLink.rel = "noopener noreferrer";

    imageLink.title =
      "Entrar no grupo do Cafe-Tech";

    imageLink.setAttribute(
      "aria-label",
      "Entrar no grupo Cafe-Tech Evolua Empregos"
    );

    const image = create(
      "img",
      "ect-banner"
    );

    image.src = imageSource;
    image.alt =
      "Cafe-Tech Evolua Empregos - " +
      "09 de dezembro as 15 horas";

    image.addEventListener("load", () => {
      resizeModal(modal);
    });

    imageLink.appendChild(image);

    const panel = buildPanel();

    root.append(imageLink, panel);

    // Preservar o marcador sem exibi-lo.
    marker.hidden = true;

    marker.setAttribute(
      "aria-hidden",
      "true"
    );

    // Altera apenas o conteudo do aviso.
    body.replaceChildren(marker, root);

    const header = content.querySelector(
      ".modal-header"
    );

    if (header) {
      setStyles(header, {
        padding: "10px 16px",
        "min-height": "0"
      });
    }

    modal.dataset.ectReady = "1";

    hideNativeButton(modal);
    resizeModal(modal);
    updateDisplay(modal);

    console.info(
      "[Cafe-Tech] Aviso inicializado."
    );
  }

  // =====================================================
  // OBSERVAR O CARREGAMENTO DO ENTER
  // =====================================================

  function scan() {
    document.querySelectorAll(
      `#${CONFIG.marker}`
    ).forEach(initialize);
  }

  function refreshDisplay() {
    document.querySelectorAll(
      '.modal[data-ect-ready="1"]'
    ).forEach(updateDisplay);
  }

  scan();

  const observer = new MutationObserver(() => {
    scan();

    document.querySelectorAll(
      '.modal[data-ect-ready="1"]'
    ).forEach(hideNativeButton);
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  // Observa novos avisos durante a inicializacao.
  window.setTimeout(() => {
    observer.disconnect();
  }, 60000);

  displayTimer = window.setInterval(
    refreshDisplay,
    1000
  );

  // O redirecionamento nao depende
  // de o modal continuar aberto.
  autoRedirectTimer = window.setInterval(
    checkAutomaticRedirect,
    1000
  );

  window.addEventListener("resize", () => {
    document.querySelectorAll(
      '.modal[data-ect-ready="1"]'
    ).forEach(resizeModal);
  });

  window.addEventListener("pageshow", () => {
    refreshDisplay();
    checkAutomaticRedirect();
  });

  document.addEventListener(
    "visibilitychange",
    () => {
      if (!document.hidden) {
        refreshDisplay();
        checkAutomaticRedirect();
      }
    }
  );

  // Caso a pessoa entre depois das 15h.
  checkAutomaticRedirect();

})();
