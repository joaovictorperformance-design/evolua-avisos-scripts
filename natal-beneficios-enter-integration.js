
(() => {
  "use strict";

  // NATAL EVOLUA - AVISO ENTER - V3 RESPONSIVO
  // Arte original no aviso nativo.
  // Nao substitui o script da Black Friday.

  if (
    location.pathname.replace(/\/+$/, "").toLowerCase() !==
    "/inicio/painel"
  ) return;

  if (window.__evoluaNatalBeneficiosLoaded) return;
  window.__evoluaNatalBeneficiosLoaded = true;

  const C = {
    marker: "evolua-natal-beneficios",
    destino: "https://evolua-friday.lovable.app/natal",
    tokenPath: "/Configuracoes/TokenPolo",
    timeout: 8000,
    observarMs: 60000
  };

  let observer = null;
  let poloPromise = null;
  const iniciados = new WeakSet();

  // IDENTIFICACAO AUTOMATICA DO POLO

  async function obterPolo() {
    if (!poloPromise) {
      poloPromise = (async () => {
        if (
          !window.axios ||
          typeof window.axios.get !== "function"
        ) {
          throw new Error("Axios indisponivel");
        }

        const resposta = await window.axios.get(
          C.tokenPath,
          { timeout: C.timeout }
        );

        const doc = new DOMParser().parseFromString(
          String(resposta.data || ""),
          "text/html"
        );

        const campos = [
          "#inputCodigo",
          "#CodigoPolo",
          '[name="CodigoPolo"]',
          '[name="CodigoExterno"]',
          '[name="CodigoExternoPolo"]'
        ];

        for (const seletor of campos) {
          const el = doc.querySelector(seletor);
          if (!el) continue;

          const raw = String(
            el.value ||
            el.getAttribute("value") ||
            el.textContent ||
            ""
          );

          const digitos = raw.replace(/\D/g, "");

          if (
            digitos.length >= 1 &&
            digitos.length <= 6
          ) {
            return digitos.padStart(6, "0");
          }
        }

        throw new Error("Polo nao encontrado");
      })().catch(erro => {
        poloPromise = null;
        throw erro;
      });
    }

    return poloPromise;
  }

  function urlNatal(polo) {
    if (!/^\d{6}$/.test(polo)) {
      throw new Error("Codigo do polo invalido");
    }

    const url = new URL(C.destino);
    url.searchParams.set("polo", polo);
    return url.toString();
  }

  // CAPTURA A IMAGEM ORIGINAL DO ENTER

  function acharImagem(body) {
    const imagens = [
      ...body.querySelectorAll("img")
    ].filter(img => !img.closest(".enatal-card"));

    imagens.sort((a, b) =>
      (
        (b.naturalWidth || b.width || 1) *
        (b.naturalHeight || b.height || 1)
      ) - (
        (a.naturalWidth || a.width || 1) *
        (a.naturalHeight || a.height || 1)
      )
    );

    return imagens[0] || null;
  }

  // ESCONDER "NAO MOSTRAR NOVAMENTE"

  function esconderNaoMostrar(modal) {
    if (!modal) return;

    const re = /n[aã]o\s+mostrar\s+novamente/i;

    const elementos = modal.querySelectorAll(
      "button, a, label, input, " +
      ".form-check, .custom-control, .checkbox"
    );

    for (const el of elementos) {
      if (el.closest(".enatal-card")) continue;

      const conteudo = [
        el.textContent,
        el.value,
        el.getAttribute("aria-label")
      ].filter(Boolean)
       .join(" ")
       .replace(/\s+/g, " ");

      if (!re.test(conteudo)) continue;

      el.style.setProperty(
        "display",
        "none",
        "important"
      );

      el.setAttribute("aria-hidden", "true");

      if (el.matches("button, a, input")) {
        el.tabIndex = -1;
      }
    }

    for (
      const footer of
      modal.querySelectorAll(".modal-footer")
    ) {
      const visiveis = [...footer.children].some(
        el => getComputedStyle(el).display !== "none"
      );

      if (!visiveis) {
        footer.style.setProperty(
          "display",
          "none",
          "important"
        );
      }
    }
  }

  // ESTILOS DO AVISO

  function css() {
    if (
      document.getElementById("enatal-enter-v3-css")
    ) return;

    const style = document.createElement("style");
    style.id = "enatal-enter-v3-css";

    style.textContent = `
      .enatal-card,
      .enatal-card * {
        box-sizing: border-box;
      }

      .enatal-card {
        width: 100%;
        margin: 0 auto;
        overflow: hidden;
        border: 1px solid #be974b;
        border-radius: 14px;
        background: #04172f;
        font-family: Arial, sans-serif;
        color: white;
        box-shadow: 0 12px 35px rgba(0,0,0,.25);
      }

      .enatal-banner {
        display: block !important;
        width: 100%;
        padding: 0 !important;
        margin: 0 !important;
        border: 0 !important;
        background: #04172f;
        cursor: pointer;
        line-height: 0;
        overflow: hidden;
      }

      .enatal-banner img {
        display: block !important;
        width: 100% !important;
        max-width: none !important;
        height: auto !important;
        max-height: none !important;
        min-height: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
        border: 0 !important;
        border-radius: 0 !important;
        object-fit: contain !important;
        pointer-events: none !important;
        transition: filter .2s ease;
      }

      .enatal-banner:hover img {
        filter: brightness(1.06);
      }

      .enatal-banner:focus-visible,
      .enatal-action:focus-visible {
        outline: 3px solid white;
        outline-offset: -4px;
      }

      .enatal-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 18px;
        background: linear-gradient(
          100deg, #061b36, #10405e
        );
        border-top: 1px solid rgba(244,200,106,.4);
      }

      .enatal-info {
        flex: 1 1 0;
        min-width: 0;
      }

      .enatal-title {
        display: block;
        margin: 0 0 4px;
        color: #ffdb82 !important;
        font: 900 clamp(
          14px, 1.65vw, 22px
        )/1.2 Arial,sans-serif !important;
      }

      .enatal-subtitle {
        display: block;
        color: #e7effa !important;
        font: 400 clamp(
          11px, 1vw, 14px
        )/1.35 Arial,sans-serif !important;
      }

      .enatal-action {
        flex: 0 0 auto;
        min-height: 45px;
        padding: 10px 16px;
        border: 1px solid #ffe4a6;
        border-radius: 10px;
        background: linear-gradient(
          135deg, #ffe7a7, #dfa537
        );
        color: #261904 !important;
        font: 900 clamp(
          12px, 1.2vw, 16px
        ) Arial,sans-serif;
        cursor: pointer;
        box-shadow: 0 3px 14px rgba(255,195,65,.2);
      }

      .enatal-action:hover {
        filter: brightness(1.07);
      }

      .enatal-action:disabled {
        cursor: wait;
        opacity: .8;
      }

      .enatal-status {
        margin: 0;
        color: #ffe4a2 !important;
        font: 12px/1.4 Arial,sans-serif !important;
      }

      .enatal-status:not(:empty) {
        padding: 5px 14px 10px;
      }

      .enatal-fallback {
        display: block;
        padding: 0 14px 10px;
        color: #ffe4a2 !important;
        font: bold 12px Arial,sans-serif;
      }

      .enatal-fallback[hidden] {
        display: none !important;
      }

      .enatal-banner-fallback {
        display: block;
        padding: 48px 10px;
        font: 900 22px/1.25 Arial;
        color: #ffe4a2;
        text-align: center;
      }

      @media (max-width: 650px) {
        .enatal-bottom {
          flex-direction: column;
          padding: 10px;
          gap: 8px;
        }

        .enatal-info {
          flex: none;
          width: 100%;
          text-align: center;
        }

        .enatal-title {
          font-size: 14px !important;
        }

        .enatal-subtitle {
          font-size: 11px !important;
        }

        .enatal-action {
          width: 100%;
          min-height: 40px;
          font-size: 13px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .enatal-banner img {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);
  }

  // CONSTRUIR O MODAL

  function iniciar(marker) {
    const content = marker.closest(".modal-content");
    const body = content?.querySelector(".modal-body");
    const dialog = content?.closest(".modal-dialog");

    if (!content || !body || !dialog) return false;
    if (iniciados.has(body)) return true;

    const original = acharImagem(body);
    const imagem = original?.cloneNode(true) || null;

    if (imagem) {
      imagem.removeAttribute("style");
      imagem.removeAttribute("width");
      imagem.removeAttribute("height");
      imagem.removeAttribute("sizes");

      imagem.alt =
        "Natal de Beneficios Evolua. " +
        "Clique para escolher seu presente.";

      imagem.loading = "eager";
      imagem.draggable = false;
    }

    css();

    dialog.style.setProperty(
      "margin", "6px auto", "important"
    );

    body.style.setProperty(
      "padding", "5px", "important"
    );

    body.style.setProperty(
      "overflow-y", "auto", "important"
    );

    body.style.setProperty(
      "max-height",
      "calc(100dvh - 100px)",
      "important"
    );

    const card = document.createElement("section");
    card.className = "enatal-card";

    const banner = document.createElement("button");
    banner.type = "button";
    banner.className = "enatal-banner";

    banner.setAttribute(
      "aria-label",
      "Escolher meu presente de Natal Evolua"
    );

    if (imagem) {
      banner.appendChild(imagem);
    } else {
      const aviso = document.createElement("span");
      aviso.className = "enatal-banner-fallback";

      aviso.textContent =
        "NATAL DE BENEFICIOS EVOLUA - " +
        "ESCOLHA SEU PRESENTE!";

      banner.appendChild(aviso);
    }

    const faixa = document.createElement("div");
    faixa.className = "enatal-bottom";

    faixa.innerHTML = `
      <div class="enatal-info">
        <strong class="enatal-title">
          SEU PRESENTE DE NATAL ESTA ESPERANDO! 🎁
        </strong>

        <span class="enatal-subtitle">
          Um presente por polo.
          Escolha uma caixa e descubra
          seu beneficio especial.
        </span>
      </div>

      <button
        type="button"
        class="enatal-action">
        🎁 ESCOLHER MEU PRESENTE
      </button>
    `;

    const botao = faixa.querySelector(
      ".enatal-action"
    );

    const status = document.createElement("p");
    status.className = "enatal-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    const fallback = document.createElement("a");
    fallback.className = "enatal-fallback";
    fallback.href = C.destino;

    fallback.textContent =
      "Abrir Natal e informar meu polo manualmente";

    fallback.hidden = true;

    card.append(
      banner,
      faixa,
      status,
      fallback
    );

    marker.style.display = "none";
    body.replaceChildren(marker, card);

    esconderNaoMostrar(content);

    // REDIMENSIONAMENTO AUTOMATICO
    // Considera a altura disponivel da janela.

    let raf = 0;

    function ajustar() {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        if (!card.isConnected) return;

        const alturaJanela =
          window.visualViewport?.height ||
          window.innerHeight;

        const larguraJanela =
          window.visualViewport?.width ||
          window.innerWidth;

        const cabecalho = content.querySelector(
          ".modal-header"
        );

        const alturaCabecalho =
          cabecalho?.getBoundingClientRect().height ||
          62;

        const alturaFaixa =
          faixa.getBoundingClientRect().height ||
          72;

        const alturaStatus =
          status.getBoundingClientRect().height ||
          0;

        // Espaco reservado para cabecalho,
        // faixa inferior e margens do modal.
        const alturaReserva =
          alturaCabecalho +
          alturaFaixa +
          alturaStatus +
          35;

        const alturaParaImagem = Math.max(
          120,
          alturaJanela - alturaReserva
        );

        // Usa a proporcao REAL da arte.
        const proporcao =
          imagem?.naturalWidth &&
          imagem?.naturalHeight
            ? imagem.naturalWidth /
              imagem.naturalHeight
            : 16 / 9;

        const larguraPorAltura =
          alturaParaImagem * proporcao;

        const novaLargura = Math.max(
          260,
          Math.min(
            larguraJanela - 24,
            1500,
            larguraPorAltura
          )
        );

        dialog.style.setProperty(
          "width",
          `${Math.round(novaLargura)}px`,
          "important"
        );

        dialog.style.setProperty(
          "max-width",
          "calc(100vw - 24px)",
          "important"
        );

        body.style.setProperty(
          "max-height",
          `${
            Math.max(
              150,
              Math.round(
                alturaJanela -
                alturaCabecalho -
                22
              )
            )
          }px`,
          "important"
        );
      });
    }

    window.addEventListener(
      "resize",
      ajustar,
      { passive: true }
    );

    window.visualViewport?.addEventListener(
      "resize",
      ajustar,
      { passive: true }
    );

    imagem?.addEventListener(
      "load",
      ajustar,
      { once: true }
    );

    ajustar();

    // CLIQUE NA IMAGEM OU NO BOTAO

    let ocupado = false;

    async function participar(event) {
      event?.preventDefault();
      event?.stopPropagation();

      if (ocupado) return;
      ocupado = true;

      banner.disabled = true;
      botao.disabled = true;

      botao.textContent =
        "IDENTIFICANDO SEU POLO...";

      status.textContent =
        "Identificando sua escola no ENTER...";

      fallback.hidden = true;
      ajustar();

      try {
        const polo = await obterPolo();

        status.textContent =
          "Abrindo sua arvore de presentes...";

        location.assign(urlNatal(polo));

      } catch (erro) {
        console.warn(
          "[Evolua Natal] Falha:",
          erro
        );

        status.textContent =
          "Nao foi possivel identificar sua escola. " +
          "Tente novamente ou informe seu polo no site.";

        fallback.hidden = false;

        banner.disabled = false;
        botao.disabled = false;

        botao.textContent =
          "🎁 TENTAR NOVAMENTE";

        ocupado = false;
        ajustar();
      }
    }

    banner.addEventListener("click", participar);
    botao.addEventListener("click", participar);

    iniciados.add(body);

    console.info(
      "[Evolua Natal] Aviso V3 responsivo carregado."
    );

    return true;
  }

  // DETECTAR O AVISO DO ENTER

  function verificar() {
    const marker = document.getElementById(C.marker);

    if (marker && iniciar(marker)) {
      observer?.disconnect();
    }
  }

  observer = new MutationObserver(verificar);

  verificar();

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  setTimeout(
    () => observer?.disconnect(),
    C.observarMs
  );
})();
