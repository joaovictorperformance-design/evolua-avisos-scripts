
(() => {
  "use strict";

  // NATAL DE BENEFICIOS EVOLUA - ENTER
  // Script independente da campanha Black Friday.
  // A imagem oficial deve ser cadastrada no proprio aviso do ENTER.

  const painelAtual = location.pathname.replace(/\/+$/, "").toLowerCase();
  if (painelAtual !== "/inicio/painel") return;
  if (window.__evoluaNatalBeneficiosLoaded) return;
  window.__evoluaNatalBeneficiosLoaded = true;

  const CONFIG = Object.freeze({
    marker: "evolua-natal-beneficios",
    destino: "https://evolua-friday.lovable.app/natal",
    tokenPath: "/Configuracoes/TokenPolo",
    timeoutMs: 8000,
    observacaoMs: 60000
  });

  let observer = null;
  let poloPromise = null;
  const inicializados = new WeakSet();

  // Mesmo metodo validado no aviso original da Black Friday.
  async function obterPolo() {
    if (!poloPromise) {
      poloPromise = (async () => {
        if (!window.axios || typeof window.axios.get !== "function") {
          throw new Error("Axios nao esta disponivel nesta pagina");
        }

        const resposta = await window.axios.get(CONFIG.tokenPath, {
          timeout: CONFIG.timeoutMs
        });

        const html = typeof resposta.data === "string"
          ? resposta.data
          : String(resposta.data || "");

        const doc = new DOMParser().parseFromString(html, "text/html");

        const campos = [
          "#inputCodigo",
          "#CodigoPolo",
          '[name="CodigoPolo"]',
          '[name="CodigoExterno"]',
          '[name="CodigoExternoPolo"]'
        ];

        for (const seletor of campos) {
          const campo = doc.querySelector(seletor);
          if (!campo) continue;

          const bruto = String(
            campo.value ||
            campo.getAttribute("value") ||
            campo.textContent ||
            ""
          );

          const digitos = bruto.replace(/\D/g, "");

          if (digitos.length >= 1 && digitos.length <= 6) {
            return digitos.padStart(6, "0");
          }
        }

        throw new Error(
          "Nao foi possivel identificar o polo no ENTER"
        );
      })().catch(error => {
        poloPromise = null;
        throw error;
      });
    }

    return poloPromise;
  }

  function montarDestino(polo) {
    if (!/^\d{6}$/.test(polo)) {
      throw new Error("Codigo do polo invalido");
    }

    const url = new URL(CONFIG.destino);
    url.searchParams.set("polo", polo);

    return url.toString();
  }

  function encontrarImagemDoAviso(body, marker) {
    const imagens = Array.from(body.querySelectorAll("img"))
      .filter(img =>
        img !== marker &&
        !img.closest(".enatal-card")
      );

    if (!imagens.length) return null;

    // Evita escolher pequenos icones quando o ENTER
    // inclui mais de uma imagem no aviso.
    imagens.sort((a, b) => {
      const tamanho = i =>
        (i.naturalWidth || i.width || 1) *
        (i.naturalHeight || i.height || 1);

      return tamanho(b) - tamanho(a);
    });

    return imagens[0];
  }

  function esconderNaoMostrarNovamente(modal) {
    const elementos = modal.querySelectorAll(
      "label, .checkbox, .custom-control, .form-check"
    );

    for (const el of elementos) {
      if (el.closest(".enatal-card")) continue;

      const texto = (el.textContent || "")
        .replace(/\s+/g, " ")
        .trim();

      if (/n[aã]o mostrar novamente/i.test(texto)) {
        el.style.setProperty(
          "display",
          "none",
          "important"
        );
      }
    }
  }

  function adicionarCSS() {
    if (document.getElementById("enatal-enter-style")) return;

    const style = document.createElement("style");
    style.id = "enatal-enter-style";

    style.textContent = `
      .enatal-card,
      .enatal-card * {
        box-sizing: border-box;
      }

      .enatal-card {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
        overflow: hidden;
        border: 1px solid #b68d43;
        border-radius: 19px;
        background: #04162d;
        color: #fff;
        font-family: Arial, Helvetica, sans-serif;
        box-shadow: 0 15px 46px rgba(0,0,0,.35);
      }

      .enatal-banner-link {
        display: block;
        position: relative;
        cursor: pointer;
        text-decoration: none !important;
        color: inherit !important;
      }

      .enatal-banner-link:focus-visible,
      .enatal-action:focus-visible,
      .enatal-fallback:focus-visible {
        outline: 3px solid #fff;
        outline-offset: -4px;
      }

      .enatal-banner-link img {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        object-fit: contain;
        border: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        border-radius: 0 !important;
        transition: filter .2s ease;
      }

      .enatal-banner-link:hover img {
        filter: brightness(1.08);
      }

      .enatal-banner-link::after {
        content: "";
        position: absolute;
        inset: 0;
        border: 3px solid transparent;
        pointer-events: none;
        transition: border-color .2s ease;
      }

      .enatal-banner-link:hover::after {
        border-color: rgba(248,205,108,.7);
      }

      .enatal-no-image {
        padding: 42px 18px;
        text-align: center;
        font-size: clamp(19px, 3vw, 29px);
        font-weight: 900;
        background: radial-gradient(
          circle at center,
          #16446a,
          #04162d
        );
        color: #f5d17c;
      }

      .enatal-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        flex-wrap: wrap;
        padding: 16px 22px;
        background: linear-gradient(
          100deg,
          #05152b,
          #0b3250
        );
        border-top: 1px solid rgba(244,199,103,.45);
      }

      .enatal-info {
        flex: 1 1 280px;
        min-width: 0;
      }

      .enatal-title {
        display: block;
        margin: 0 0 5px;
        color: #f4cf73 !important;
        font-size: clamp(15px, 2vw, 20px) !important;
        font-weight: 900 !important;
        line-height: 1.25 !important;
      }

      .enatal-subtitle {
        display: block;
        margin: 0;
        color: #e3e8f0 !important;
        font-size: 13px !important;
        line-height: 1.45 !important;
      }

      .enatal-action {
        flex: 0 1 310px;
        min-height: 53px;
        padding: 13px 20px;
        border: 1px solid #ffe3a0;
        border-radius: 12px;
        background: linear-gradient(
          135deg,
          #ffe19b,
          #dfa63e
        );
        color: #291b06 !important;
        cursor: pointer;
        font: 900 15px Arial,Helvetica,sans-serif;
        box-shadow: 0 5px 18px rgba(255,193,75,.23);
        animation: enatal-pulse 2.2s ease-in-out infinite;
      }

      .enatal-action:hover {
        filter: brightness(1.07);
      }

      .enatal-action:disabled {
        cursor: wait;
        opacity: .8;
        animation: none;
      }

      .enatal-status {
        display: block;
        min-height: 0;
        margin: 0;
        padding: 0 22px;
        color: #ffe3a0 !important;
        font-size: 13px !important;
      }

      .enatal-status:not(:empty) {
        padding: 0 22px 14px;
      }

      .enatal-fallback {
        color: #ffe39e !important;
        display: inline-block;
        margin: 0 22px 14px;
        font-size: 13px;
        font-weight: bold;
        text-decoration: underline !important;
      }

      .enatal-fallback[hidden] {
        display: none !important;
      }

      @keyframes enatal-pulse {
        0%, 100% {
          transform: scale(1);
        }

        50% {
          transform: scale(1.025);
        }
      }

      @media (max-width: 720px) {
        .enatal-card {
          border-radius: 12px;
        }

        .enatal-bottom {
          padding: 14px;
          gap: 10px;
        }

        .enatal-info {
          text-align: center;
          flex-basis: 100%;
        }

        .enatal-action {
          flex: 1 1 100%;
          width: 100%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .enatal-action {
          animation: none;
        }

        .enatal-banner-link img {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function montarAviso(marker) {
    const modal = marker.closest(".modal-content");
    const body = modal && modal.querySelector(".modal-body");

    if (!modal || !body) return false;
    if (inicializados.has(body)) return true;

    // Captura imagem ANTES de trocar o conteudo do aviso.
    // Nao hospeda a arte no JS.
    const imagemOriginal = encontrarImagemDoAviso(body, marker);
    const imagem = imagemOriginal
      ? imagemOriginal.cloneNode(true)
      : null;

    inicializados.add(body);
    adicionarCSS();

    const dialog = modal.closest(".modal-dialog");

    if (dialog) {
      dialog.style.setProperty(
        "width",
        "min(96vw, 1240px)",
        "important"
      );

      dialog.style.setProperty(
        "max-width",
        "1240px",
        "important"
      );

      dialog.style.setProperty(
        "margin",
        "10px auto",
        "important"
      );
    }

    body.style.setProperty(
      "padding",
      "10px",
      "important"
    );

    body.style.setProperty(
      "overflow-y",
      "auto",
      "important"
    );

    body.style.setProperty(
      "max-height",
      "calc(100dvh - 130px)",
      "important"
    );

    const card = document.createElement("section");
    card.className = "enatal-card";
    card.setAttribute(
      "aria-label",
      "Natal de Beneficios Evolua"
    );

    const banner = document.createElement("a");
    banner.className = "enatal-banner-link";
    banner.href = CONFIG.destino;

    banner.setAttribute(
      "aria-label",
      "Clique para escolher seu presente de Natal Evolua"
    );

    if (imagem) {
      imagem.removeAttribute("width");
      imagem.removeAttribute("height");

      imagem.alt =
        "Natal de Beneficios Evolua. Clique e escolha seu presente.";

      imagem.loading = "eager";
      banner.appendChild(imagem);

    } else {
      const mensagem = document.createElement("div");
      mensagem.className = "enatal-no-image";

      mensagem.textContent =
        "NATAL DE BENEFICIOS EVOLUA - ESCOLHA SEU PRESENTE!";

      banner.appendChild(mensagem);

      console.warn(
        "[Evolua Natal] Nenhuma imagem encontrada no aviso nativo do ENTER."
      );
    }

    const footer = document.createElement("div");
    footer.className = "enatal-bottom";

    footer.innerHTML = `
      <div class="enatal-info">
        <strong class="enatal-title">
          SEU PRESENTE DE NATAL ESTA ESPERANDO! 🎁
        </strong>

        <span class="enatal-subtitle">
          Um presente por polo.
          Escolha uma caixa e descubra seu beneficio especial.
        </span>
      </div>

      <button
        type="button"
        class="enatal-action">
        🎁 ESCOLHER MEU PRESENTE
      </button>
    `;

    const status = document.createElement("p");
    status.className = "enatal-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    const fallback = document.createElement("a");
    fallback.className = "enatal-fallback";
    fallback.href = CONFIG.destino;

    fallback.textContent =
      "Abrir o Natal e informar meu polo manualmente";

    fallback.hidden = true;

    const botao = footer.querySelector(".enatal-action");
    let ocupado = false;

    async function participar(event) {
      if (event) event.preventDefault();
      if (ocupado) return;

      ocupado = true;

      botao.disabled = true;
      botao.textContent = "IDENTIFICANDO SEU POLO...";

      status.textContent =
        "Identificando sua escola no ENTER...";

      fallback.hidden = true;

      try {
        const polo = await obterPolo();
        const destino = montarDestino(polo);

        status.textContent =
          "Abrindo sua arvore de presentes...";

        botao.textContent = "ABRINDO OS PRESENTES...";

        window.location.assign(destino);

      } catch (error) {
        console.warn(
          "[Evolua Natal] Falha na identificacao:",
          error
        );

        status.textContent =
          "Nao foi possivel identificar seu polo automaticamente. " +
          "Tente novamente ou informe-o no site.";

        fallback.hidden = false;
        botao.disabled = false;

        botao.textContent = "🎁 TENTAR NOVAMENTE";
        ocupado = false;
      }
    }

    banner.addEventListener("click", participar);
    botao.addEventListener("click", participar);

    esconderNaoMostrarNovamente(modal);

    marker.style.display = "none";
    card.append(banner, footer, status, fallback);

    body.replaceChildren(marker, card);

    console.info(
      "[Evolua Natal] Banner nativo carregado; destino:",
      CONFIG.destino
    );

    return true;
  }

  function verificar() {
    const marker = document.getElementById(CONFIG.marker);

    if (marker && montarAviso(marker)) {
      observer?.disconnect();
    }
  }

  observer = new MutationObserver(verificar);

  verificar();

  if (observer) {
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    setTimeout(
      () => observer?.disconnect(),
      CONFIG.observacaoMs
    );
  }
})();
