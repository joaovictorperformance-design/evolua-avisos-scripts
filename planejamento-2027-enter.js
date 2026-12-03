
/*
 * =====================================================
 * EVOLUA EDUCACAO - PLANEJAMENTO 2027
 * VERSAO 2.0 - 03/12/2026
 *
 * CORRECAO:
 * - Titulo branco com 2027 em dourado
 * - Protecao contra CSS global do ENTER
 *
 * MANTIDO:
 * - Imagem cadastrada no ENTER
 * - Modal responsivo
 * - Animacoes
 * - Cronometro regressivo
 * - Grupo de WhatsApp antes das 15h
 * - Redirecionamento automatico para a live
 * - Apenas um redirecionamento por navegador
 * - Botao para voltar a live
 * - Ocultacao de "Nao mostrar novamente"
 * - Botao X nativo
 *
 * MARCADOR:
 * <span id="evolua-planejamento-2027"
 * style="display:none"></span>
 * =====================================================
 */

(() => {
  "use strict";

  if (
    location.pathname.toLowerCase() !==
    "/inicio/painel"
  ) return;

  if (window.__evoluaPlanejamento2027) return;
  window.__evoluaPlanejamento2027 = true;

  const CONFIG = {
    marker: "evolua-planejamento-2027",

    title: "Planejamento 2027",

    speaker: "Luciano Nogueira",

    role: "CEO do Grupo Evolua",

    start: "2026-12-03T15:00:00-03:00",

    // Horario tecnico previsto de encerramento.
    end: "2026-12-03T17:00:00-03:00",

    group:
      "https://chat.whatsapp.com/CJ2BA22DwgYAGoPL5J3hKw",

    live:
      "https://teams.microsoft.com/meet/2387424720205790?p=ffACxRETOlHI6t5Tsz",

    storageKey:
      "evolua:planejamento-2027:2026-12-03:redirected",

    maxWidth: 1300,

    observerTimeout: 45000
  };

  const START = Date.parse(CONFIG.start);
  const END = Date.parse(CONFIG.end);

  if (
    !Number.isFinite(START) ||
    !Number.isFinite(END) ||
    END <= START
  ) {
    console.error(
      "[Planejamento 2027] Horarios invalidos."
    );
    return;
  }

  let redirectedInMemory = false;
  let timer = null;

  // =====================================================
  // CONTROLE DE REDIRECIONAMENTO
  // =====================================================

  function wasRedirected() {
    if (redirectedInMemory) return true;

    try {
      if (
        localStorage.getItem(CONFIG.storageKey) === "1"
      ) return true;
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
      localStorage.setItem(
        CONFIG.storageKey,
        "1"
      );
    } catch (error) {}

    try {
      sessionStorage.setItem(
        CONFIG.storageKey,
        "1"
      );
    } catch (error) {}
  }

  function openLiveAutomatically() {
    if (wasRedirected()) return;

    const now = Date.now();

    if (now < START || now > END) return;

    markRedirected();

    console.info(
      "[Planejamento 2027] Redirecionando para live."
    );

    location.assign(CONFIG.live);
  }

  // =====================================================
  // UTILITARIOS
  // =====================================================

  function setStyles(element, styles) {
    if (!element) return;

    Object.entries(styles).forEach(
      ([property, value]) => {
        element.style.setProperty(
          property,
          String(value),
          "important"
        );
      }
    );
  }

  function create(tag, className = "", text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  // =====================================================
  // NOVO: TITULO COM DESTAQUE DOURADO
  // =====================================================

  function setHeading(heading, prefix, highlight) {
    if (!heading) return;

    const key = prefix + "|" + highlight;

    if (heading.dataset.ep27HeadingKey === key) {
      return;
    }

    const normal = create(
      "span",
      "ep27-title-normal",
      prefix
    );

    const golden = create(
      "span",
      "ep27-title-gold",
      highlight
    );

    // O ENTER pode sobrescrever cores de titulos.
    // Por isso usamos prioridade tambem inline.
    setStyles(heading, {
      color: "#ffffff",
      opacity: "1",
      visibility: "visible",
      "text-shadow": "0 2px 8px rgba(0,0,0,.45)"
    });

    setStyles(normal, {
      color: "#ffffff",
      opacity: "1"
    });

    setStyles(golden, {
      color: "#ffd54f",
      opacity: "1"
    });

    heading.replaceChildren(
      normal,
      document.createTextNode(" "),
      golden
    );

    heading.dataset.ep27HeadingKey = key;
  }

  // =====================================================
  // OCULTAR BOTAO NATIVO
  // =====================================================

  function hideNativeButton(modal) {
    if (!modal) return;

    const candidates = modal.querySelectorAll(
      "button,a,input[type='button']," +
      "input[type='submit'],[role='button']"
    );

    candidates.forEach((element) => {
      const text = normalizeText(
        element.innerText ||
        element.value ||
        element.textContent ||
        element.getAttribute("aria-label")
      );

      if (
        text.includes("nao mostrar novamente")
      ) {
        if (
          element.style.getPropertyValue("display") !==
          "none"
        ) {
          setStyles(element, {
            display: "none"
          });

          element.setAttribute(
            "aria-hidden",
            "true"
          );
        }
      }
    });
  }

  // =====================================================
  // ESTILOS DO AVISO
  // =====================================================

  function injectStyles() {
    if (document.getElementById("ep27-styles")) {
      return;
    }

    const style = document.createElement("style");

    style.id = "ep27-styles";

    style.textContent = `
      .ep27-root {
        width:100%;
        font-family:Arial,Helvetica,sans-serif;
        box-sizing:border-box;
      }

      .ep27-image {
        display:block;
        width:100%;
        height:auto;
        border-radius:12px 12px 0 0;
      }

      .ep27-panel {
        position:relative;
        overflow:hidden;
        background:
          radial-gradient(
            ellipse at top right,
            rgba(14,136,201,.24),
            transparent 55%
          ),
          linear-gradient(
            135deg,#061c35,#082e50 58%,#061b32
          );
        border:1px solid #205379;
        border-radius:0 0 14px 14px;
        padding:20px 24px;
        color:#fff;
        text-align:center;
        box-sizing:border-box;
      }

      .ep27-panel::before {
        content:"";
        position:absolute;
        top:-110%;
        left:-35%;
        width:35%;
        height:320%;
        transform:rotate(24deg);
        background:linear-gradient(
          90deg,
          transparent,
          rgba(255,211,74,.10),
          transparent
        );
        pointer-events:none;
        animation:ep27-shine 9s linear infinite;
      }

      .ep27-overline {
        position:relative;
        color:#ffd54f !important;
        font-size:12px;
        font-weight:800;
        letter-spacing:2px;
        text-transform:uppercase;
        margin-bottom:8px;
      }

      /*
       * CORRECAO PRINCIPAL:
       * Prioridade sobre estilos globais do ENTER.
       */
      .ep27-panel h2.ep27-title {
        position:relative;
        display:block;
        margin:0 0 6px;
        font-family:Arial,Helvetica,sans-serif;
        font-size:clamp(17px,2.1vw,25px);
        font-weight:800;
        line-height:1.3;
        text-align:center;
        color:#ffffff !important;
        opacity:1 !important;
        visibility:visible !important;
        text-shadow:0 2px 8px rgba(0,0,0,.45);
      }

      .ep27-panel .ep27-title-normal {
        color:#ffffff !important;
        opacity:1 !important;
      }

      .ep27-panel .ep27-title-gold {
        color:#ffd54f !important;
        opacity:1 !important;
      }

      .ep27-description {
        position:relative;
        color:#cbdceb !important;
        font-size:clamp(12px,1.2vw,15px);
        line-height:1.4;
        margin:0 0 14px;
      }

      .ep27-clock {
        position:relative;
        display:flex;
        justify-content:center;
        align-items:center;
        gap:9px;
        margin:12px auto;
      }

      .ep27-unit {
        width:79px;
        padding:10px 4px;
        background:rgba(255,255,255,.07);
        border:1px solid rgba(255,211,74,.35);
        border-radius:10px;
        box-shadow:0 0 16px rgba(0,151,231,.09);
        box-sizing:border-box;
      }

      .ep27-number {
        display:block;
        color:#ffffff !important;
        font-size:clamp(23px,3vw,36px);
        line-height:1.1;
        font-weight:900;
        font-variant-numeric:tabular-nums;
      }

      .ep27-label {
        display:block;
        margin-top:5px;
        color:#b4cadd !important;
        font-size:10px;
        letter-spacing:1px;
        text-transform:uppercase;
      }

      .ep27-separator {
        color:#ffd54f !important;
        font-weight:900;
        font-size:25px;
      }

      .ep27-live {
        display:none;
        position:relative;
        align-items:center;
        justify-content:center;
        gap:10px;
        margin:15px auto 10px;
        font-size:clamp(20px,3vw,34px);
        font-weight:900;
        color:#fff !important;
      }

      .ep27-dot {
        width:13px;
        height:13px;
        border-radius:50%;
        background:#ff445b;
        box-shadow:0 0 15px #ff445b;
        animation:ep27-pulse 1.3s infinite;
      }

      .ep27-speaker {
        position:relative;
        margin:10px 0 14px;
        color:#d6e4f0 !important;
        font-size:14px;
      }

      .ep27-speaker strong {
        color:#ffffff !important;
      }

      .ep27-action {
        position:relative;
        display:inline-flex;
        justify-content:center;
        align-items:center;
        min-height:46px;
        padding:11px 30px;
        background:linear-gradient(
          135deg,#ffd64a,#f4a91b
        );
        color:#071d35 !important;
        font-size:14px;
        font-weight:900;
        letter-spacing:.3px;
        line-height:1.2;
        text-align:center;
        text-decoration:none !important;
        border-radius:10px;
        box-shadow:0 5px 20px rgba(255,194,32,.23);
        transition:transform .2s,filter .2s;
        animation:ep27-button 2.7s infinite;
        box-sizing:border-box;
      }

      .ep27-action:hover,
      .ep27-action:focus {
        color:#071d35 !important;
        filter:brightness(1.08);
        transform:translateY(-2px);
        text-decoration:none !important;
      }

      .ep27-note {
        position:relative;
        margin:10px 0 0;
        color:#9bb9d0 !important;
        font-size:11px;
      }

      .ep27-ending {
        display:none;
        position:relative;
        margin:12px auto;
        color:#ffd54f !important;
        font-size:19px;
        font-weight:800;
      }

      @keyframes ep27-shine {
        0% {left:-50%}
        100% {left:150%}
      }

      @keyframes ep27-pulse {
        0%,100% {
          opacity:1;
          transform:scale(1);
        }
        50% {
          opacity:.45;
          transform:scale(.78);
        }
      }

      @keyframes ep27-button {
        0%,100% {
          box-shadow:
            0 5px 20px rgba(255,194,32,.20);
        }
        50% {
          box-shadow:
            0 5px 30px rgba(255,194,32,.48);
        }
      }

      @media(max-width:600px) {
        .ep27-panel {
          padding:15px 10px;
        }

        .ep27-clock {
          gap:4px;
        }

        .ep27-unit {
          width:65px;
          padding:9px 2px;
        }

        .ep27-separator {
          font-size:18px;
        }

        .ep27-action {
          width:100%;
          max-width:350px;
        }
      }

      @media(prefers-reduced-motion:reduce) {
        .ep27-panel::before,
        .ep27-dot,
        .ep27-action {
          animation:none !important;
          transition:none !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  // =====================================================
  // CRONOMETRO
  // =====================================================

  function formatTime(ms) {
    const seconds = Math.max(
      0,
      Math.ceil(ms / 1000)
    );

    return {
      days: Math.floor(seconds / 86400),
      hours: Math.floor((seconds % 86400) / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60
    };
  }

  function makeUnit(label, id) {
    const unit = create("div", "ep27-unit");

    const number = create(
      "span",
      "ep27-number",
      "00"
    );

    number.dataset.ep27Number = id;

    const description = create(
      "span",
      "ep27-label",
      label
    );

    unit.append(number, description);

    return unit;
  }

  function buildClock() {
    const clock = create(
      "div",
      "ep27-clock"
    );

    clock.dataset.ep27Clock = "1";

    clock.append(
      makeUnit("Horas", "hours"),
      create("span", "ep27-separator", ":"),
      makeUnit("Minutos", "minutes"),
      create("span", "ep27-separator", ":"),
      makeUnit("Segundos", "seconds")
    );

    const days = create(
      "div",
      "ep27-note",
      ""
    );

    days.dataset.ep27Days = "1";

    const group = create("div");

    group.append(clock, days);

    return group;
  }

  // =====================================================
  // CONSTRUIR PAINEL
  // =====================================================

  function buildPanel() {
    const panel = create(
      "section",
      "ep27-panel"
    );

    const overline = create(
      "div",
      "ep27-overline",
      "03 DE DEZEMBRO • 15H • BRASÍLIA"
    );

    const heading = create(
      "h2",
      "ep27-title"
    );

    heading.dataset.ep27Heading = "1";

    setHeading(
      heading,
      "Sua escola está pronta para",
      "2027?"
    );

    const description = create(
      "p",
      "ep27-description",
      "Prepare-se para um encontro estratégico " +
      "sobre o futuro da sua unidade."
    );

    description.dataset.ep27Description = "1";

    const clock = buildClock();

    const live = create(
      "div",
      "ep27-live"
    );

    live.dataset.ep27Live = "1";

    const dot = create(
      "span",
      "ep27-dot"
    );

    live.append(
      dot,
      document.createTextNode("ESTAMOS AO VIVO!")
    );

    const ending = create(
      "div",
      "ep27-ending",
      "ENCONTRO REALIZADO"
    );

    ending.dataset.ep27Ending = "1";

    const speaker = create(
      "p",
      "ep27-speaker"
    );

    const strong = create(
      "strong",
      "",
      CONFIG.speaker
    );

    speaker.append(
      "Com ",
      strong,
      ` • ${CONFIG.role}`
    );

    const action = create(
      "a",
      "ep27-action",
      "ENTRAR NO GRUPO EXCLUSIVO"
    );

    action.dataset.ep27Action = "1";

    action.href = CONFIG.group;
    action.target = "_blank";
    action.rel = "noopener noreferrer";

    const note = create(
      "p",
      "ep27-note",
      "Participe com sua equipe e prepare o planejamento."
    );

    note.dataset.ep27Note = "1";

    panel.append(
      overline,
      heading,
      description,
      clock,
      live,
      ending,
      speaker,
      action,
      note
    );

    return panel;
  }

  // =====================================================
  // AJUSTE DO MODAL
  // =====================================================

  function resizeModal(modal) {
    if (
      !modal ||
      modal.dataset.ep27Ready !== "1"
    ) return;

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

    const width = Math.min(
      CONFIG.maxWidth,
      window.innerWidth * (mobile ? .96 : .94),
      Math.max(
        320,
        (window.innerHeight - 285) * 16 / 9
      )
    );

    setStyles(dialog, {
      width: `${Math.floor(width)}px`,
      "max-width": "96vw",
      margin: mobile
        ? "8px auto"
        : "12px auto"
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
      padding: mobile
        ? "8px"
        : "10px 12px",
      margin: "0"
    });
  }

  // =====================================================
  // ATUALIZACAO DOS ESTADOS
  // =====================================================

  function updateDisplay(modal) {
    if (
      !modal ||
      modal.dataset.ep27Ready !== "1"
    ) return;

    const root = modal.querySelector(
      '[data-ep27-root="1"]'
    );

    if (!root) return;

    const heading = root.querySelector(
      '[data-ep27-heading="1"]'
    );

    const description = root.querySelector(
      '[data-ep27-description="1"]'
    );

    const clock = root.querySelector(
      '[data-ep27-clock="1"]'
    );

    const live = root.querySelector(
      '[data-ep27-live="1"]'
    );

    const ending = root.querySelector(
      '[data-ep27-ending="1"]'
    );

    const action = root.querySelector(
      '[data-ep27-action="1"]'
    );

    const note = root.querySelector(
      '[data-ep27-note="1"]'
    );

    const daysLabel = root.querySelector(
      '[data-ep27-days="1"]'
    );

    if (
      !heading ||
      !description ||
      !clock ||
      !live ||
      !ending ||
      !action ||
      !note
    ) return;

    const now = Date.now();

    if (now < START) {
      // ANTES DA LIVE

      const time = formatTime(START - now);

      const values = {
        hours: time.hours,
        minutes: time.minutes,
        seconds: time.seconds
      };

      Object.entries(values).forEach(
        ([id, value]) => {
          const element = root.querySelector(
            `[data-ep27-number="${id}"]`
          );

          if (element) {
            const formatted = String(
              value
            ).padStart(2, "0");

            if (element.textContent !== formatted) {
              element.textContent = formatted;
            }
          }
        }
      );

      if (daysLabel) {
        daysLabel.textContent =
          time.days > 0
            ? `${time.days} dia(s) para o evento`
            : "Contagem regressiva para o início";
      }

      clock.parentElement.style.display = "";

      live.style.display = "none";
      ending.style.display = "none";

      setHeading(
        heading,
        "Sua escola está pronta para",
        "2027?"
      );

      description.textContent =
        "Participe do planejamento estratégico " +
        "com a liderança do Grupo Evolua.";

      action.textContent =
        "ENTRAR NO GRUPO EXCLUSIVO";

      action.href = CONFIG.group;

      note.textContent =
        "Garanta seu acesso ao grupo do evento.";

      return;
    }

    // APOS O INICIO

    clock.parentElement.style.display = "none";

    action.href = CONFIG.live;

    action.textContent =
      "▶ VOLTAR PARA A LIVE";

    if (now <= END) {
      // LIVE EM ANDAMENTO

      live.style.display = "flex";
      ending.style.display = "none";

      setHeading(
        heading,
        "Planejamento",
        "2027 já começou!"
      );

      description.textContent =
        "Acompanhe Luciano Nogueira " +
        "neste encontro estratégico.";

      note.textContent =
        "Você pode voltar ao administrativo " +
        "e acessar a transmissão novamente.";

    } else {
      // DEPOIS DO HORARIO PREVISTO

      live.style.display = "none";
      ending.style.display = "block";

      setHeading(
        heading,
        "Planejamento",
        "2027"
      );

      description.textContent =
        "O horário previsto do encontro terminou.";

      action.textContent =
        "▶ ACESSAR LINK DA TRANSMISSÃO";

      note.textContent =
        "O acesso dependerá da disponibilidade " +
        "do link no Microsoft Teams.";
    }
  }

  // =====================================================
  // CONTROLE DO TEMPO
  // =====================================================

  function tick() {
    document.querySelectorAll(
      '.modal[data-ep27-ready="1"]'
    ).forEach(updateDisplay);

    // Funciona mesmo se o aviso estiver fechado,
    // desde que o script continue carregado.
    openLiveAutomatically();
  }

  // =====================================================
  // INICIALIZACAO DO AVISO
  // =====================================================

  function initialize(marker) {
    if (!marker || !marker.isConnected) {
      return false;
    }

    const modal = marker.closest(".modal");

    const content = marker.closest(
      ".modal-content"
    );

    const body = marker.closest(
      ".modal-body"
    );

    if (!modal || !content || !body) {
      return false;
    }

    if (modal.dataset.ep27Ready === "1") {
      return true;
    }

    // Captura imagem cadastrada no ENTER.
    const originalImage = body.querySelector(
      "img"
    );

    if (!originalImage) return false;

    const imageSource =
      originalImage.currentSrc ||
      originalImage.getAttribute("src") ||
      originalImage.src;

    if (!imageSource) return false;

    injectStyles();

    const root = create(
      "section",
      "ep27-root"
    );

    root.dataset.ep27Root = "1";

    const image = create(
      "img",
      "ep27-image"
    );

    image.src = imageSource;
    image.alt = CONFIG.title;

    image.addEventListener(
      "load",
      () => resizeModal(modal)
    );

    const panel = buildPanel();

    root.append(image, panel);

    marker.hidden = true;

    marker.setAttribute(
      "aria-hidden",
      "true"
    );

    // Reconstroi somente o corpo deste aviso.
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

    modal.dataset.ep27Ready = "1";

    hideNativeButton(modal);
    resizeModal(modal);
    updateDisplay(modal);

    if (!timer) {
      timer = window.setInterval(tick, 1000);
    }

    openLiveAutomatically();

    console.info(
      "[Planejamento 2027] V2 inicializada."
    );

    return true;
  }

  // =====================================================
  // OBSERVADOR DO ENTER
  // =====================================================

  function scan() {
    document.querySelectorAll(
      `#${CONFIG.marker}`
    ).forEach(initialize);
  }

  scan();

  const observer = new MutationObserver(() => {
    scan();

    document.querySelectorAll(
      '.modal[data-ep27-ready="1"]'
    ).forEach(hideNativeButton);
  });

  observer.observe(
    document.documentElement,
    {
      childList: true,
      subtree: true
    }
  );

  window.setTimeout(
    () => observer.disconnect(),
    CONFIG.observerTimeout
  );

  window.addEventListener("resize", () => {
    document.querySelectorAll(
      '.modal[data-ep27-ready="1"]'
    ).forEach(resizeModal);
  });

})();
